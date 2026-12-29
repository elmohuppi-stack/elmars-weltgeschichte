#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/indus-karte.svg: node scripts/karte-indus.mjs (in site/)
 *
 * Küsten und Flüsse (heutiger Verlauf): Natural Earth, gemeinfrei. Lage der Fundorte: Wikipedia.
 * Ohne Grenzen: Für das Verbreitungsgebiet der Induskultur liegen keine freien Geodaten vor.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const fluesse = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_rivers_lake_centerlines.geojson');

await karte({
  datei: 'indus-karte.svg',
  skript: 'karte-indus.mjs',
  titel: 'Fundorte der Induskultur und der Weg nach Osten',
  quellen: 'Flüsse: Natural Earth (heutiger Verlauf).',
  mitte: [74, 27.5], parallelen: [22, 33], mass: 1600, ursprung: [360, 275], hoehe: 560,
  ausschnitt: [45, 5, 110, 48],
  gebiet: [],
  wege: fluesse.filter((f) => ['Indus', 'Ganges', 'Yamuna'].includes(f.properties.name_en ?? f.properties.name)),
  staedte: [
    ['Harappa', 72.86, 30.63, 'end', -8, -4, 'haupt'],
    ['Mohenjo-Daro', 68.14, 27.33, 'end', -10, 8, 'haupt'],
    ['Mehrgarh', 67.62, 29.38, 'end', -8, -4],
    ['Rakhigarhi', 76.11, 29.29, 'end', -8, -5],
    ['Dholavira', 70.21, 23.89, 'start', 9, -3],
    ['Lothal', 72.25, 22.52, 'start', 9, 8],
    ['Delhi (heute)', 77.23, 28.61, 'start', 9, 8],
  ],
  gebiete: [['Belutschistan', 65, 28], ['Punjab', 73.6, 31.9], ['Sindh', 69.8, 25.7], ['Gujarat', 71.4, 21.7], ['Himalaya', 82, 31.3], ['Gangesebene', 81.5, 27.4]],
  meere: [['Arabisches Meer', 66, 21], ['Indus', 70.9, 29.9], ['Ganges', 83.3, 26.3], ['Yamuna', 78.6, 25.9]],
});

// Die Wege sind hier Flüsse: blau statt rot.
const datei = new URL('../public/bilder/indus-karte.svg', import.meta.url);
writeFileSync(datei, readFileSync(datei, 'utf8').replace('stroke:#9a3324;stroke-width:.9', 'stroke:#3f7896;stroke-width:1.8').replace('.weg{stroke:#f0957f}', '.weg{stroke:#7fb4cc}'));
