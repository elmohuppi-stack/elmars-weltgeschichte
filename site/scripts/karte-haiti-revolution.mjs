// Orte der Haitianischen Revolution. Keine Grenzen. node scripts/karte-haiti-revolution.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'haiti-revolution-karte.svg',
  skript: 'karte-haiti-revolution.mjs',
  titel: 'Schauplätze der Haitianischen Revolution auf der Insel Hispaniola',
  ausschnitt: [-74.8, 17.4, -69.2, 20.5],
  aufloesung: '10m',
  spalten: 2,
  orte: [
    [-72.2, 19.76, 'Cap-Français', 30, -22],
    [-72.24, 19.57, 'Citadelle Laferrière', 34, 18],
    [-72.69, 19.45, 'Gonaïves', -34, 0],
    [-72.48, 19.13, 'Crête-à-Pierrot'],
    [-72.34, 18.54, 'Port-au-Prince'],
  ],
});

// Außerhalb des Ausschnitts liegende Küstenpunkte an den Rand ziehen, damit die Datei klein bleibt.
const ziel = new URL('../public/bilder/haiti-revolution-karte.svg', import.meta.url);
let svg = readFileSync(ziel, 'utf8');
const hoehe = Number(svg.match(/<svg width="720" height="(\d+)"/)[1]);
const klemmen = (v, max) => Math.round(Math.min(Math.max(Number(v), -20), max + 20));
svg = svg.replace(/(<path class="land" d=")([^"]*)/, (_, kopf, d) => kopf + (d.match(/M[^Z]*Z/g) ?? []).map((ring) => {
  const p = ring.slice(1, -1).split('L').map((q) => { const [x, y] = q.split(' '); return `${klemmen(x, 720)} ${klemmen(y, hoehe)}`; })
    .filter((q, i, a) => q !== a[i - 1]);
  return p.length > 2 ? `M${p.join('L')}Z` : '';
}).join(''));
writeFileSync(ziel, svg);
