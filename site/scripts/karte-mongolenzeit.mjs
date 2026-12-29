#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/mongolenzeit-karte.svg: node scripts/karte-mongolenzeit.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen. Eigenes Skript, weil vier Wege
 * unterschieden werden. Die Linien sind schematisch und verbinden nur Stationen.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const breite = 720, hoehe = 430;
const [west, ost, nord, sued] = [-6, 126, 62, 20];
const xm = breite / (ost - west), ym = 345 / (nord - sued);
const punkt = ([l, b]) => [(l - west) * xm, (nord - b) * ym];

/** Schneidet einen Ring auf den Kartenbereich zu (Sutherland-Hodgman, in Grad). */
function zuschneiden(ring) {
  for (const [achse, grenze, richtung] of [[0, west - 2, 1], [0, ost + 2, -1], [1, sued - 2, 1], [1, nord + 2, -1]]) {
    const drin = (p) => (p[achse] - grenze) * richtung >= 0;
    ring = ring.flatMap((p, i) => {
      const q = ring.at(i - 1);
      if (drin(p) === drin(q)) return drin(p) ? [p] : [];
      const t = (grenze - q[achse]) / (p[achse] - q[achse]);
      const s = [q[0] + t * (p[0] - q[0]), q[1] + t * (p[1] - q[1])];
      return drin(p) ? [s, p] : [s];
    });
  }
  return ring;
}
const kuesten = land
  .flatMap((f) => (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]))
  .flat()
  .map(zuschneiden)
  .filter((r) => r.length > 2)
  .map((r) => {
    let letzter;
    const p = r.map(punkt).filter((q, i) => {
      if (i && Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) < 0.9) return false;
      letzter = q;
      return true;
    });
    return p.length > 2 ? 'M' + p.map((q) => q.map((x) => x.toFixed(1)).join(' ')).join('L') + 'Z' : '';
  })
  .join('');

const weg = (klasse, punkte) =>
  `<path class="weg ${klasse}" d="M${punkte.map((o) => punkt(o).map((x) => x.toFixed(1)).join(' ')).join('L')}"/>`;

const wege = [
  // Carpini 1245–1246: Lyon, Breslau, Kiew, Wolga, Karakorum
  weg('c', [[4.8, 45.8], [17, 51.1], [30.5, 50.4], [46, 48], [66, 45.5], [83, 46.5], [102.8, 47.2]]),
  // Rubruk 1253–1254: Konstantinopel, Sudak, Wolga, Karakorum
  weg('r', [[29, 41], [35, 45], [46, 49.6], [66, 48], [83, 49], [102.8, 47.7]]),
  // Marco Polo, Hinreise 1271 bis um 1275
  weg('m', [[12.3, 45.4], [18, 39], [35.1, 32.9], [46, 37], [57, 32], [67, 36.5], [76, 39], [94, 40], [116.2, 42.3]]),
  // Sauma um 1275 bis 1288
  weg('s', [[116.4, 39.9], [106, 36], [90, 37.5], [76, 40], [60, 36], [46.2, 37.4], [40, 40.5], [29, 41], [20, 36.5], [14.3, 40.8], [12.5, 41.9], [8.9, 44.4], [2.35, 48.9]]),
];

const text = (klasse, name, ort, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(ort);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>` + text('ort', name, o, dx, dy, anker);
};
const orte = [
  ort('Paris', [2.35, 48.9], 0, -10),
  ort('Lyon', [4.8, 45.8], -8, 6, 'end'),
  ort('Venedig', [12.3, 45.4], 8, -8, 'start'),
  ort('Rom', [12.5, 41.9], -6, 24, 'end'),
  ort('Kiew', [30.5, 50.4], 0, -10),
  ort('Konstantinopel', [29, 41], 8, -8, 'start'),
  ort('Akkon', [35.1, 32.9], 0, 24),
  ort('Maragha', [46.2, 37.4], 0, 26),
  ort('Wolga', [46, 48.6], -4, -20),
  ort('Kaschgar', [76, 39.5], 0, 28),
  ort('Karakorum', [102.8, 47.4], 0, -14),
  ort('Shangdu', [116.2, 42.3], -4, -12),
  ort('Peking', [116.4, 39.9], 0, 24),
];

// Legende unterhalb der Karte
const legende = [['c', 'Carpini 1245–1246'], ['r', 'Rubruk 1253–1254'], ['m', 'Marco Polo, Hinweg ab 1271'], ['s', 'Sauma bis 1288']]
  .map(([k, name], i) => {
    const x = i % 2 ? 390 : 40, y = 380 + Math.floor(i / 2) * 32;
    return `<path class="weg ${k}" d="M${x} ${y - 6}h44"/><text class="leg" x="${x + 56}" y="${y}">${name}</text>`;
  }).join('\n');

writeFileSync(new URL('../public/bilder/mongolenzeit-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Vier Reisewege durch das Mongolenreich</title>
<!-- Erzeugt von site/scripts/karte-mongolenzeit.mjs. Küsten: Natural Earth. Wege schematisch nach dem Artikel. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}.grund{fill:#fff}
.weg{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.c{stroke:#9a3324}.r{stroke:#2b5d8a;stroke-dasharray:9 5}.m{stroke:#7a5a00}.s{stroke:#2f6b3f;stroke-dasharray:2 6}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.leg{font-size:18px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.grund{fill:#13171a}
.c{stroke:#f0957f}.r{stroke:#8ec3ee}.m{stroke:#e3bd5c}.s{stroke:#8fd3a1}
text{fill:#f2f4f5;stroke:#13171a}.punkt{fill:#fff;stroke:#13171a}}
</style>
<rect class="meer" width="${breite}" height="345"/>
<path class="land" d="${kuesten}"/>
<rect class="grund" y="345" width="${breite}" height="${hoehe - 345}"/>
${wege.join('\n')}
${orte.join('\n')}
${legende}
</svg>
`);
