#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/lincoln-union-1861.svg: node scripts/karte-lincoln.mjs (in site/)
 *
 * Küsten und Staaten: Natural Earth (gemeinfrei). Die Umrisse sind die heutigen; eingezeichnet
 * sind nur die 34 Staaten von 1861 (und West Virginia, damals Teil Virginias), Territorien bleiben leer.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const GRUPPEN = {
  frei: 'ME NH VT MA RI CT NY NJ PA OH IN IL MI WI IA MN KS CA OR',
  grenze: 'DE MD KY MO',
  erste: 'SC MS FL AL GA LA TX',
  zweite: 'VA WV AR NC TN',
};
const datei = 'lincoln-union-1861.svg';
const pfad = new URL(`../public/bilder/${datei}`, import.meta.url);

const staaten = (await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_admin_1_states_provinces.geojson'))
  .filter((f) => f.properties.iso_a2 === 'US');
const waehle = (kuerzel) => kuerzel.split(' ').map((k) => {
  const f = staaten.find((s) => s.properties.postal === k);
  if (!f) throw new Error(`Staat ${k} fehlt`);
  return f;
});

const blatt = {
  datei,
  skript: 'karte-lincoln.mjs',
  titel: 'Die Vereinigten Staaten 1861: freie Staaten, Sklavenstaaten in der Union und abgefallene Staaten',
  quellen: 'Staaten: Natural Earth.',
  hoehe: 610,
  mitte: [-96, 38], parallelen: [29.5, 45.5], mass: 800, ursprung: [356, 250],
  ausschnitt: [-135, 15, -55, 58],
};

// Das Kartenwerkzeug kennt nur eine hervorgehobene Fläche: je Gruppe einmal zeichnen und den Pfad behalten.
const flaechen = {};
for (const [klasse, kuerzel] of Object.entries(GRUPPEN)) {
  await karte({ ...blatt, gebiet: waehle(kuerzel) });
  flaechen[klasse] = readFileSync(pfad, 'utf8').match(/<path class="reich"[^>]* d="([^"]*)"/)[1];
}

// Staatsgrenzen als Linien.
const wege = waehle(Object.values(GRUPPEN).join(' ')).map((f) => ({
  geometry: { type: 'MultiLineString', coordinates: (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).flat() },
}));

await karte({
  ...blatt,
  gebiet: [],
  wege,
  staedte: [
    ['Washington', -77.04, 38.9, 'start', 10, 6, 'haupt'],
    ['Richmond', -77.44, 37.54, 'start', 10, 15],
    ['Fort Sumter', -79.87, 32.75, 'start', 9, 14],
    ['Springfield', -89.65, 39.8, 'end', -9, -3],
    ['Mankato', -94.0, 44.16, 'end', -9, 3],
  ],
  gebiete: [['Territorien', -109.5, 41.5]],
  meere: [['Atlantik', -71.5, 32.5], ['Pazifik', -122.5, 30], ['Golf von Mexiko', -90, 25.5]],
});

const legende = [
  ['frei', 'Freie Staaten', 24, 520],
  ['grenze', 'Sklavenstaaten in der Union', 340, 520],
  ['erste', 'Austritt bis Februar 1861', 24, 556],
  ['zweite', 'Austritt nach Fort Sumter', 340, 556],
  ['leer', 'Territorien und Ausland', 24, 592],
].map(([klasse, name, x, y]) => `<rect class="${klasse} feld" x="${x}" y="${y - 17}" width="30" height="20"/><text class="stadt" x="${x + 42}" y="${y}">${name}</text>`).join('\n');

const stil = `.frei{fill:#b9cfa8}.grenze{fill:#f0cf6b}.erste{fill:#c46a55}.zweite{fill:#e6ab9a}.leer{fill:#f7f4ec}.feld{stroke:#6b767c;stroke-width:1}
.weg{stroke:#5d686e}.kasten{fill:#fff}
@media (prefers-color-scheme:dark){.frei{fill:#41603a}.grenze{fill:#80661c}.erste{fill:#8c3a2b}.zweite{fill:#5e3a34}.leer{fill:#2b3134}.weg{stroke:#aab4b9}.kasten{fill:#13171a}}
</style>`;
const gruppen = Object.entries(flaechen).map(([klasse, d]) => `<path class="${klasse}" clip-path="url(#l)" d="${d}"/>`).join('\n');

writeFileSync(pfad, readFileSync(pfad, 'utf8')
  .replace('</style>', stil)
  .replace(/<path class="reich"[^>]*\/>/, gruppen)
  .replace('</svg>', `<rect class="kasten" x="0" y="486" width="720" height="124"/>\n${legende}\n</svg>`));
