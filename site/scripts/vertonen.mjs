#!/usr/bin/env node
/**
 * Vertont veröffentlichte Artikel mit Qwen3-TTS (Stimme „Ryan“) auf dem eigenen Server.
 *
 *   npm run vertonen                  Aufträge für alle Artikel ohne aktuelle Aufnahme starten
 *   npm run vertonen -- <slug> …      nur für diese
 *   npm run vertonen -- --holen       fertige Aufnahmen in audio.json eintragen, Stand anzeigen
 *   npm run vertonen -- --plan        zeigt nur, was zu tun wäre
 *
 * Der Server rechnet auch weiter, wenn dieser Rechner aus ist. Jedes Stück wird mit Whisper
 * mitgeschrieben und mit dem Text verglichen (scripts/tts/arbeiter.py).
 *
 * Voraussetzungen: rsync, SSH-Alias elmarhepp mit Docker-Rechten.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { adresse } from '../src/lib/adresse.ts';
import { sprechtext, textKennung } from '../src/lib/sprechtext.ts';
import { zahlenSprechen } from '../src/lib/zahlen.ts';
import { absatzZeiten } from './tts/absatzzeiten.mjs';

const STIMME = 'ryan';
const SERVER = 'elmarhepp';
const BASIS = '/srv/weltgeschichte-tts';
const ZIEL = '/var/www/weltgeschichte-audio'; // neben dem Checkout: fremde Dateien darin würden den Deploy sperren
const NAME = 'weltgeschichte-tts';
const MAX_ZEICHEN = 600; // kurze Stücke bleiben in der Stimme stabiler

const SITE = join(import.meta.dirname, '..');
const WURZEL = join(SITE, '..');
const LAGER = join(SITE, '.audio');
const LISTE = join(SITE, 'src', 'daten', 'audio.json');

const args = process.argv.slice(2);
const holen = args.includes('--holen');
const nurPlan = args.includes('--plan');
const gewuenscht = args.filter((a) => !a.startsWith('--'));
const aussprache = Object.entries(JSON.parse(readFileSync(join(SITE, 'aussprache.json'), 'utf8')));
const liste = JSON.parse(readFileSync(LISTE, 'utf8'));

const sprich = (text) => aussprache.reduce((t, [von, nach]) => t.replaceAll(von, nach), text);

function alleArtikel() {
  return globSync('**/*.md', { cwd: join(WURZEL, 'content') }).filter((e) => !e.endsWith('/index.md')).map((entry) => {
    const treffer = readFileSync(join(WURZEL, 'content', entry), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!treffer) throw new Error(`${entry}: Metadaten fehlen`);
    const daten = parse(treffer[1]);
    return { slug: adresse(entry, daten.slug), titel: daten.title, status: daten.status, body: treffer[2] };
  });
}

function artikelListe() {
  const alle = alleArtikel();
  for (const slug of gewuenscht) if (!alle.some((a) => a.slug === slug)) throw new Error(`Kein Artikel mit slug "${slug}"`);
  return alle.filter((a) => {
    if (gewuenscht.length && !gewuenscht.includes(a.slug)) return false;
    if (a.status !== 'veroeffentlicht') {
      if (gewuenscht.length) console.log(`– ${a.slug}: Status ${a.status}, übersprungen`);
      return false;
    }
    return liste[a.slug]?.text !== textKennung(a.titel, a.body) || liste[a.slug]?.stimme !== STIMME;
  });
}

/**
 * Zerlegt die Kapitel in Stücke bis MAX_ZEICHEN, möglichst an Absatz-, sonst an Satzgrenzen. Kapitel 0 ist der Titel.
 * `absaetze` nennt zu jedem Abschnitt eines Stücks die Nummer des Absatzes im Artikel.
 */
function stuecke(kapitel) {
  let absatz = 0;
  return kapitel.flatMap((absaetze, nummer) => {
    const saetze = absaetze.map(sprich).flatMap((a) => {
      const nr = absatz++;
      return (a.length <= MAX_ZEICHEN ? [a]
        : [...new Intl.Segmenter('de', { granularity: 'sentence' }).segment(a)].map((s) => s.segment.trim())).map((s) => ({ s, nr }));
    });
    const teile = [];
    for (const { s, nr } of saetze) {
      const letztes = teile.at(-1);
      if (letztes && letztes.soll.length + s.length + 2 <= MAX_ZEICHEN) {
        letztes.soll += `\n\n${s}`;
        letztes.absaetze.push(nr);
      } else teile.push({ soll: s, absaetze: [nr] });
    }
    // Pause danach: zwischen Kapiteln länger als zwischen Absätzen
    return teile.map(({ soll, absaetze: nummern }, i) => ({ kapitel: nummer, soll, text: zahlenSprechen(soll), absaetze: nummern, pause: i === teile.length - 1 ? 1.2 : 0.6 }));
  });
}

