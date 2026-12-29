#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/binnenland-karte.svg: node scripts/karte-binnenland.mjs (in site/)
 *
 * Küsten und Flüsse: Natural Earth (gemeinfrei). Ohne Grenzen. Die Wege verbinden
 * bekannte Orte der Reisen (nach Michael Ward, Alpine Journal) und sind stark vereinfacht.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const land = await laden(`${NE}/ne_50m_land.geojson`);
const fluesse = await laden(`${NE}/ne_50m_rivers_lake_centerlines.geojson`);

const B = 720, H = 580;
const [west, sued, ost, nord] = [73, 22.5, 106, 43];
const mx = B / (ost - west), my = H / (nord - sued);
const punkt = ([l, b]) => [(l - west) * mx, (nord - b) * my];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');
const innen = ([l, b]) => l > west - 8 && l < ost + 8 && b > sued - 8 && b < nord + 8;
const linien = (g) => (g.type === 'LineString' ? [g.coordinates] : g.type === 'Polygon' || g.type === 'MultiLineString' ? g.coordinates : g.coordinates.flat());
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
const pfad = (r, zu) => {
  const p = zu ? zuschneiden(r) : r.filter(innen);
  return p.length > 2 ? 'M' + p.map((q) => f(punkt(q))).join('L') + (zu ? 'Z' : '') : '';
};
const kueste = land.flatMap((x) => linien(x.geometry)).map((r) => pfad(r, true)).join('');
const wasser = fluesse.filter((x) => x.geometry).flatMap((x) => linien(x.geometry)).map((r) => pfad(r, false)).join('');

const leh = [77.58, 34.16], lhasa = [91.1, 29.65], darj = [88.26, 27.04], dun = [94.66, 40.14], dart = [101.96, 30.05];
const nain = [leh, [78.8, 33.8], [81.5, 33.3], [85, 32.2], [88, 31.4], [90.6, 30.9], lhasa, [91.77, 29.23], [91.86, 27.59], [92.1, 26.75]];
const kishen = [darj, [89.6, 28.92], lhasa, [92.05, 31.48], [91.9, 33], [94, 35.6], [94.9, 36.4], dun, [96, 36.6], [97, 33], dart, [100.27, 30], [99.1, 30], [97, 28.7], [95.8, 30.7], [92, 29.1], [89.6, 28.92], darj];
const weg = (k, w) => `<path class="weg ${k}" d="M${w.map((p) => f(punkt(p))).join('L')}"/>`;
const text = (k, name, o, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<text class="${k}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker) => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>` + text('ort', name, o, dx, dy, anker);
};

writeFileSync(new URL('../public/bilder/binnenland-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" width="${B}" height="${H}">
<title>Die Wege der Pandits Nain Singh und Kishen Singh durch Tibet</title>
<!-- Erzeugt von site/scripts/karte-binnenland.mjs. Küsten und Flüsse: Natural Earth. Wege vereinfacht. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}.fluss{fill:none;stroke:#7fa6bb;stroke-width:1.3}
.weg{fill:none;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}.nain{stroke:#1f5f7a}.kishen{stroke:#b8432f;stroke-dasharray:9 6}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.85;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:19px;font-weight:600}.gross{font-size:19px;font-style:italic;fill:#48616e}.leg{font-size:19px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}.kasten{fill:#fff;fill-opacity:.9;stroke:#8d9ba3}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.fluss{stroke:#5d8399}.nain{stroke:#8fc8e0}.kishen{stroke:#f0957f}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}.kasten{fill:#13171a;stroke:#66757d}}
</style>
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
<path class="fluss" d="${wasser}"/>
${text('gross', 'T I B E T', [85.5, 30.2])}
${text('gross', 'Taklamakan', [83, 39])}
${text('gross', 'Indien', [80, 25.5])}
${text('gross', 'China', [102.5, 36])}
${text('gross', 'Himalaya', [83.5, 27.9])}
${weg('nain', nain)}
${weg('kishen', kishen)}
${ort('Leh', leh, 0, -11)}
${ort('Lhasa', lhasa, 8, -9, 'start')}
${ort('Darjeeling', darj, -9, 5, 'end')}
${ort('Dunhuang', dun, 10, -4, 'start')}
${ort('Tatsienlu', dart, -2, -12, 'middle')}
<rect class="kasten" x="12" y="12" width="330" height="72" rx="6"/>
<path class="weg nain" d="M26 36H76"/><text class="leg" x="88" y="42">Nain Singh, 1874–1875</text>
<path class="weg kishen" d="M26 64H76"/><text class="leg" x="88" y="70">Kishen Singh, 1878–1882</text>
</svg>
`);
