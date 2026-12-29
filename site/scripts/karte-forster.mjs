/**
 * Cooks zweite Reise (1772–1775) als Weltkarte für den Artikel über Georg Forster.
 * Küsten: Natural Earth (gemeinfrei). Die Route ist schematisch.
 * Aufruf: node scripts/karte-forster.mjs
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const B = 720, WEST = -45, NORD = 60, SUED = -76, JE_GRAD = B / 360, HOCH = JE_GRAD * 1.4;
const H = Math.round((NORD - SUED) * HOCH);
const punkt = ([l, b]) => [(l - WEST) * JE_GRAD, (NORD - b) * HOCH];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');

const land = await laden(`${NE}/ne_110m_land.geojson`);
const ringe = land.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat();
// Jeden Ring auch um 360° verschoben zeichnen, weil die Karte bei 45° West aufgeschnitten ist.
const kueste = ringe.flatMap((r) => [0, 360].map((v) => 'M' + r.map(([l, b]) => f(punkt([l + v, b]))).join('L') + 'Z')).join('');

// Längen östlich von 180° laufen weiter (210 = 150° West).
const wege = {
  j1: [[[-4, 50], [-18, 33], [-24, 16], [-18, -5], [-2, -22], [18.4, -34], [9, -54], [39.6, -66.6], [70, -55], [110, -61], [145, -58], [166.6, -46], [174.3, -41.1]]],
  j2: [[[174.3, -41.1], [195, -46], [226, -43], [225, -25], [210.5, -17.6], [185, -21], [174.3, -41.1], [190, -60], [225, -66], [253, -71], [265, -45], [250.6, -27.1], [221, -10], [210.5, -17.6]]],
  j3: [[[210.5, -17.6], [185, -20], [169.3, -19.5], [165, -23], [174.3, -41.1], [210, -55], [250, -55], [290, -55.5], [315, -55]],
    [[-45, -55], [-37, -54.3], [-10, -57], [8, -52], [18.4, -34], [-6, -16], [-14, -8], [-29, 20], [-28, 38], [-4, 50]]],
};

// [Länge, Breite, Legende, Versatz x, Versatz y]
const orte = [
  [-4, 50, 'Plymouth, ab Juli 1772', -18, -4],
  [18.4, -34, 'Kap, Nov. 1772', 16, -14],
  [39.6, -66.6, 'Polarkreis, Jan. 1773', 0, 0],
  [166.6, -46, 'Dusky Bay, März 1773', -20, 14],
  [174.3, -41.1, 'Queen-Charlotte-Sund', 20, 10],
  [210.5, -17.6, 'Tahiti, Aug. 1773', 4, -18],
  [253, -71, '71° Süd, Jan. 1774', 0, 0],
  [250.6, -27.1, 'Osterinsel, März 1774', 0, 0],
  [221, -10, 'Marquesas, April 1774', 12, -16],
  [169.3, -19.5, 'Tanna, August 1774', -10, -18],
  [290, -55.5, 'Feuerland, Dez. 1774', 0, 0],
  [-4, 50, 'Spithead, Juli 1775', 20, 16],
];
const marken = orte.map(([l, b, , dx, dy], i) => {
  const [x, y] = punkt([l, b]);
  const [mx, my] = [x + dx, y + dy];
  const linie = dx || dy ? `<path class="zeiger" d="M${f([x, y])}L${f([mx, my])}"/><circle class="ort" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"/>` : '';
  return `${linie}<circle class="nr" cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="11.5"/><text class="zahl" x="${mx.toFixed(1)}" y="${(my + 5).toFixed(1)}">${i + 1}</text>`;
}).join('\n');

const zeilen = Math.ceil(orte.length / 2);
const legende = orte.map(([, , name], i) => {
  const x = 24 + Math.floor(i / zeilen) * 360, y = H + 34 + (i % zeilen) * 28;
  return `<text class="leg" x="${x}" y="${y}">${i + 1}  ${name}</text>`;
}).join('\n');
const yArt = H + 34 + zeilen * 28 + 10;
const arten = [['j1', '1772/73', 24], ['j2', '1773/74', 200], ['j3', '1774/75', 376]].map(([k, name, x]) =>
  `<path class="weg ${k}" d="M${x} ${yArt - 6}h40"/><text class="leg" x="${x + 50}" y="${yArt}">${name}</text>`).join('')
  + `<text class="leg leise" x="552" y="${yArt}">schematisch</text>`;
const gesamt = yArt + 18;

writeFileSync(new URL('../public/bilder/forster-karte-weltreise.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${gesamt}" width="${B}" height="${gesamt}">
<title>Schematische Route der zweiten Reise James Cooks, 1772 bis 1775</title>
<!-- Erzeugt von site/scripts/karte-forster.mjs. Küsten: Natural Earth. Route schematisch. -->
<style>
.grund{fill:#f7f4ec}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.7}
.weg{fill:none;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.j1{stroke:#9a3324}.j2{stroke:#1f5f8b;stroke-dasharray:7 4}.j3{stroke:#3f6b2a;stroke-dasharray:1.5 4.5;stroke-width:3}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;font-size:18px;fill:#1a2024;white-space:pre}
.zahl{font-size:18px;font-weight:700;text-anchor:middle;fill:#fff}.nr{fill:#1a2024;stroke:#fff;stroke-width:1.5}
.ort{fill:#1a2024}.zeiger{stroke:#1a2024;stroke-width:1;fill:none}.leise{font-style:italic;fill:#48616e}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
.j1{stroke:#f0957f}.j2{stroke:#7cc0ee}.j3{stroke:#a5d486}
text{fill:#f2f4f5}.zahl{fill:#13171a}.nr{fill:#f2f4f5;stroke:#13171a}.ort{fill:#f2f4f5}.zeiger{stroke:#f2f4f5}.leise{fill:#9fb6c2}}
</style>
<rect class="grund" width="${B}" height="${gesamt}"/>
<svg x="0" y="0" width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
${Object.entries(wege).map(([k, z]) => `<path class="weg ${k}" d="${z.map((w) => 'M' + w.map((p) => f(punkt(p))).join('L')).join('')}"/>`).join('\n')}
${marken}
</svg>
${legende}
${arten}
</svg>
`);
