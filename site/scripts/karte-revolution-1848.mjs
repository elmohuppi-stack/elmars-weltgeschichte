// Schauplätze der Revolutionen von 1848/49. Keine Grenzen. node scripts/karte-revolution-1848.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'revolution-1848-karte.svg',
  skript: 'karte-revolution-1848.mjs',
  titel: 'Schauplätze der Revolutionen von 1848 und 1849',
  ausschnitt: [-2, 36, 28, 55],
  spalten: 3,
  orte: [
    [2.35, 48.86, 'Paris'],
    [13.4, 52.52, 'Berlin'],
    [8.68, 50.11, 'Frankfurt'],
    [8.2, 48.86, 'Rastatt', -10, 20],
    [14.42, 50.09, 'Prag'],
    [16.37, 48.21, 'Wien'],
    [19.04, 47.5, 'Pest'],
    [21.31, 46.19, 'Arad', 8, 14],
    [23.92, 46.18, 'Blaj', 16, -6],
    [9.19, 45.46, 'Mailand', -20, -14],
    [12.34, 45.44, 'Venedig', 14, -20],
    [12.5, 41.9, 'Rom'],
    [13.36, 38.12, 'Palermo'],
  ],
});

// Außerhalb des Ausschnitts liegende Küstenpunkte an den Rand ziehen, damit die Datei klein bleibt.
const ziel = new URL('../public/bilder/revolution-1848-karte.svg', import.meta.url);
let svg = readFileSync(ziel, 'utf8');
const hoehe = Number(svg.match(/<svg width="720" height="(\d+)"/)[1]);
const klemmen = (v, max) => Math.round(Math.min(Math.max(Number(v), -20), max + 20));
svg = svg.replace(/(<path class="land" d=")([^"]*)/, (_, kopf, d) => kopf + (d.match(/M[^Z]*Z/g) ?? []).map((ring) => {
  const p = ring.slice(1, -1).split('L').map((q) => { const [x, y] = q.split(' '); return `${klemmen(x, 720)} ${klemmen(y, hoehe)}`; })
    .filter((q, i, a) => q !== a[i - 1]);
  return p.length > 2 ? `M${p.join('L')}Z` : '';
}).join(''));
writeFileSync(ziel, svg);
