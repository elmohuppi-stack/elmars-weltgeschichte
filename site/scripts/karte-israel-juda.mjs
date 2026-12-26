#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/israel-und-juda-karte.svg: node scripts/karte-israel-juda.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte, Landschaften und Gewässer (Natural Earth, gemeinfrei).
 * Ortslagen nach den bekannten Grabungsstätten, auf wenige Kilometer genau.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const datei = 'israel-und-juda-karte.svg';
const sicht = { mitte: [35.35, 32.25], parallelen: [31, 33], mass: 12500, ursprung: [360, 430] };

await karte({
  datei, skript: 'karte-israel-juda.mjs', titel: 'Israel, Juda und ihre Nachbarn in der Königszeit',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 860, ...sicht,
  ausschnitt: [30, 28, 40, 36], gebiet: [],
  staedte: [
    ['Jerusalem', 35.22, 31.78, 'end', -11, 0, 'haupt'],
    ['Samaria', 35.19, 32.276, 'end', -11, 4, 'haupt'],
    ['Dan', 35.652, 33.249, 'start', 9, 5],
    ['Hazor', 35.568, 33.017, 'start', 9, 5],
    ['Megiddo', 35.185, 32.585, 'end', -9, 0],
    ['Bet-El', 35.23, 31.93, 'start', 9, 0],
    ['Lachisch', 34.849, 31.565, 'end', -9, 12],
    ['Aseka', 34.935, 31.7, 'end', -9, 0],
    ['Gaza', 34.46, 31.5, 'end', -9, 18],
    ['Arad', 35.126, 31.28, 'start', 9, 8],
    ['Dibon', 35.78, 31.5, 'start', 9, 5],
    ['Damaskus', 36.3, 33.51, 'end', -9, 0],
  ],
  gebiete: [['Israel', 35.33, 32.45], ['Juda', 35.0, 31.45], ['Aram', 36.1, 33.2], ['Ammon', 36.0, 32.0], ['Moab', 35.85, 31.28], ['Edom', 35.55, 30.75], ['Philister', 34.5, 31.26], ['Phönizier', 35.45, 33.45]],
  meere: [['Mittelmeer', 34.3, 32.55], ['Totes Meer', 35.5, 31.1], ['Jordan', 35.72, 32.25]],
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
