#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/buddha-karte-ganges.svg und buddha-karte-ashoka.svg: node scripts/karte-buddha.mjs (in site/)
 *
 * Küsten und Flüsse (heutiger Verlauf): Natural Earth, gemeinfrei. Lage der Orte: Wikipedia.
 * Ohne Grenzen: Für das Maurya-Reich liegen keine freien Geodaten vor.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const fluesse = await laden(`${NE}/ne_10m_rivers_lake_centerlines.geojson`);
const mit = (namen) => fluesse.filter((f) => namen.includes(f.properties.name_en ?? f.properties.name));
// Die Wege sind hier Flüsse: blau statt rot.
const blau = (name) => {
  const datei = new URL(`../public/bilder/${name}`, import.meta.url);
  writeFileSync(datei, readFileSync(datei, 'utf8').replace('stroke:#9a3324;stroke-width:.9', 'stroke:#3f7896;stroke-width:1.8').replace('.weg{stroke:#f0957f}', '.weg{stroke:#7fb4cc}'));
};

await karte({
  datei: 'buddha-karte-ganges.svg',
  skript: 'karte-buddha.mjs',
  titel: 'Die Gangesebene zur Zeit des Buddha',
  quellen: 'Flüsse: Natural Earth (heutiger Verlauf).',
  mitte: [83.9, 26], parallelen: [24, 28], mass: 6100, ursprung: [360, 265],
  ausschnitt: [45, -5, 115, 48],
  gebiet: [],
  wege: mit(['Ganges', 'Yamuna', 'Ghaghara', 'Gandak', 'Son']),
  staedte: [
    ['Lumbini (Geburt)', 83.28, 27.47, 'middle', 0, -12, 'haupt'],
    ['Shravasti', 82.05, 27.52, 'middle', 0, 26],
    ['Kushinagar (Tod)', 83.89, 26.74, 'start', 10, -4, 'haupt'],
    ['Vaishali', 85.11, 26.01, 'start', 9, -5],
    ['Pataliputra', 85.13, 25.61, 'start', 9, 14],
    ['Benares', 83.01, 25.32, 'end', -9, -5],
    ['Sarnath (erste Rede)', 83.03, 25.38, 'end', -6, -28, 'haupt'],
    ['Bodh Gaya (Erwachen)', 84.99, 24.70, 'middle', -20, 30, 'haupt'],
    ['Rajagriha', 85.42, 25.03, 'start', 9, 6],
  ],
  gebiete: [['heutiges Nepal', 84.6, 27.9], ['Magadha', 84.3, 25.2]],
  meere: [['Ganges', 86.3, 25.15], ['Yamuna', 81.0, 25.1]],
});
blau('buddha-karte-ganges.svg');
// In diesem Ausschnitt liegt keine Küste; das Werkzeug zeichnet dann kein Land.
const ganges = new URL('../public/bilder/buddha-karte-ganges.svg', import.meta.url);
writeFileSync(ganges, readFileSync(ganges, 'utf8').replace('<rect class="meer"', '<rect class="land"'));

await karte({
  datei: 'buddha-karte-ashoka.svg',
  skript: 'karte-buddha.mjs',
  titel: 'Wo Ashokas Inschriften stehen (Auswahl)',
  quellen: 'Flüsse: Natural Earth (heutiger Verlauf).',
  mitte: [78, 23], parallelen: [15, 32], mass: 1350, ursprung: [360, 350], hoehe: 700,
  ausschnitt: [45, -5, 115, 48],
  gebiet: [],
  wege: mit(['Ganges', 'Indus']),
  staedte: [
    ['Kandahar', 65.72, 31.62, 'start', 6, 24],
    ['Shahbazgarhi', 72.16, 34.24, 'end', -8, 6],
    ['Mansehra', 73.17, 34.33, 'start', 8, -5],
    ['Kalsi', 77.85, 30.52, 'start', 8, 0],
    ['Lumbini', 83.28, 27.47, 'start', 4, -10],
    ['Sarnath', 83.03, 25.38, 'end', -6, -8],
    ['Pataliputra', 85.13, 25.61, 'start', 8, -3, 'haupt'],
    ['Sanchi', 77.74, 23.48, 'middle', 0, -11],
    ['Girnar', 70.51, 21.49, 'middle', 0, 24],
    ['Sopara', 72.80, 19.42, 'end', -8, 8],
    ['Dhauli', 85.84, 20.19, 'start', 8, 0],
    ['Jaugada', 84.83, 19.52, 'start', 8, 16],
    ['Maski', 76.65, 15.96, 'end', -8, 0],
    ['Yerragudi', 77.65, 15.21, 'start', 8, 14],
  ],
  gebiete: [['Kalinga', 83.4, 20.9], ['Magadha', 85.5, 23.9], ['Dekkan', 77.3, 18]],
  meere: [['Arabisches Meer', 66.5, 17], ['Golf von Bengalen', 88.3, 15.5]],
});
blau('buddha-karte-ashoka.svg');
