#!/usr/bin/env node
/**
 * Vertont veröffentlichte Artikel auf dem eigenen Server, normalerweise mit der Stimme „Anna“ (Pocket TTS).
 *
 *   npm run vertonen                  Aufträge für alle Artikel ohne aktuelle Aufnahme starten
 *   npm run vertonen -- <slug> …      nur für diese
 *   npm run vertonen -- --stimme=peter-yearsley …   andere Stimme
 *   npm run vertonen -- --neu --stimme=erzaehlerin …   nur Artikel mit aktueller Aufnahme, noch einmal; saubere Stücke kommen aus dem Lager
 *   npm run vertonen -- --holen       fertige Aufnahmen in audio.json eintragen, Stand anzeigen
 *   npm run vertonen -- --veraltete-entfernen   Aufnahmen austragen, deren Artikel seither geändert wurde
 *   npm run vertonen -- --plan        zeigt nur, was zu tun wäre
 *
 * Der Server rechnet auch weiter, wenn dieser Rechner aus ist. Jedes Stück wird mit Whisper
 * mitgeschrieben und mit dem Text verglichen (scripts/tts/arbeiter.py).
 *
 * Voraussetzungen: rsync, SSH-Alias elmarhepp mit Docker-Rechten.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, mkdirSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { adresse } from '../src/lib/adresse.ts';
import { sprechtext, textKennung } from '../src/lib/sprechtext.ts';
import { zahlenSprechen } from '../src/lib/zahlen.ts';
import { absatzZeiten } from './tts/absatzzeiten.mjs';

const STANDARD = 'anna';
/** In dieser Reihenfolge arbeitet der Server die Stimmen ab, alle übrigen danach. */
const VORRANG = ['anna', 'peter-yearsley'];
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
const entfernen = args.includes('--veraltete-entfernen');
const nochmal = args.includes('--neu');
const nurPlan = args.includes('--plan');
const STIMME = args.find((a) => a.startsWith('--stimme='))?.slice(9) ?? STANDARD;
const gewuenscht = args.filter((a) => !a.startsWith('--'));
const aussprache = Object.entries(JSON.parse(readFileSync(join(SITE, 'aussprache.json'), 'utf8')));
const liste = JSON.parse(readFileSync(LISTE, 'utf8'));

if (!(STIMME in JSON.parse(readFileSync(join(SITE, 'src', 'daten', 'stimmen.json'), 'utf8')))) throw new Error(`Unbekannte Stimme "${STIMME}"`);

/** Die Aufnahme steht unter dem slug, weitere Stimmen darin unter `weitere`. */
const aufnahmen = (slug) => (liste[slug] ? [liste[slug], ...(liste[slug].weitere ?? [])] : []);
// Aufträge für Ryan, die erste Stimme, heißen nur wie der Artikel.
const auftragsname = (slug) => (STIMME === 'ryan' ? slug : `${slug}@${STIMME}`);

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
    const vorhanden = aufnahmen(a.slug).some((e) => e.stimme === STIMME && e.text === textKennung(a.titel, a.body));
    return nochmal ? vorhanden : !vorhanden;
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
const lagername = (stimme, text) => createHash('sha256').update(stimme === 'ryan' ? text : `${stimme}|${text}`).digest('hex').slice(0, 20);

