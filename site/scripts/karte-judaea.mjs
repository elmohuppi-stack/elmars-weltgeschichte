#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/welt-jesu-karte.svg: node scripts/karte-judaea.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte, Landschaften und Gewässer (Natural Earth, gemeinfrei).
 * Ortslagen nach den bekannten Grabungsstätten, auf wenige Kilometer genau.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const datei = 'welt-jesu-karte.svg';
const sicht = { mitte: [35.2, 32.1], parallelen: [31, 33], mass: 14500, ursprung: [360, 430] };

await karte({
  datei, skript: 'karte-judaea.mjs', titel: 'Judäa, Samaria und Galiläa zur Zeit Jesu',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 860, ...sicht,
  ausschnitt: [30, 28, 40, 36], gebiet: [],
  staedte: [
    ['Jerusalem', 35.22, 31.78, 'end', -11, 0, 'haupt'],
    ['Caesarea', 34.89, 32.5, 'start', 9, 6],
    ['Nazareth', 35.3, 32.7, 'end', -9, 16],
    ['Sepphoris', 35.28, 32.75, 'end', -9, -6],
    ['Magdala', 35.515, 32.825, 'end', -8, -10],
    ['Tiberias', 35.54, 32.79, 'start', 9, 14],
    ['Garizim', 35.27, 32.2, 'start', 9, 6],
    ['Jericho', 35.46, 31.87, 'start', 9, -3],
    ['Bethlehem', 35.2, 31.7, 'end', -9, 15],
    ['Qumran', 35.46, 31.74, 'start', 8, 14],
    ['Masada', 35.35, 31.315, 'end', -9, 5],
  ],
  gebiete: [['Galiläa', 35.33, 32.97], ['Samaria', 35.18, 32.36], ['Judäa', 34.93, 31.52], ['Idumäa', 34.85, 31.17]],
  meere: [['Mittelmeer', 34.45, 32.2], ['Totes Meer', 35.75, 31.45], ['See Genezareth', 35.92, 32.83]],
});

// Seen und Jordan nachtragen; dieselbe Albers-Projektion wie im Kartenwerkzeug.
const rad = Math.PI / 180;
const [p1, p2] = sicht.parallelen.map((p) => p * rad);
const n = (Math.sin(p1) + Math.sin(p2)) / 2, c = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
const rho = (b) => Math.sqrt(c - 2 * n * Math.sin(b * rad)) / n;
const punkt = ([l, b]) => {
  const w = n * (l - sicht.mitte[0]) * rad;
  return [sicht.ursprung[0] + sicht.mass * rho(b) * Math.sin(w), sicht.ursprung[1] - sicht.mass * (rho(sicht.mitte[1]) - rho(b) * Math.cos(w))];
};
const zug = (p) => 'M' + p.map((q) => punkt(q).map((x) => x.toFixed(1)).join(' ')).join('L');
const nah = (p) => p.some(([l, b]) => l > 34 && l < 36.5 && b > 30.5 && b < 33.6);
const ringe = (features) => features.flatMap((f) => (f.geometry.type.startsWith('Multi') ? f.geometry.coordinates : [f.geometry.coordinates]));
const seen = ringe(await laden(`${NE}/ne_10m_lakes.geojson`)).flat().filter(nah).map((r) => zug(r) + 'Z').join('');
const fluesse = ringe(await laden(`${NE}/ne_10m_rivers_lake_centerlines.geojson`)).filter(nah).map(zug).join('');
const pfad = new URL(`../public/bilder/${datei}`, import.meta.url);
const svg = readFileSync(pfad, 'utf8')
  .replace('<path class="weg" d=""/>', `<path d="${fluesse}" fill="none" stroke="#6c93a8" stroke-width="2"/><path class="meer" stroke="#8d9ba3" stroke-width=".7" d="${seen}"/>`);
writeFileSync(pfad, svg);
