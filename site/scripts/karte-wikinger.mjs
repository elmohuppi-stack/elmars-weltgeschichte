#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/wikinger-karte.svg: node scripts/karte-wikinger.mjs (in site/)
 * Küsten: Natural Earth (gemeinfrei). Die Linien zeigen nur die Reihenfolge der Etappen, keine wirklichen Routen.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte } from './kartenwerkzeug.mjs';

const weg = (...coordinates) => ({ geometry: { type: 'LineString', coordinates } });

await karte({
  datei: 'wikinger-karte.svg',
  titel: 'Wege der Nordleute über den Atlantik',
  quellen: 'Etappen nach dem Artikel, schematisch.',
  skript: 'karte-wikinger.mjs',
  hoehe: 500,
  ausschnitt: [-110, 35, 50, 85],
  mitte: [-30, 63], parallelen: [55, 75], mass: 900, ursprung: [365, 265],
  gebiet: [],
  wege: [
    weg([5.3, 60.4], [-1, 61.5], [-6.8, 62]),
    weg([-6.8, 62], [-13, 64], [-21.9, 64.1]),
    weg([-23, 65], [-32, 65], [-38, 63], [-43, 59.5], [-46.5, 60.2]),
    weg([-46.5, 60.6], [-50.5, 62.5], [-52.5, 64], [-51, 64.3]),
    weg([-52.5, 64], [-55.5, 69], [-56.5, 72.8]),
    weg([-55.5, 67], [-62, 66.8], [-63, 62], [-60, 56.5], [-54.5, 52.4], [-55.5, 51.6]),
  ],
  staedte: [
    ['Bergen', 5.3, 60.4, 'end', 4, 26],
    ['Färöer', -6.8, 62, 'middle', 0, 28],
    ['Reykjavík', -21.9, 64.1, 'middle', 6, 30],
    ['Ostsiedlung', -46, 60.8, 'start', 10, 22],
    ['Westsiedlung', -51.2, 64.3, 'start', 12, 2],
    ['Kingittorsuaq', -56.5, 72.8, 'start', 10, 0],
    ['L’Anse aux Meadows', -55.6, 51.6, 'start', 12, 8],
  ],
  gebiete: [
    ['Norwegen', 10, 63.5], ['Island', -18, 65.6], ['Grönland', -40, 71],
    ['Helluland?', -70, 66.5], ['Markland?', -67, 55],
  ],
  meere: [['Atlantik', -28, 55]],
});

const datei = new URL('../public/bilder/wikinger-karte.svg', import.meta.url);
writeFileSync(datei, readFileSync(datei, 'utf8').replace('stroke-width:.9;stroke-linejoin:round', 'stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:8 5'));
