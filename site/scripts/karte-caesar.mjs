#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/caesar-gallien.svg und caesar-buergerkrieg.svg:
 * node scripts/karte-caesar.mjs (in site/)
 *
 * Römisches Gebiet um 60 v. Chr.: Ancient World Mapping Center, Open Database License (ODbL 1.0).
 * Flüsse und Küsten: Natural Earth (gemeinfrei). Die Ortslagen sind von Hand eingetragen.
 * Der Nachweis muss unter den Karten stehen bleiben.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { AWMC, karte, laden } from './kartenwerkzeug.mjs';

const [gebiet, fluesse] = await Promise.all([
  laden(`${AWMC}/political_shading/roman_empire_bce_60/roman_empire_bce_60.geojson`),
  laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_10m_rivers_lake_centerlines.geojson'),
]);
const quellen = 'Römisches Gebiet: Ancient World Mapping Center, ODbL 1.0.';
const gemeinsam = { skript: 'karte-caesar.mjs', quellen, gebiet };

await karte({
  ...gemeinsam,
  datei: 'caesar-gallien.svg',
  titel: 'Caesars Krieg in Gallien, 58 bis 51 v. Chr.',
  mitte: [3, 47.6], parallelen: [44, 51], mass: 2900, ursprung: [345, 320], hoehe: 640,
  ausschnitt: [-16, 36, 24, 60],
  wege: fluesse.filter((f) => ['Rhine', 'Rhein', 'Rhin', 'Rijn', 'Waal', 'Meuse', 'Maas', 'Saône', 'Loire', 'Rhône'].includes(f.properties.name)),
  staedte: [
    ['Genf', 6.14, 46.2, 'start', 9, 14],
    ['Bibracte 58', 4.04, 46.92, 'start', 9, 14],
    ['Alesia 52', 4.5, 47.54, 'start', 9, -3],
    ['Cenabum', 1.9, 47.9, 'end', -9, -2],
    ['Avaricum 52', 2.4, 47.08, 'end', -9, 3],
    ['Gergovia 52', 3.12, 45.71, 'end', -9, -3],
    ['Uxellodunum 51', 1.62, 44.99, 'end', -9, 14],
  ],
  gebiete: [
    ['Britannien', -1.4, 51.7], ['Veneter', -2.9, 48.05], ['Belger', 3.0, 49.75], ['Nervier', 4.3, 50.65],
    ['Eburonen', 6.0, 51.05], ['Germanen', 9.0, 50.3], ['Ariovist 58', 7.9, 48.35], ['Helvetier', 8.1, 47.05],
    ['Häduer', 4.9, 46.3], ['Arverner', 2.7, 45.3], ['römisch um 60 v. Chr.', 3.6, 43.85],
  ],
  meere: [['Atlantik', -4.3, 45.6], ['Mittelmeer', 5.6, 42.5]],
});

await karte({
  ...gemeinsam,
  datei: 'caesar-buergerkrieg.svg',
  titel: 'Caesars Bürgerkrieg, 49 bis 45 v. Chr.',
  mitte: [15.5, 39], parallelen: [32, 46], mass: 875, ursprung: [360, 215], hoehe: 450,
  ausschnitt: [-30, 12, 66, 66],
  staedte: [
    ['Rom', 12.49, 41.89, 'end', -10, 8, 'haupt'],
    ['Rubikon 49', 12.4, 44.12, 'start', 9, -3],
    ['Corfinium 49', 13.84, 42.12, 'start', 8, 5],
    ['Massilia 49', 5.37, 43.3, 'end', -8, -5],
    ['Dyrrhachion 48', 19.45, 41.32, 'start', 2, -26],
    ['Pharsalos 48', 22.38, 39.3, 'start', 8, 14],
    ['Alexandria 48/47', 29.9, 31.2, 'end', -8, 19],
    ['Zela 47', 35.89, 40.3, 'middle', 0, -11],
    ['Utica', 10.06, 37.06, 'end', -8, -3],
    ['Thapsus 46', 11.04, 35.62, 'start', 8, 12],
    ['Munda 45 (?)', -4.9, 37.2, 'middle', 8, 26],
  ],
  gebiete: [['Gallien', 2.3, 46.8], ['Spanien', -3.8, 40.4], ['Afrika', 8, 33.4], ['Ägypten', 29.5, 28.2]],
  meere: [['Mittelmeer', 21.5, 34.2], ['Schwarzes Meer', 34.5, 43.4]],
});

// Die Linien auf der Gallienkarte sind Flüsse, keine Straßen: blau statt rot.
const datei = new URL('../public/bilder/caesar-gallien.svg', import.meta.url);
writeFileSync(datei, readFileSync(datei, 'utf8')
  .replace('.weg{fill:none;stroke:#9a3324;stroke-width:.9', '.weg{fill:none;stroke:#5b87a0;stroke-width:1.6')
  .replace('.weg{stroke:#f0957f}', '.weg{stroke:#7fb0cc}'));
