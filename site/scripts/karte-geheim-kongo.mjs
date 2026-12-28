// Karte zu „Gift für Lumumba“: der Kongo 1960/61.
// node scripts/karte-geheim-kongo.mjs (in site/)
// Küsten und Grenzen: Natural Earth (gemeinfrei). Katanga in den Grenzen der
// früheren Provinz, wie Natural Earth sie führt.
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const laender = await laden(`${NE}/ne_50m_admin_0_countries.geojson`);
const provinzen = await laden(`${NE}/ne_10m_admin_1_states_provinces.geojson`);

const [west, sued, ost, nord] = [11.0, -14.2, 32.0, 6.0];
const B = 720;
const jeGrad = B / (ost - west);
const H = Math.round((nord - sued) * jeGrad);
const punkt = (l, b) => [(l - west) * jeGrad, (nord - b) * jeGrad];
const f = (p) => p.map((z) => z.toFixed(1)).join(' ');
const pfad = (features) => features.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat()
  .filter((r) => r.some(([l, b]) => l > west - 12 && l < ost + 12 && b > sued - 12 && b < nord + 12))
  .map((r) => 'M' + r.map(([l, b]) => f(punkt(l, b))).join('L') + 'Z').join('');

const istKongo = (x) => x.properties.ADMIN === 'Democratic Republic of the Congo';
const katanga = provinzen.filter((x) => x.properties.admin === 'Democratic Republic of the Congo' && x.properties.name === 'Katanga');
if (katanga.length !== 1) throw new Error('Katanga unvollständig: ' + katanga.map((x) => x.properties.name));

// [Länge, Breite, Name, Versatz x, Versatz y, Ausrichtung, Klasse]
const orte = [
  [15.31, -4.32, 'Léopoldville', 10, -8, 'start', 'haupt'],
  [14.87, -5.25, 'Thysville', 10, 16, 'start'],
  [25.19, 0.52, 'Stanleyville', 0, -12, 'middle'],
  [20.59, -4.33, 'Port Francqui', 0, 26, 'middle'],
  [23.60, -6.15, 'Bakwanga', 0, -12, 'middle'],
  [27.48, -11.66, 'Elisabethville', -12, 6, 'end', 'haupt'],
];
const marken = orte.map(([l, b, name, dx, dy, anker, klasse = '']) => {
  const [x, y] = punkt(l, b);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${klasse ? 6.5 : 4.5}"/><text class="stadt ${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
}).join('\n');
const schrift = (klasse, name, l, b) => {
  const [x, y] = punkt(l, b);
  return `<text class="${klasse}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${name}</text>`;
};

writeFileSync(new URL('../public/bilder/geheim-kongo-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" width="${B}" height="${H}">
<title>Der Kongo 1960 und 1961</title>
<!-- Erzeugt von site/scripts/karte-geheim-kongo.mjs. Küsten und Grenzen: Natural Earth. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.9}.ziel{fill:#efe3c8;stroke:#1a2024;stroke-width:1.6}.ab{fill:#dfa595;stroke:#9a3324;stroke-width:.8}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.stadt{font-size:19px;font-weight:600}.haupt{font-size:22px;font-weight:700}
.gebiet{font-size:18px;font-style:italic;fill:#4d5a61}.eigen{font-size:26px;letter-spacing:5px;font-style:normal;fill:#1a2024}.kat{font-size:24px;font-weight:700;letter-spacing:2px;font-style:normal;fill:#6d2015}.see{font-size:18px;font-style:italic;fill:#48616e;stroke:none}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.ziel{fill:#3d3a2e;stroke:#f2f4f5}.ab{fill:#6f3227;stroke:#f0957f}
text{fill:#f2f4f5;stroke:#13171a}.gebiet{fill:#b9c4ca}.eigen{fill:#f2f4f5}.kat{fill:#ffc9bb}.see{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}}
</style>
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${pfad(laender.filter((x) => !istKongo(x)))}"/>
<path class="ziel" d="${pfad(laender.filter(istKongo))}"/>
<path class="ab" d="${pfad(katanga)}"/>
${schrift('gebiet eigen', 'KONGO', 22.3, 0.0)}
${schrift('gebiet kat', 'KATANGA', 26.3, -8.7)}
${schrift('see', 'Atlantik', 12.2, -9.0)}
${schrift('gebiet', 'Angola', 18.0, -11.5)}
${schrift('gebiet', 'Nordrhodesien', 26.0, -13.7)}
${marken}
</svg>
`);
