#!/usr/bin/env node
/**
 * Vertont veröffentlichte Artikel mit Gemini-TTS und legt die MP3s auf dem Server ab.
 *
 *   npm run vertonen                    alle veröffentlichten Artikel ohne aktuelle Aufnahme
 *   npm run vertonen -- <slug> …        nur diese
 *   npm run vertonen -- --plan          zeigt nur, was zu tun wäre (keine Kosten)
 *   npm run vertonen -- --lokal <slug>  auch Entwürfe, nur nach hoerproben/, ohne Server
 *
 * Jeder Abschnitt wird von einem zweiten Modell mitgeschrieben und mit dem Text verglichen.
 * Weicht er ab, wird er neu gesprochen; gelingt das nicht, entsteht keine Aufnahme.
 * Fertige Abschnitte liegen in site/.audio/, nur geänderte kosten beim nächsten Mal Geld.
 *
 * Voraussetzungen: `gcloud auth application-default login`, ffmpeg, rsync, SSH-Alias elmarhepp.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { abgleich } from '../src/lib/abgleich.ts';
import { adresse } from '../src/lib/adresse.ts';
import { sprechtext, textKennung } from '../src/lib/sprechtext.ts';

const PROJEKT = process.env.GCP_PROJECT || 'expedition-22';
const MODELL = 'gemini-3.1-flash-tts-preview';
const STIMME = 'Charon';
const STIL = 'Lies den folgenden Text auf Deutsch vor wie ein erfahrener Hörbuchsprecher eines erzählenden Sachbuchs: ruhig, warm und klar, mit natürlichen Pausen, ohne Pathos.';
const PRUEFER = 'gemini-3.8-flash';
const SERVER = 'elmarhepp';
const ZIEL = '/var/www/weltgeschichte-audio'; // neben dem Checkout: fremde Dateien darin würden den Deploy sperren

const RATE = 24000;
const MAX_BYTES = 1800; // Google erlaubt 4000; kurze Abschnitte bleiben in der Stimme stabiler
const PARALLEL = 4;
const MIN_TREUE = 0.9;
const MAX_LUECKE = 5; // Wörter am Stück

const SITE = join(import.meta.dirname, '..');
const WURZEL = join(SITE, '..');
const LAGER = join(SITE, '.audio');
const LISTE = join(SITE, 'src', 'daten', 'audio.json');

const args = process.argv.slice(2);
const lokal = args.includes('--lokal');
const nurPlan = args.includes('--plan');
const gewuenscht = args.filter((a) => !a.startsWith('--'));
const aussprache = Object.entries(JSON.parse(readFileSync(join(WURZEL, 'aussprache.json'), 'utf8')));
const liste = JSON.parse(readFileSync(LISTE, 'utf8'));

const sprich = (text) => aussprache.reduce((t, [von, nach]) => t.replaceAll(von, nach), text);
const hash = (...teile) => createHash('sha256').update(teile.join('\0')).digest('hex').slice(0, 16);
const bytes = (s) => Buffer.byteLength(s);

function artikelListe() {
  const alle = globSync('**/*.md', { cwd: join(WURZEL, 'content') }).filter((e) => !e.endsWith('/index.md')).map((entry) => {
    const treffer = readFileSync(join(WURZEL, 'content', entry), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!treffer) throw new Error(`${entry}: Metadaten fehlen`);
    const daten = parse(treffer[1]);
    return { slug: adresse(entry, daten.slug), titel: daten.title, status: daten.status, body: treffer[2] };
  });
  for (const slug of gewuenscht) if (!alle.some((a) => a.slug === slug)) throw new Error(`Kein Artikel mit slug "${slug}"`);
  if (lokal && !gewuenscht.length) throw new Error('--lokal braucht mindestens einen slug');
  return alle.filter((a) => {
    if (gewuenscht.length && !gewuenscht.includes(a.slug)) return false;
    if (lokal) return true;
    if (a.status !== 'veroeffentlicht') {
      if (gewuenscht.length) console.log(`– ${a.slug}: Status ${a.status}, übersprungen (Probe: --lokal)`);
      return false;
    }
    return liste[a.slug]?.text !== textKennung(a.titel, a.body);
  });
}

