/**
 * Die erste Weltumsegelung 1519–1522 als Weltkarte ohne Grenzen.
 * Küsten: Natural Earth (gemeinfrei). Die Route ist schematisch, nach den Stationen im Artikel.
 * Aufruf: node scripts/karte-weltumsegelung.mjs (in site/)
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
// Aufgeschnitten bei 25° Ost, damit der Pazifik ganz bleibt. Längen laufen nach Westen weiter (-215 = 145° Ost).
const B = 720, WEST = -335, NORD = 62, SUED = -62, JE_GRAD = B / 360, HOCH = JE_GRAD * 1.35;
const H = Math.round((NORD - SUED) * HOCH);
const punkt = ([l, b]) => [(l - WEST) * JE_GRAD, (NORD - b) * HOCH];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');

const land = await laden(`${NE}/ne_110m_land.geojson`);
const ringe = land.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat();
const kueste = ringe.flatMap((r) => [0, -360].map((v) => 'M' + r.map(([l, b]) => f(punkt([l + v, b]))).join('L') + 'Z')).join('');

const hin = [[-6.4, 36.8], [-16, 28], [-19, 8], [-32, -6], [-43, -23], [-55, -36], [-64, -43], [-67.7, -49.3], [-68.3, -52.4], [-71, -53.8], [-75, -52.6],
  [-78, -42], [-82, -30], [-105, -18], [-140, -6], [-158, 0], [-180, 9], [-215, 13.4], [-234.8, 10], [-236, 10.3], [-242, 8], [-245.5, 5], [-240, 6], [-232.6, 0.7]];
const zurueck = [[-232.6, 0.7], [-235, -9.5], [-255, -22], [-290, -38], [-320, -40], [-341, -36], [-350, -28], [-362, -8], [-378, 6], [-383.5, 15.5], [-392, 30], [-385, 39], [-366.4, 36.8]];
const zug = (p) => [0, 360].map((v) => 'M' + p.map(([l, b]) => f(punkt([l + v, b]))).join('L')).join('');

// [Länge, Breite, Legende, Versatz x, Versatz y]
const orte = [
  [-6.4, 36.8, 'Sanlúcar: ab Sept. 1519', 6, -20],
  [-67.7, -49.3, 'San Julián: April 1520', 20, -2],
  [-72, -53.5, 'Magellanstraße: Okt. 1520', -18, 12],
  [-215, 13.4, 'Guam: März 1521', 0, -20],
  [-236, 10.3, 'Cebu und Mactan: April 1521', -12, -18],
  [-232.6, 0.7, 'Tidore: Nov. 1521', 16, 14],
  [-341.5, -35, 'Kap: Mai 1522', -12, -18],
  [-383.5, 15.5, 'Kapverden: Juli 1522', -22, 0],
];
const marken = orte.map(([l, b, , dx, dy], i) => {
  const [x, y] = punkt([l < WEST ? l + 360 : l, b]);
  const [mx, my] = [x + dx, y + dy];
  return `<path class="zeiger" d="M${f([x, y])}L${f([mx, my])}"/><circle class="ort" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"/><circle class="nr" cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="11.5"/><text class="zahl" x="${mx.toFixed(1)}" y="${(my + 6).toFixed(1)}">${i + 1}</text>`;
}).join('\n');

const legende = orte.map(([, , name], i) => {
  const x = 24 + Math.floor(i / 4) * 360, y = H + 34 + (i % 4) * 28;
  return `<text class="leg" x="${x}" y="${y}">${i + 1}  ${name}</text>`;
}).join('\n');
const yArt = H + 34 + 4 * 28 + 10;
const arten = [['hin', 'Hinfahrt der Flotte bis Tidore', 24], ['heim', 'Heimfahrt der Victoria', 384]].map(([k, name, x]) =>
  `<path class="weg ${k}" d="M${x} ${yArt - 6}h40"/><text class="leg" x="${x + 50}" y="${yArt}">${name}</text>`).join('\n');
const hinweis = yArt + 30;
const gesamt = hinweis + 16;

writeFileSync(new URL('../public/bilder/weltumsegelung-karte-route.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${gesamt}" width="${B}" height="${gesamt}">
<title>Schematische Route der ersten Weltumsegelung, 1519 bis 1522</title>
<!-- Erzeugt von site/scripts/karte-weltumsegelung.mjs. Küsten: Natural Earth. Route schematisch. -->
<style>
.grund{fill:#f7f4ec}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.7}
.weg{fill:none;stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}
.hin{stroke:#9a3324}.heim{stroke:#1f5f8b;stroke-dasharray:7 5}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;font-size:18px;fill:#1a2024;white-space:pre}
.zahl{font-weight:700;text-anchor:middle;fill:#fff}.nr{fill:#1a2024;stroke:#fff;stroke-width:1.5}
.ort{fill:#1a2024}.zeiger{stroke:#1a2024;stroke-width:1;fill:none}.leise{font-style:italic;fill:#48616e}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
.hin{stroke:#f0957f}.heim{stroke:#7cc0ee}
text{fill:#f2f4f5}.zahl{fill:#13171a}.nr{fill:#f2f4f5;stroke:#13171a}.ort{fill:#f2f4f5}.zeiger{stroke:#f2f4f5}.leise{fill:#9fb6c2}}
</style>
<rect class="grund" width="${B}" height="${gesamt}"/>
<svg x="0" y="0" width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
<path class="weg hin" d="${zug(hin)}"/>
<path class="weg heim" d="${zug(zurueck)}"/>
${marken}
</svg>
${legende}
${arten}
<text class="leise" x="24" y="${hinweis}">Route schematisch, keine genauen Kurse.</text>
</svg>
`);