/** Trägt nach, wann in den Aufnahmen welcher Absatz beginnt. Geht nur, solange der Text zur Aufnahme passt. */
function absaetzeNachtragen() {
  const offen = alleArtikel().flatMap((a) => aufnahmen(a.slug)
    .filter((e) => !e.absaetze && e.text === textKennung(a.titel, a.body))
    .map((e) => ({ e, teile: stuecke(sprechtext(a.titel, a.body)) })));
  if (!offen.length) return;
  rsync(join(SITE, 'scripts', 'tts', 'pausen.py'), `${SERVER}:${BASIS}/`);
  const namen = [...new Set(offen.flatMap(({ e, teile }) => teile.map((t) => lagername(e.stimme, t.text))))];
  const messungen = JSON.parse(ssh(`nice python3 ${BASIS}/pausen.py ${BASIS}/lager`, JSON.stringify(namen)));
  for (const { e, teile } of offen) {
    const gemessen = teile.map((t) => messungen[lagername(e.stimme, t.text)]);
    if (gemessen.includes(undefined)) { console.log(`– ${e.datei}: Tonstücke fehlen im Lager, keine Absatzmarkierung`); continue; }
    const { absaetze, sekunden } = absatzZeiten(teile, gemessen);
    if (Math.abs(sekunden - e.sekunden) > 1) { console.log(`– ${e.datei}: Tonstücke passen nicht zur Aufnahme, keine Absatzmarkierung`); continue; }
    e.absaetze = absaetze;
  }
}

function speichern() {
  const json = JSON.stringify(Object.fromEntries(Object.entries(liste).sort(([x], [y]) => x.localeCompare(y))), null, 2);
  // Die vielen Absatzzeiten in eine Zeile, sonst wird die Datei unlesbar lang.
  writeFileSync(LISTE, `${json.replace(/"absaetze": \[[^\]]*\]/g, (a) => a.replace(/\s+/g, ' ').replace('[ ', '[').replace(' ]', ']'))}\n`);
}

/** Kennung des heutigen Texts je Artikel. */
const kennungen = () => new Map(alleArtikel().map((a) => [a.slug, textKennung(a.titel, a.body)]));

/** Trägt veraltete Aufnahmen aus. Die MP3 auf dem Server bleiben liegen, die Website braucht sie bis zum nächsten Deploy. */
function veralteteEntfernen() {
  const aktuell = kennungen();
  let weg = 0;
  for (const slug of Object.keys(liste)) {
    const behalten = aufnahmen(slug).filter((e) => {
      if (e.text === aktuell.get(slug)) return true;
      weg++;
      console.log(`✗ ${slug} (${e.stimme}): ${e.datei}`);
      return false;
    });
    if (!behalten.length) { delete liste[slug]; continue; }
    const [{ weitere: _, ...kopf }, ...rest] = behalten;
    liste[slug] = rest.length ? { ...kopf, weitere: rest } : kopf;
  }
  speichern();
  console.log(`${weg} veraltete Aufnahmen ausgetragen.`);
}

function eintragen() {
  const ordner = join(LAGER, 'fertig');
  rmSync(ordner, { recursive: true, force: true });
  mkdirSync(ordner, { recursive: true });
  rsync(`${SERVER}:${BASIS}/fertig/`, `${ordner}/`);
  const aktuell = kennungen();
  let neu = 0;
  for (const datei of globSync('*.json', { cwd: ordner })) {
    const slug = datei.slice(0, -5).split('@')[0];
    const eintrag = JSON.parse(readFileSync(join(ordner, datei), 'utf8'));
    if (aufnahmen(slug).some((e) => e.datei === eintrag.datei)) continue;
    if (eintrag.text !== aktuell.get(slug)) { console.log(`– ${slug} (${eintrag.stimme}): Artikel seither geändert, nicht eingetragen`); continue; }
    // Je Stimme eine Aufnahme: die erste steht direkt unter dem slug, weitere darin unter `weitere`.
    const { weitere: _, ...erste } = liste[slug] ?? eintrag;
    const [kopf, ...rest] = erste.stimme === eintrag.stimme ? [eintrag, ...aufnahmen(slug).slice(1)]
      : [erste, ...aufnahmen(slug).slice(1).filter((e) => e.stimme !== eintrag.stimme), ...(liste[slug] ? [eintrag] : [])];
    liste[slug] = rest.length ? { ...kopf, weitere: rest } : kopf;
    neu++;
    console.log(`✓ ${slug} (${eintrag.stimme}): ${Math.round(eintrag.sekunden / 60)} min`);
  }
  absaetzeNachtragen();
  speichern();
  console.log(ssh(`cd ${BASIS}; for f in fehler/*.txt; do [ -e "$f" ] && { echo "✗ $f"; head -c 500 "$f"; echo; }; done; echo "Offene Aufträge: $(ls auftraege | wc -l)"; docker ps --filter name=^${NAME}$ --format 'Server rechnet: {{.Status}}'; docker logs --tail 3 ${NAME} 2>/dev/null || true`));
  if (neu) console.log('site/src/daten/audio.json committen und pushen, damit auch Git und Übersichten die neuen Aufnahmen kennen.');
}