function fern(befehl, argumente, input) {
  const lauf = spawnSync(befehl, argumente, { encoding: 'utf8', maxBuffer: 1 << 26, input });
  if (lauf.status) throw new Error(`${befehl} fehlgeschlagen: ${lauf.stderr.trim()}`);
  return lauf.stdout;
}
const ssh = (skript, input) => fern('ssh', ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', SERVER, skript], input);
const rsync = (...argumente) => fern('rsync', ['-rt', '-e', 'ssh -o BatchMode=yes -o ConnectTimeout=10', ...argumente]);

/** Name des Tonstücks im Lager, wie in tts/arbeiter.py. */
const lagername = (text) => createHash('sha256').update(text).digest('hex').slice(0, 20);

/** Trägt nach, wann in den Aufnahmen welcher Absatz beginnt. Geht nur, solange der Text zur Aufnahme passt. */
function absaetzeNachtragen() {
  const offen = alleArtikel()
    .filter((a) => liste[a.slug] && !liste[a.slug].absaetze && liste[a.slug].text === textKennung(a.titel, a.body))
    .map((a) => ({ slug: a.slug, teile: stuecke(sprechtext(a.titel, a.body)) }));
  if (!offen.length) return;
  rsync(join(SITE, 'scripts', 'tts', 'pausen.py'), `${SERVER}:${BASIS}/`);
  const namen = [...new Set(offen.flatMap((a) => a.teile.map((t) => lagername(t.text))))];
  const messungen = JSON.parse(ssh(`nice python3 ${BASIS}/pausen.py ${BASIS}/lager`, JSON.stringify(namen)));
  for (const { slug, teile } of offen) {
    const gemessen = teile.map((t) => messungen[lagername(t.text)]);
    if (gemessen.includes(undefined)) { console.log(`– ${slug}: Tonstücke fehlen im Lager, keine Absatzmarkierung`); continue; }
    const { absaetze, sekunden } = absatzZeiten(teile, gemessen);
    if (Math.abs(sekunden - liste[slug].sekunden) > 1) { console.log(`– ${slug}: Tonstücke passen nicht zur Aufnahme, keine Absatzmarkierung`); continue; }
    liste[slug].absaetze = absaetze;
  }
}

function eintragen() {
  const ordner = join(LAGER, 'fertig');
  rmSync(ordner, { recursive: true, force: true });
  mkdirSync(ordner, { recursive: true });
  rsync(`${SERVER}:${BASIS}/fertig/`, `${ordner}/`);
  let neu = 0;
  for (const datei of globSync('*.json', { cwd: ordner })) {
    const slug = datei.slice(0, -5);
    const eintrag = JSON.parse(readFileSync(join(ordner, datei), 'utf8'));
    if (liste[slug]?.datei === eintrag.datei) continue;
    liste[slug] = eintrag;
    neu++;
    console.log(`✓ ${slug}: ${Math.round(eintrag.sekunden / 60)} min`);
  }
  absaetzeNachtragen();
  const json = JSON.stringify(Object.fromEntries(Object.entries(liste).sort(([x], [y]) => x.localeCompare(y))), null, 2);
  // Die vielen Absatzzeiten in eine Zeile, sonst wird die Datei unlesbar lang.
  writeFileSync(LISTE, `${json.replace(/"absaetze": \[[^\]]*\]/g, (a) => a.replace(/\s+/g, ' ').replace('[ ', '[').replace(' ]', ']'))}\n`);
  console.log(ssh(`cd ${BASIS}; for f in fehler/*.txt; do [ -e "$f" ] && { echo "✗ $f"; head -c 500 "$f"; echo; }; done; echo "Offene Aufträge: $(ls auftraege | wc -l)"; docker ps --filter name=^${NAME}$ --format 'Server rechnet: {{.Status}}'; docker logs --tail 3 ${NAME} 2>/dev/null || true`));
  if (neu) console.log('site/src/daten/audio.json committen und pushen, dann erscheinen die neuen Aufnahmen.');
}

if (holen) {
  eintragen();
  process.exit();
}

const offen = artikelListe();
const auftraege = offen.map((a) => ({ slug: a.slug, titel: a.titel, kennung: textKennung(a.titel, a.body), teile: stuecke(sprechtext(a.titel, a.body)) }));
if (nurPlan || !auftraege.length) {
  console.log(auftraege.length ? 'Zu vertonen:' : 'Nichts zu vertonen.');
  for (const a of auftraege) console.log(`  ${a.slug} (${a.teile.reduce((n, t) => n + t.soll.length, 0)} Zeichen)`);
  process.exit();
}

const ordner = join(LAGER, 'auftraege');
rmSync(ordner, { recursive: true, force: true });
mkdirSync(ordner, { recursive: true });
for (const a of auftraege) writeFileSync(join(ordner, `${a.slug}.json`), JSON.stringify(a));
ssh(`mkdir -p ${BASIS}/auftraege ${BASIS}/fehler ${BASIS}/bau ${ZIEL}; rm -f ${auftraege.map((a) => `${BASIS}/fehler/${a.slug}.txt`).join(' ')}`);
rsync(join(SITE, 'scripts', 'tts', 'Dockerfile'), `${SERVER}:${BASIS}/bau/`);
rsync(join(SITE, 'scripts', 'tts', 'arbeiter.py'), `${SERVER}:${BASIS}/`);
rsync(`${ordner}/`, `${SERVER}:${BASIS}/auftraege/`);
console.log('Baue die Laufzeit auf dem Server (beim ersten Mal einige Minuten) …');
ssh(`docker build -q -t ${NAME} ${BASIS}/bau`);
// Wenig CPU-Gewicht und feste Grenzen: die Websites auf demselben Server haben Vorrang.
ssh(`docker ps -q --filter name=^${NAME}$ | grep -q . || docker run -d --rm --name ${NAME} --cpus 4 --cpu-shares 128 --memory 8g --memory-swap 8g --security-opt no-new-privileges -v ${BASIS}:/w -v ${ZIEL}:/audio ${NAME} python -u /w/arbeiter.py`);
console.log(`${auftraege.length} Aufträge gestartet. Stand und Ergebnisse: npm run vertonen -- --holen`);
