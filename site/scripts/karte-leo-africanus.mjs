// node scripts/karte-leo-africanus.mjs (in site/)
// Karte ohne Grenzen: Küsten (Natural Earth, gemeinfrei), Orte und schematische Wege nach dem Artikel.
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const [west, sued, ost, nord] = [-18, 9, 43, 47];
const B = 720;
const jeGrad = B / (ost - west);
const streckung = 1 / Math.cos(((sued + nord) / 2) * (Math.PI / 180));
const H = Math.round((nord - sued) * jeGrad * streckung);
const punkt = ([l, b]) => [(l - west) * jeGrad, (nord - b) * jeGrad * streckung];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');

const land = await laden(`${NE}/ne_50m_land.geojson`);
const sichtbar = (r) => r.some(([l]) => l > west - 40 && l < ost + 40) && r.some(([, b]) => b > sued - 20 && b < nord + 20);
const kueste = land.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat()
  .filter(sichtbar)
  .map((r) => {
    let letzter = [-99, -99];
    const p = r.map(punkt).filter((q) => (Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) > 1.8 ? (letzter = q, true) : false));
    return p.length > 2 ? 'M' + p.map(f).join('L') + 'Z' : '';
  }).join('');

const ort = {
  granada: [-3.6, 37.18], fes: [-5.0, 34.03], safi: [-9.24, 32.3], marrakesch: [-7.99, 31.63],
  walata: [-7.02, 17.3], timbuktu: [-3.0, 16.77], gao: [-0.04, 16.27], djenne: [-4.55, 13.9],
  kano: [8.52, 12.0], bornu: [13.2, 12.6], agades: [7.99, 16.97],
  konstantinopel: [28.98, 41.01], kairo: [31.24, 30.05], assuan: [32.9, 24.09], dschidda: [39.17, 21.5],
  kreta: [26.6, 35.0], rhodos: [28.22, 36.44], rom: [12.48, 41.9], bologna: [11.34, 44.49], tunis: [10.17, 36.8],
};

/** Geglätteter Linienzug durch Orte oder [Länge, Breite]-Zwischenpunkte. */
const weg = (klasse, stationen) => {
  const p = stationen.map((s) => punkt(typeof s === 'string' ? ort[s] : s));
  // Catmull-Rom: die Linie läuft durch jeden Ort.
  let d = 'M' + f(p[0]);
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    d += 'C' + f([b[0] + (c[0] - a[0]) / 8, b[1] + (c[1] - a[1]) / 8]) + ' ' + f([c[0] - (e[0] - b[0]) / 8, c[1] - (e[1] - b[1]) / 8]) + ' ' + f(c);
  }
  return `<path class="${klasse}" d="${d}"/>`;
};

const wege = [
  weg('reise', ['granada', [-4.4, 35.6], 'fes']),
  weg('reise', ['fes', 'safi']),
  weg('reise', ['fes', 'marrakesch']),
  weg('reise', ['fes', [-4.3, 31.3], [-5, 23.6], 'timbuktu', 'gao']),
  weg('zweifel', ['timbuktu', 'walata', 'djenne', 'kano', 'bornu', 'agades', [20, 22], 'kairo']),
  weg('reise', ['fes', [1, 37.8], [10, 38.6], [17, 36], [25, 36.5], 'konstantinopel']),
  weg('reise', ['konstantinopel', [27, 36.5], 'kairo', 'assuan', [36, 24.5], 'dschidda']),
  weg('gefangen', ['kreta', 'rhodos']),
  weg('gefangen', ['rhodos', [20, 34.5], [15.5, 37], 'rom']),
].join('\n');