if (entfernen) {
  veralteteEntfernen();
  process.exit();
}

if (holen) {
  eintragen();
  process.exit();
}

const offen = artikelListe();
const auftraege = offen.map((a) => ({ slug: a.slug, stimme: STIMME, titel: a.titel, kennung: textKennung(a.titel, a.body), teile: stuecke(sprechtext(a.titel, a.body)) }));
const zeichen = (a) => a.teile.reduce((n, t) => n + t.soll.length, 0);
// Zufällige, aber je Artikel feste Reihenfolge: auch später beauftragte reihen sich irgendwo dazwischen ein.
const los = (a) => parseInt(createHash('sha256').update(auftragsname(a.slug)).digest('hex').slice(0, 7), 16);
const rang = VORRANG.includes(STIMME) ? VORRANG.indexOf(STIMME) : VORRANG.length;
auftraege.sort((x, y) => los(x) - los(y));
if (nurPlan || !auftraege.length) {
  console.log(auftraege.length ? 'Zu vertonen:' : 'Nichts zu vertonen.');
  for (const a of auftraege) console.log(`  ${a.slug} (${zeichen(a)} Zeichen)`);
  process.exit();
}

const ordner = join(LAGER, 'auftraege');
rmSync(ordner, { recursive: true, force: true });
mkdirSync(ordner, { recursive: true });
// Der Server arbeitet nach Änderungszeit ab, rsync übernimmt sie: erst der Rang der Stimme, dann das Los (28 Bit), gezählt ab 2000.
auftraege.forEach((a) => {
  const datei = join(ordner, `${auftragsname(a.slug)}.json`);
  writeFileSync(datei, JSON.stringify(a));
  const zeit = 946684800 + rang * 2 ** 28 + los(a);
  utimesSync(datei, zeit, zeit);
});
ssh(`mkdir -p ${BASIS}/auftraege ${BASIS}/fehler ${BASIS}/bau ${BASIS}/stimmen ${ZIEL}; rm -f ${auftraege.map((a) => `${BASIS}/fehler/${auftragsname(a.slug)}.txt`).join(' ')}`);
rsync(join(SITE, 'scripts', 'tts', 'Dockerfile'), `${SERVER}:${BASIS}/bau/`);
rsync(...['arbeiter.py', 'absatzzeiten.py', 'pausen.py'].map((d) => join(SITE, 'scripts', 'tts', d)), `${SERVER}:${BASIS}/`);
rsync(`${join(SITE, 'scripts', 'tts', 'stimmen')}/`, `${SERVER}:${BASIS}/stimmen/`);
rsync(`${ordner}/`, `${SERVER}:${BASIS}/auftraege/`);
console.log('Baue die Laufzeit auf dem Server (beim ersten Mal einige Minuten) …');
ssh(`docker build -q -t ${NAME} ${BASIS}/bau`);
// Wenig CPU-Gewicht und feste Grenzen: die Websites auf demselben Server haben Vorrang.
ssh(`docker ps -q --filter name=^${NAME}$ | grep -q . || docker run -d --rm --name ${NAME} --cpus 4 --cpu-shares 128 --memory 8g --memory-swap 8g --security-opt no-new-privileges -v ${BASIS}:/w -v ${ZIEL}:/audio ${NAME} python -u /w/arbeiter.py`);
console.log(`${auftraege.length} Aufträge gestartet. Stand und Ergebnisse: npm run vertonen -- --holen`);
