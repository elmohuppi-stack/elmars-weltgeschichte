#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/ausbreitung-karte-fundorte.svg: node scripts/karte-ausbreitung.mjs (in site/)
 *
 * Weltkarte ohne Grenzen, Atlantik aufgeschnitten, damit Amerika rechts liegt.
 * Küsten: Natural Earth (gemeinfrei). Fundorte und Alter: wie im Artikel.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_110m_land.geojson');

const [west, ost, nord, sued] = [-22, 322, 76, -52];
const B = 720, H = 350;
const x = (l) => ((l - west) / (ost - west)) * B;
const y = (b) => ((nord - b) / (nord - sued)) * H;
const punkt = ([l, b]) => [x(l), y(b)];

// Zweimal zeichnen (einmal um 360° versetzt), der Rest fällt aus dem Bild.
const kueste = land.flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)).flat()
  .flatMap((ring) => [0, 360].map((v) => 'M' + ring.map(([l, b]) => punkt([l + v, b]).map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z'))
  .join('');

// [Länge (westlich von -22 um 360 erhöht), Breite, Versatz x, Versatz y der Nummer, Legende]
const orte = [
  [-8.9, 31.9, -6, 0, 'Jebel Irhoud: rund 300.000 Jahre'],
  [44.3, 41.3, 0, -4, 'Dmanisi: 1,8 Millionen Jahre'],
  [35.0, 32.7, -8, 8, 'Misliya: rund 180.000 Jahre'],
  [25.4, 43.0, -10, -10, 'Bacho Kiro: rund 45.000 Jahre'],
  [84.7, 51.4, 0, 0, 'Denisova-Höhle: Denisovaner'],
  [115.9, 39.7, 0, 0, 'Zhoukoudian: Homo erectus'],
  [110.8, -7.4, -14, 4, 'Java: Homo erectus'],
  [121.0, -8.5, 6, 8, 'Flores: Homo floresiensis'],
  [133, -25, 0, 0, 'Australien: vor 50.000–65.000 Jahren'],
  [253.7, 32.8, 0, 0, 'White Sands: rund 21.000–23.000 Jahre'],
  [286.8, -41.5, 0, 0, 'Monte Verde: Alter umstritten'],
];

// Grob schematische Wege der großen Ausbreitung von Homo sapiens.
const wege = [
  'M36 2 Q38 18 37 30', 'M37 30 Q28 45 8 47', 'M38 30 Q60 24 78 20 Q95 22 103 3 Q118 -4 135 -18',
  'M78 24 Q95 45 120 42 Q150 66 190 65 Q215 66 238 50 Q260 15 282 -8 Q288 -25 286 -36',
].map((d) => d.replace(/(-?\d+) (-?\d+)/g, (_, l, b) => `${x(+l).toFixed(1)} ${y(+b).toFixed(1)}`));

const marken = orte.map(([l, b, dx, dy], i) => {
  const [px, py] = punkt([l, b]);
  return `<circle class="punkt" cx="${(px + dx).toFixed(1)}" cy="${(py + dy).toFixed(1)}" r="12"/><text class="nr" x="${(px + dx).toFixed(1)}" y="${(py + dy + 5).toFixed(1)}">${i + 1}</text>`;
}).join('\n');
const legende = orte.map((o, i) => `<text class="leg" x="14" y="${H + 30 + i * 26}">${i + 1}  ${o[4]}</text>`).join('\n');
const hoehe = H + 30 + orte.length * 26 + 24;

writeFileSync(new URL('../public/bilder/ausbreitung-karte-fundorte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${hoehe}" width="${B}" height="${hoehe}">
<title>Wichtige Fundorte und die Ausbreitung von Homo sapiens</title>
<!-- Erzeugt von site/scripts/karte-ausbreitung.mjs. Küsten: Natural Earth. -->
<style>
.grund{fill:#f7f4ec}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.6}
.weg{fill:none;stroke:#b8432f;stroke-width:3;stroke-dasharray:7 5;stroke-linecap:round}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}.nr{font-size:15px;font-weight:700;fill:#fff;text-anchor:middle}
.leg{font-size:19px;white-space:pre}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.weg{stroke:#f0957f}
text{fill:#f2f4f5}.punkt{fill:#f2f4f5;stroke:#13171a}.nr{fill:#13171a}}
</style>
<rect class="grund" width="${B}" height="${hoehe}"/>
<svg width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
${wege.map((d) => `<path class="weg" d="${d}"/>`).join('\n')}
${marken}
</svg>
${legende}
<text class="leg" x="14" y="${hoehe - 14}">- - -  Homo sapiens, stark vereinfacht</text>
</svg>
`);
