#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/arktis-karte.svg: node scripts/karte-arktis.mjs (in site/)
 *
 * Blick von oben auf den Nordpol (stereografisch). Küsten: Natural Earth (gemeinfrei).
 * Die Wege verbinden wenige bekannte Punkte der Fahrten und sind stark vereinfacht.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const land = await laden(`${NE}/ne_50m_land.geojson`);

const B = 720, H = 920, M = [360, 362], R = 350, rand = 60, rad = Math.PI / 180;
const skala = R / Math.tan(((90 - rand) / 2) * rad);
const punkt = ([laenge, breite]) => {
  const r = skala * Math.tan(((90 - breite) / 2) * rad), w = (laenge + 45) * rad;
  return [M[0] + r * Math.sin(w), M[1] + r * Math.cos(w)];
};
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');
const ringe = land.flatMap((x) => (x.geometry.type === 'Polygon' ? x.geometry.coordinates : x.geometry.coordinates.flat()))
  .filter((r) => r.some(([, b]) => b > 50));
const kueste = ringe.map((r) => {
  let letzter;
  const p = r.map(([l, b]) => punkt([l, Math.max(b, 20)])).filter((q) => {
    if (letzter && Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) < 1.8) return false;
    return (letzter = q);
  });
  return p.length > 5 ? 'M' + p.map(f).join('L') + 'Z' : '';
}).join('');

const franklin = [[-64, 73], [-80, 74.1], [-91.9, 74.6], [-96, 74], [-96.3, 72.3], [-98.4, 70.2]];
const amundsen = [[-57, 66], [-58, 71], [-68, 74.6], [-82, 74], [-91.9, 74.4], [-95, 73], [-95, 71], [-94.5, 69.5], [-95.9, 68.6], [-101, 68.6], [-108, 68.5], [-116, 68.9], [-125, 70.3], [-139, 69.8], [-156, 71.7], [-168, 68], [-168.5, 65.6], [-165.4, 64.5]];
const vega = [[14, 68], [26, 71.5], [55, 71], [70, 73.8], [90, 76], [104.3, 77.9], [115, 75], [130, 74], [150, 72], [162, 70.5], [176, 69.8], [-173.5, 67.1], [-169, 65.8]];
const fram = [[133, 77.5], [138, 79], [128, 80], [115, 82], [102, 84], [80, 85], [62, 85.8], [35, 84.5], [15, 83], [11, 81]];
const nansen = [[102, 84], [96, 86.2], [70, 84], [62, 82], [56, 81.2], [49.5, 80]];
const peary = [[-70, 83.1], [-70, 90]];
const weg = (k, w) => `<path class="weg ${k}" d="M${w.map((p) => f(punkt(p))).join('L')}"/>`;
const text = (k, name, [x, y], anker = 'middle') => `<text class="${k}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}">${name}</text>`;
const bei = (o, dx = 0, dy = 0) => { const [x, y] = punkt(o); return [x + dx, y + dy]; };
const ort = (name, o, dx, dy, anker) => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>` + text('ort', name, [x + dx, y + dy], anker);
};
const legende = [['franklin', 'Franklin 1845–1846'], ['vega', 'Nordenskiöld, Vega 1878–1879'], ['fram', 'Drift der Fram 1893–1896'], ['nansen', 'Nansen und Johansen 1895–1896'], ['amundsen', 'Amundsen, Gjøa 1903–1906'], ['peary', 'Peary 1909, Ziel unbewiesen']]
  .map(([k, name], i) => {
    const x = i % 2 ? 372 : 22, y = 752 + Math.floor(i / 2) * 52;
    return `<path class="weg ${k}" d="M${x} ${y}h40"/>${text('leg', name.split(', ')[0], [x + 52, y + 2], 'start')}${name.includes(', ') ? text('leg', name.split(', ')[1], [x + 52, y + 24], 'start') : ''}`;
  }).join('\n');

writeFileSync(new URL('../public/bilder/arktis-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" width="${B}" height="${H}">
<title>Die Arktis vom Nordpol aus gesehen, mit den Wegen von Franklin, Nordenskiöld, Nansen, Amundsen und Peary</title>
<!-- Erzeugt von site/scripts/karte-arktis.mjs. Küsten: Natural Earth. Wege stark vereinfacht. -->
<style>
.grund{fill:#fff}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:1.4}.fuellung{fill:#f7f4ec}.netz{fill:none;stroke:#b9c8cf;stroke-width:1}
.weg{fill:none;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.franklin{stroke:#b8432f}.amundsen{stroke:#1a2024;stroke-dasharray:3 7}.vega{stroke:#8a5a9e}.fram{stroke:#1f5f7a}.nansen{stroke:#2f7d4f;stroke-dasharray:9 6}.peary{stroke:#c07a12}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.85;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.gross{font-size:19px;font-style:italic;fill:#48616e}.leg{font-size:19px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.fuellung{fill:#2b3134}.netz{stroke:#34454e}
.franklin{stroke:#f0957f}.amundsen{stroke:#f2f4f5}.vega{stroke:#cfa3e0}.fram{stroke:#8fc8e0}.nansen{stroke:#8fd4a8}.peary{stroke:#f2c46a}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}}
</style>
<defs><clipPath id="c"><circle cx="${M[0]}" cy="${M[1]}" r="${R}"/></clipPath><path id="k" d="${kueste}"/></defs>
<rect class="grund" width="${B}" height="${H}"/>
<circle class="meer" cx="${M[0]}" cy="${M[1]}" r="${R}"/>
<g clip-path="url(#c)"><use href="#k" class="land"/><use href="#k" class="fuellung"/></g>
${[70, 80].map((b) => `<circle class="netz" cx="${M[0]}" cy="${M[1]}" r="${(skala * Math.tan(((90 - b) / 2) * rad)).toFixed(1)}"/>`).join('')}
${weg('vega', vega)}
${weg('franklin', franklin)}
${weg('amundsen', amundsen)}
${weg('fram', fram)}
${weg('nansen', nansen)}
${weg('peary', peary)}
${text('gross', 'Grönland', bei([-40, 72]))}
${text('gross', 'Sibirien', bei([105, 68]))}
${text('gross', 'Kanada', bei([-108, 63]))}
${text('gross', 'Alaska', bei([-150, 65]))}
${text('gross', 'Norwegen', bei([17, 64], 6, 0))}
${text('gross', 'Polarmeer', bei([-175, 81]))}
${ort('Nordpol', [0, 90], 10, -8, 'start')}
${ort('King-William-Insel', [-97.5, 69], 6, 26, 'start')}
${ort('Beechey-Insel', [-91.9, 74.7], -10, -8, 'end')}
${text('ort', 'Beringstraße', bei([-169, 65.8], 2, -16), 'start')}
${text('ort', 'Spitzbergen', bei([18, 78.5], 14, 18), 'start')}
${text('ort', 'Franz-Joseph-Land', bei([56, 80.5], 14, -4), 'start')}
${legende}
</svg>
`);