/** Zerlegt Kapitel in Abschnitte bis MAX_BYTES, möglichst an Absatz-, sonst an Satzgrenzen. */
function abschnitte(kapitel) {
  return kapitel.flatMap((absaetze) => {
    const stuecke = absaetze.map(sprich).flatMap((a) => (bytes(a) <= MAX_BYTES ? [a]
      : [...new Intl.Segmenter('de', { granularity: 'sentence' }).segment(a)].map((s) => s.segment.trim())));
    const teile = [];
    for (const s of stuecke) {
      if (bytes(s) > 3900) throw new Error(`Satz zu lang zum Vorlesen: ${s.slice(0, 80)}…`);
      if (teile.length && bytes(`${teile.at(-1)}\n\n${s}`) <= MAX_BYTES) teile[teile.length - 1] += `\n\n${s}`;
      else teile.push(s);
    }
    // Pause danach: zwischen Kapiteln länger als zwischen Absätzen
    return teile.map((text, i) => ({ text, pause: i === teile.length - 1 ? 1.2 : 0.6 }));
  });
}

let token;
async function google(modell, body) {
  token ??= execFileSync('gcloud', ['auth', 'application-default', 'print-access-token'], { encoding: 'utf8' }).trim();
  let fehler;
  for (let versuch = 1; versuch <= 4; versuch++) {
    try {
      const antwort = await fetch(`https://aiplatform.googleapis.com/v1beta1/projects/${PROJEKT}/locations/global/publishers/google/models/${modell}:generateContent`, {
        method: 'POST', signal: AbortSignal.timeout(120_000),
        headers: { Authorization: `Bearer ${token}`, 'x-goog-user-project': PROJEKT, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const daten = await antwort.json();
      if (antwort.ok) return daten.candidates?.[0]?.content?.parts ?? [];
      fehler = new Error(`Google ${antwort.status}: ${daten.error?.message?.slice(0, 200)}`);
      if (antwort.status !== 429 && antwort.status < 500) break;
    } catch (e) { fehler = e; }
    await new Promise((r) => setTimeout(r, 3000 * versuch));
  }
  throw fehler;
}

const wav = (pcm) => {
  const k = Buffer.alloc(44);
  k.write('RIFF', 0); k.writeUInt32LE(36 + pcm.length, 4); k.write('WAVEfmt ', 8); k.writeUInt32LE(16, 16);
  k.writeUInt16LE(1, 20); k.writeUInt16LE(1, 22); k.writeUInt32LE(RATE, 24); k.writeUInt32LE(RATE * 2, 28);
  k.writeUInt16LE(2, 32); k.writeUInt16LE(16, 34); k.write('data', 36); k.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([k, pcm]);
};

async function spreche(text) {
  const datei = join(LAGER, `${hash(MODELL, STIMME, STIL, text)}.pcm`);
  if (existsSync(datei)) return { pcm: readFileSync(datei), neu: false };
  let letzte = '';
  for (let versuch = 1; versuch <= 3; versuch++) {
    const ton = (await google(MODELL, {
      contents: { role: 'user', parts: { text: `${STIL}\n\n${text}` } },
      generation_config: { speech_config: { language_code: 'de-DE', voice_config: { prebuilt_voice_config: { voice_name: STIMME } } } },
    })).find((p) => p.inlineData)?.inlineData.data;
    if (!ton) { letzte = 'kein Ton'; continue; }
    const pcm = Buffer.from(ton, 'base64');
    const mitschrift = (await google(PRUEFER, {
      contents: { role: 'user', parts: [
        { inlineData: { mimeType: 'audio/wav', data: wav(pcm).toString('base64') } },
        { text: 'Schreibe wörtlich mit, was gesprochen wird. Zahlen als Ziffern. Nur die Mitschrift, keine Kommentare.' },
      ] },
    })).map((p) => p.text ?? '').join('');
    const { treue, luecke } = abgleich(text, mitschrift);
    if (treue >= MIN_TREUE && luecke <= MAX_LUECKE) { writeFileSync(datei, pcm); return { pcm, neu: true }; }
    letzte = `${Math.round(treue * 100)} % Übereinstimmung, ${luecke} Wörter am Stück anders\n    Soll: ${text.slice(0, 150)}…\n    Ist:  ${mitschrift.slice(0, 150)}…`;
    console.log(`  Versuch ${versuch} verworfen, ${letzte}`);
  }
  throw new Error(`Abschnitt nicht sauber vertont: ${letzte}`);
}

async function parallel(aufgaben, fn) {
  const ergebnis = [];
  let i = 0;
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (i < aufgaben.length) { const n = i++; ergebnis[n] = await fn(aufgaben[n]); }
  }));
  return ergebnis;
}

