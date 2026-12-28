#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/herrschaft-der-koenige-karte.svg:
 * node scripts/karte-herrschaft-der-koenige.mjs (in site/)
 *
 * Küsten und heutige Staatsgrenzen: Natural Earth (gemeinfrei).
 * Einteilung und Jahre: Yom und Gause, Journal of Democracy, 2012; Iran 1979.
 */
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const staaten = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_admin_0_countries.geojson');
const waehlen = (namen) => namen.map((n) => {
  const f = staaten.find((s) => s.properties.ADMIN === n);
  if (!f) throw new Error(`Staat fehlt: ${n}`);
  return f;
});
const throne = waehlen(['Morocco', 'Jordan', 'Saudi Arabia', 'Kuwait', 'Bahrain', 'Qatar', 'United Arab Emirates', 'Oman']);
const gefallen = waehlen(['Egypt', 'Tunisia', 'Libya', 'Iraq', 'Yemen', 'Iran']);

const sicht = { mitte: [24.5, 27], parallelen: [18, 36], mass: 548, ursprung: [360, 225], ausschnitt: [-32, 2, 80, 52], hoehe: 480 };
const datei = 'herrschaft-der-koenige-karte.svg';
const pfad = (name) => new URL(`../public/bilder/${name}`, import.meta.url);
const zeichnen = (name, gebiet, rest = {}) => karte({
  datei: name, skript: 'karte-herrschaft-der-koenige.mjs',
  titel: 'Arabische Throne und gestürzte Monarchien',
  quellen: 'Staatsgrenzen: Natural Earth (gemeinfrei). Einteilung: Yom und Gause 2012.',
  ...sicht, gebiet, ...rest,
});

await zeichnen('herrschaft-der-koenige-hilf.svg', gefallen);
const sturz = readFileSync(pfad('herrschaft-der-koenige-hilf.svg'), 'utf8').match(/class="reich"[^>]* d="([^"]*)"/)[1];
rmSync(pfad('herrschaft-der-koenige-hilf.svg'));

await zeichnen(datei, throne, {
  gebiete: [
    ['Marokko', -8.5, 31.8], ['Saudi-Arabien', 44.5, 23.8],
  ],
});

const text = (k, t, x, y, a = 'middle') => `<text class="${k}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
let svg = readFileSync(pfad(datei), 'utf8');
// Projektion wie in kartenwerkzeug.mjs, für Beschriftungen mit Hilfslinie
const rad = Math.PI / 180, [p1, p2] = sicht.parallelen.map((p) => p * rad);
const n = (Math.sin(p1) + Math.sin(p2)) / 2, c = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
const rho = (b) => Math.sqrt(c - 2 * n * Math.sin(b * rad)) / n;
const punkt = (l, b) => {
  const w = n * (l - sicht.mitte[0]) * rad;
  return [sicht.ursprung[0] + sicht.mass * rho(b) * Math.sin(w), sicht.ursprung[1] - sicht.mass * (rho(sicht.mitte[1]) - rho(b) * Math.cos(w))].map((v) => Math.round(v));
};
const fahne = (name, l, b, x, y, a = 'middle') => {
  const [px, py] = punkt(l, b);
  return `<path class="zeiger" d="M${px} ${py}L${x} ${y - 6}"/><circle class="punkt" cx="${px}" cy="${py}" r="3.2"/>${text('gebiet', name, x, y, a)}`;
};
const jahr = (klasse, name, zahl, l, b, dx = 0, dy = 0) => {
  const [x, y] = punkt(l, b);
  return text(klasse, name, x + dx, y + dy) + text('stadt', zahl, x + dx, y + dy + 21);
};
const zusatz = [
  `<path class="sturz" d="${sturz}"/>`,
].join('');
const beschriftung = [
  jahr('fall', 'Libyen', '1969', 17.5, 28),
  jahr('fall', 'Ägypten', '1952', 29.5, 27.5),
  jahr('fall', 'Irak', '1958', 43, 33.4),
  jahr('fall', 'Iran', '1979', 54.5, 32.8),
  jahr('fall', 'Jemen', '1962/1967', 47, 16.2, -6, 26),
  fahne('Tunesien 1957', 9.5, 34.5, 265, 58),
  fahne('Jordanien', 36.6, 30.8, 385, 82),
  fahne('Oman', 56, 21, 660, 322),
  fahne('Kuwait', 47.7, 29.3, 505, 62),
  fahne('Bahrain', 50.55, 26.05, 668, 182, 'middle'),
  fahne('Katar', 51.2, 25.3, 674, 219, 'middle'),
  fahne('Emirate', 54.3, 23.9, 598, 300, 'middle'),
  `<rect class="kasten" x="12" y="398" width="340" height="70" rx="6"/>`,
  `<rect class="farbe-a" x="24" y="409" width="22" height="18"/>${text('stadt', 'Monarchie (2026)', 56, 425, 'start')}`,
  `<rect class="farbe-b" x="24" y="439" width="22" height="18"/>${text('stadt', 'gestürzt (Jahr des Endes)', 56, 455, 'start')}`,
].join('\n');
svg = svg.replace('</style>', `.reich{stroke:#8a4436;stroke-width:1}.sturz{fill:#aebfc9;stroke:#5d7482;stroke-width:1}.fall{font-size:19px;font-weight:700}
.zeiger{stroke:#1a2024;stroke-width:1;fill:none}.kasten{fill:#fff;stroke:#8d9ba3}.farbe-a{fill:#dfa595}.farbe-b{fill:#aebfc9}
@media (prefers-color-scheme:dark){.reich{stroke:#c9806f}.sturz{fill:#46606e;stroke:#8fabbb}.zeiger{stroke:#f2f4f5}.kasten{fill:#13171a;stroke:#66757d}.farbe-a{fill:#6f3227}.farbe-b{fill:#46606e}}
</style>`)
  .replace('<use href="#k" class="kueste"/>', `${zusatz}<use href="#k" class="kueste"/>`)
  .replace('</svg>', `${beschriftung}\n</svg>`);
writeFileSync(pfad(datei), svg);
