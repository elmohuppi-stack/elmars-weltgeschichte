#!/usr/bin/env node
/**
 * Zeigt, was beim Vorlesen eines Artikels gesprochen wird, und meldet Stolperstellen.
 *
 *   node sprechprobe.mjs content/…/artikel.md …   Befunde
 *   node sprechprobe.mjs --text <datei>           der ganze gesprochene Text
 *
 * Nutzt dieselben Funktionen wie die Vertonung (site/src/lib), ändert nichts.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const SITE = new URL('../../../../site/', import.meta.url);
const { sprechtext, textKennung } = await import(new URL('src/lib/sprechtext.ts', SITE));
const { zahlenSprechen } = await import(new URL('src/lib/zahlen.ts', SITE));
const { adresse } = await import(new URL('src/lib/adresse.ts', SITE));
const { parse } = createRequire(new URL('package.json', SITE))('yaml');
const lies = (p) => JSON.parse(readFileSync(new URL(p, SITE), 'utf8'));
const aussprache = Object.entries(lies('aussprache.json'));
const aufnahmen = lies('src/daten/audio.json');

const args = process.argv.slice(2);
const nurText = args.includes('--text');
const dateien = args.filter((a) => !a.startsWith('--'));
if (!dateien.length) {
  console.error('Aufruf: node sprechprobe.mjs [--text] <datei.md> …');
  process.exit(1);
}

/** Muster im Text vor der Zahlenumschreibung: [Meldung, Ausdruck] */
const MUSTER = [
  ['„(Quelle: …)“ wird mitgesprochen', /\(Quellen?:[^)]*\)/g],
  ['Schrägstrich-Jahre werden verstümmelt', /\b\d{3,4}\/\d{1,4}\b/g],
  ['Listenreste „,.“ oder „;.“', /\S+ ?[,;]\./g],
  ['Formel- oder Sonderzeichen', /\\[[\](){}]|\\[a-z]+|[→←↔×≈]| [=&/] /g],
  ['Unternummer in Überschrift', /^\d+\.\d+\.? .{0,40}/g],
  ['Klammer mit Jahreszahlen', /\([^)]*\d{3}[^)]*\)/g],
  ['Abkürzung', /(?<![\p{L}])(?:bzw|usw|sog|ggf|vgl|etc|bspw|Jhd?)\./gu],
  ['Herrschernummer (beim Anhören prüfen)', /\p{Lu}\p{Ll}+ (?:II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI)\b\.?/gu],
];

for (const datei of dateien) {
  const treffer = readFileSync(datei, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!treffer) {
    console.log(`${datei}: keine Metadaten`);
    continue;
  }
  const daten = parse(treffer[1]);
  const kapitel = sprechtext(daten.title, treffer[2]);
  const absaetze = kapitel.flat().map((a) => aussprache.reduce((t, [von, nach]) => t.replaceAll(von, nach), a));

  if (nurText) {
    console.log(kapitel.map((k) => k.map((a) => zahlenSprechen(aussprache.reduce((t, [v, n]) => t.replaceAll(v, n), a))).join('\n\n')).join('\n\n———\n\n'));
    continue;
  }

  const zeichen = absaetze.join(' ').length;
  console.log(`\n${basename(datei)}: ${kapitel.length - 1} gesprochene Kapitel, etwa ${Math.round(zeichen / 900)} Minuten`);

  const slug = adresse(datei.split('content/').pop(), daten.slug);
  if (aufnahmen[slug]) {
    const aktuell = aufnahmen[slug].text === textKennung(daten.title, treffer[2]);
    console.log(`  Aufnahme vorhanden, ${aktuell ? 'aktuell (jede Textänderung macht sie veraltet)' : 'bereits veraltet'}`);
  }

  const melde = (name, funde) => {
    if (funde.length) console.log(`  ${funde.length}× ${name}: ${[...new Set(funde)].slice(0, 3).map((f) => `"${f.slice(0, 70)}"`).join(', ')}`);
  };
  for (const [name, muster] of MUSTER) melde(name, absaetze.flatMap((a) => a.match(muster) ?? []));
  melde('Quellen- oder Literaturkapitel wird vorgelesen', kapitel.map((k) => k[0]).filter((u) => /Quellen und|Literatur/.test(u)));
  melde('Absatz ohne Satzende (versteckte Zwischenüberschrift?)', absaetze.filter((a) => !/[.!?…:]["“”«»)]*$/.test(a)));
  melde('Satz mit mehr als 35 Wörtern', absaetze.flatMap((a) => a.split(/(?<=[.!?])\s+(?=[\p{Lu}„])/u)).filter((s) => s.split(/\s+/).length > 35));
}