// [Ort, Legende, Versatz x, Versatz y]
const marken = [
  ['granada', 'Granada', 0, 0],
  ['fes', 'Fès', 8, 0],
  ['safi', 'Safi', -22, -10],
  ['marrakesch', 'Marrakesch', -16, 20],
  ['timbuktu', 'Timbuktu', -4, -10],
  ['gao', 'Gao', 14, 6],
  ['bornu', 'Bornu (bezweifelt)', 0, 0],
  ['konstantinopel', 'Konstantinopel', 0, 0],
  ['kairo', 'Kairo', 0, 0],
  ['assuan', 'Assuan', 0, 0],
  ['dschidda', 'Dschidda', 0, 0],
  ['kreta', 'vor Kreta: gefangen', 0, 8],
  ['rhodos', 'Rhodos', 10, -4],
  ['rom', 'Rom', 0, 4],
  ['bologna', 'Bologna', 0, -4],
  ['tunis', 'Tunis (nach 1527?)', 0, 0],
];
const zeichen = marken.map(([k, , dx, dy], i) => {
  const [x, y] = punkt(ort[k]);
  const linie = Math.hypot(dx, dy) > 12 ? `<path class="zeiger" d="M${f([x, y])}L${f([x + dx, y + dy])}"/><circle class="ort" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"/>` : '';
  return `${linie}<circle class="punkt" cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="12"/><text class="nr" x="${(x + dx).toFixed(1)}" y="${(y + dy + 5).toFixed(1)}">${i + 1}</text>`;
}).join('\n');
const nebenorte = [['walata', 'Walata', -8, -9, 'end'], ['djenne', 'Djenné', -8, 14, 'end'], ['agades', 'Agades', 0, -10, 'middle'], ['kano', 'Kano', 0, 22, 'middle']]
  .map(([k, name, dx, dy, anker]) => {
    const [x, y] = punkt(ort[k]);
    return `<circle class="ort" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/><text class="neben" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
  }).join('\n');

const zeilen = Math.ceil(marken.length / 3);
const legende = marken.map(([, name], i) => `<text class="leg" x="${14 + Math.floor(i / zeilen) * (B / 3)}" y="${H + 30 + (i % zeilen) * 27}">${i + 1}  ${name}</text>`).join('\n');
const arten = [['reise', 'Reisen nach eigenen Angaben'], ['zweifel', 'zweite Südreise, stark bezweifelt'], ['gefangen', 'als Gefangener']];
const y0 = H + 30 + zeilen * 27 + 12;
const linien = arten.map(([k, name], i) => `<path class="${k}" d="M14 ${y0 + i * 27 - 6}h52"/><text class="leg" x="78" y="${y0 + i * 27}">${name}</text>`).join('\n');
const hoehe = y0 + arten.length * 27 - 8;

writeFileSync(new URL('../public/bilder/leo-africanus-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${hoehe}" width="${B}" height="${hoehe}">
<title>Die Reisen des al-Hasan al-Wazzan</title>
<!-- Erzeugt von site/scripts/karte-leo-africanus.mjs. Küsten: Natural Earth. -->
<style>
.grund{fill:#f7f4ec}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.6}
.reise,.zweifel,.gefangen{fill:none;stroke-linecap:round;stroke-linejoin:round}
.reise{stroke:#b8432f;stroke-width:3}.zweifel{stroke:#b8432f;stroke-width:3;stroke-dasharray:1 7}.gefangen{stroke:#2f5f86;stroke-width:3;stroke-dasharray:9 6}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}.ort{fill:#1a2024}.zeiger{stroke:#1a2024;stroke-width:1.2}
.nr{font-size:15px;font-weight:700;fill:#fff;text-anchor:middle}.leg{font-size:19px;white-space:pre}
.neben{font-size:18px;stroke:#f7f4ec;stroke-width:3.5px;paint-order:stroke;stroke-linejoin:round}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.reise,.zweifel{stroke:#f0957f}.gefangen{stroke:#8fc3ea}
text{fill:#f2f4f5}.punkt{fill:#f2f4f5;stroke:#13171a}.ort{fill:#f2f4f5}.zeiger{stroke:#f2f4f5}.nr{fill:#13171a}.neben{stroke:#2b3134}}
</style>
<rect class="grund" width="${B}" height="${hoehe}"/>
<svg width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
${wege}
${nebenorte}
${zeichen}
</svg>
${legende}
${linien}
</svg>
`);
