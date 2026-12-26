#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/rom-reich-117.svg: node scripts/karte-rom.mjs (in site/)
 *
 * Reichsgebiet und Straßen: Ancient World Mapping Center, Open Database License (ODbL 1.0).
 * Der Nachweis muss unter der Karte stehen bleiben.
 */
import { AWMC, karte, laden } from './kartenwerkzeug.mjs';

const [gebiet, strassen] = await Promise.all([
  laden(`${AWMC}/political_shading/roman_empire_ce_117_extent/roman_empire_ce_117_extent.geojson`),
  laden(`${AWMC}/roads/roads.geojson`),
]);

await karte({
  datei: 'rom-reich-117.svg',
  skript: 'karte-rom.mjs',
  titel: 'Das Römische Reich um 117 n. Chr.',
  quellen: 'Reichsgebiet und Straßen: Ancient World Mapping Center, ODbL 1.0.',
  mitte: [18, 40], parallelen: [30, 50], mass: 805, ursprung: [345, 292],
  ausschnitt: [-30, 12, 66, 66],
  gebiet,
  wege: strassen.filter((f) => f.properties.Major_or_M === '1'),
  staedte: [
    ['Rom', 12.49, 41.89, 'start', 10, -6, 'haupt'],
    ['Karthago', 10.32, 36.85, 'end', -8, 16],
    ['Alexandria', 29.9, 31.2, 'end', -8, 17],
    ['Antiochia', 36.16, 36.2, 'start', 8, 6],
    ['Athen', 23.72, 37.98, 'end', -8, 8],
    ['Londinium', -0.09, 51.51, 'end', -7, 6],
    ['Köln', 6.96, 50.94, 'start', 8, -4],
  ],
  gebiete: [
    ['Hispanien', -4.2, 40.2], ['Gallien', 2.4, 46.6], ['Dakien', 23.6, 46], ['Kleinasien', 32.2, 38.9],
    ['Ägypten', 30.6, 27.4], ['Syrien', 40, 33.6], ['Britannien', -2.6, 53.6],
  ],
  meere: [['Mittelmeer', 18.3, 34.6], ['Schwarzes Meer', 35.3, 43.2], ['Atlantik', -11, 45.6]],
});
