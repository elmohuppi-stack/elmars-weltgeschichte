// Karte zu „Guatemala 1954: Der Sturz aus dem Radio“: Schauplätze 1954.
// node scripts/karte-geheim-guatemala.mjs (in site/)
// Küsten und Grenzen: Natural Earth (gemeinfrei), heutiger Stand.
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const laender = await laden(`${NE}/ne_10m_admin_0_countries.geojson`);

const [west, sued, ost, nord] = [-92.6, 13.0, -87.0, 18.1];
const B = 720;
const jeGrad = B / (ost - west);
const streckung = 1 / Math.cos(((sued + nord) / 2) * (Math.PI / 180));
const H = Math.round((nord - sued) * jeGrad * streckung);
const punkt = (l, b) => [(l - west) * jeGrad, (nord - b) * jeGrad * streckung];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');
const pfad = (features) => features.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat()
  .filter((r) => r.some(([l, b]) => l > west - 3 && l < ost + 3 && b > sued - 3 && b < nord + 3))
  .map((r) => 'M' + r.map(([l, b]) => f(punkt(l, b))).join('L') + 'Z').join('');

const andere = laender.filter((x) => x.properties.ADMIN !== 'Guatemala');
const guatemala = laender.filter((x) => x.properties.ADMIN === 'Guatemala');

// [Länge, Breite, Name, Versatz x, Versatz y, Ausrichtung, Klasse]
const orte = [
  [-90.51, 14.63, 'Guatemala-Stadt', -10, -10, 'end', 'haupt'],
  [-91.37, 14.28, 'Tiquisate', 0, 27, 'middle'],
  [-88.60, 15.73, 'Puerto Barrios', -10, -12, 'end'],
  [-88.84, 15.48, 'Bananera', -12, 4, 'end'],
  [-89.36, 15.12, 'Gualán', -10, -8, 'end'],
  [-89.53, 14.97, 'Zacapa', -11, 4, 'end'],
  [-89.54, 14.80, 'Chiquimula', -11, 12, 'end'],
  [-89.35, 14.56, 'Esquipulas', 2, 28, 'middle'],
];
const marken = orte.map(([l, b, name, dx, dy, anker, klasse = '']) => {
  const [x, y] = punkt(l, b);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${klasse ? 6.5 : 4.5}"/><text class="stadt ${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
}).join('\n');
const schrift = (klasse, name, l, b) => {
  const [x, y] = punkt(l, b);
  return `<text class="${klasse}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${name}</text>`;
};

writeFileSync(new URL('../public/bilder/geheim-guatemala-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" width="${B}" height="${H}">
<title>Schauplätze in Guatemala 1954</title>
<!-- Erzeugt von site/scripts/karte-geheim-guatemala.mjs. Küsten und heutige Grenzen: Natural Earth. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:1}.ziel{fill:#ecd3ca;stroke:#9a3324;stroke-width:1.4}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.stadt{font-size:19px;font-weight:600}.haupt{font-size:22px;font-weight:700}
.gebiet{font-size:19px;font-style:italic;fill:#4d5a61}.eigen{font-size:28px;letter-spacing:4px;font-style:normal;fill:#6d2015}.see{font-size:18px;font-style:italic;fill:#48616e;stroke:none}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.ziel{fill:#57302a;stroke:#f0957f}
text{fill:#f2f4f5;stroke:#13171a}.gebiet{fill:#b9c4ca}.eigen{fill:#ffc9bb}.see{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}}
</style>
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${pfad(andere)}"/>
<path class="ziel" d="${pfad(guatemala)}"/>
${schrift('gebiet eigen', 'GUATEMALA', -90.45, 15.55)}
${schrift('gebiet', 'Mexiko', -91.5, 17.65)}
${schrift('gebiet', 'Mexiko', -92.05, 16.0)}
${schrift('gebiet', 'Honduras', -88.2, 14.65)}
${schrift('gebiet', 'El Salvador', -88.9, 13.75)}
${schrift('gebiet', 'Britisch-', -88.65, 17.35)}
${schrift('gebiet', 'Honduras', -88.65, 17.08)}
${schrift('see', 'Pazifik', -91.3, 13.4)}
${schrift('see', 'Karibisches Meer', -87.85, 16.45)}
${marken}
</svg>
`);