async function vertone(a) {
  const teile = abschnitte(sprechtext(a.titel, a.body));
  const ton = await parallel(teile, (t) => spreche(t.text));
  const pcm = Buffer.concat(ton.flatMap((t, i) => [t.pcm, Buffer.alloc(Math.round(teile[i].pause * RATE) * 2)]));
  const name = `${a.slug}.${hash(MODELL, STIMME, STIL, JSON.stringify(teile)).slice(0, 8)}.mp3`;
  const ordner = lokal ? join(WURZEL, 'hoerproben') : join(LAGER, 'mp3');
  mkdirSync(ordner, { recursive: true });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 's16le', '-ar', `${RATE}`, '-ac', '1', '-i', 'pipe:0',
    '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-ar', `${RATE}`, '-codec:a', 'libmp3lame', '-b:a', '64k',
    '-metadata', `title=${a.titel}`, '-metadata', 'artist=Elmars Weltgeschichte (KI-Stimme)', join(ordner, name)], { input: pcm });
  const sekunden = Math.round(pcm.length / 2 / RATE);
  console.log(`✓ ${a.slug}: ${Math.floor(sekunden / 60)}:${String(sekunden % 60).padStart(2, '0')} min, ${ton.filter((t) => t.neu).length} von ${teile.length} Abschnitten neu → ${name}`);
  return { datei: name, sekunden, text: textKennung(a.titel, a.body), pfad: join(ordner, name) };
}

const offen = artikelListe();
if (nurPlan || !offen.length) {
  console.log(offen.length ? 'Zu vertonen:' : 'Nichts zu vertonen.');
  for (const a of offen) console.log(`  ${a.slug} (${abschnitte(sprechtext(a.titel, a.body)).reduce((n, t) => n + t.text.length, 0)} Zeichen)`);
  process.exit();
}
mkdirSync(LAGER, { recursive: true });
for (const a of offen) {
  try {
    const { pfad, ...eintrag } = await vertone(a);
    if (lokal) continue;
    // Erst hochladen, dann eintragen: Die Website verweist nie auf eine fehlende Datei.
    chmodSync(pfad, 0o644); // nginx im Container muss die Datei lesen dürfen
    const kopie = spawnSync('rsync', ['-tp', '-e', 'ssh -o BatchMode=yes -o ConnectTimeout=10', pfad, `${SERVER}:${ZIEL}/`], { encoding: 'utf8' });
    if (kopie.status) throw new Error(`Hochladen fehlgeschlagen: ${kopie.stderr.trim()}`);
    liste[a.slug] = eintrag;
    writeFileSync(LISTE, `${JSON.stringify(Object.fromEntries(Object.entries(liste).sort(([x], [y]) => x.localeCompare(y))), null, 2)}\n`);
  } catch (e) {
    console.log(`✗ ${a.slug}: ${e.message}`);
    process.exitCode = 1;
  }
}
if (!lokal && !process.exitCode) console.log('Fertig. site/src/daten/audio.json committen und pushen, dann erscheint der Player.');
