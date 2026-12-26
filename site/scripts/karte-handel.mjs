#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/handel-wege-karte.svg: node scripts/karte-handel.mjs (in site/)
 *
 * Ohne Grenzen. Küsten: Natural Earth (gemeinfrei). Die Linien verbinden die im Artikel
 * genannten Häfen und Städte; ihr Verlauf ist schematisch, kein nachgemessener Reiseweg.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte } from './kartenwerkzeug.mjs';

const weg = (...punkte) => ({ geometry: { type: 'LineString', coordinates: punkte } });

await karte({
  datei: 'handel-wege-karte.svg', skript: 'karte-handel.mjs',
  titel: 'Wichtige Fernhandelswege zwischen Mittelmeer, Afrika und Asien, etwa 800 bis 1500',
  quellen: 'Wege schematisch.', breite: 720, hoehe: 540,
  mitte: [58, 18], parallelen: [0, 40], mass: 340, ursprung: [360, 265],
  ausschnitt: [-40, -40, 160, 75], gebiet: [],
  wege: [
    // Seewege im Indischen Ozean
    weg([39.5, -9], [41, -2], [48, 5], [52, 12.5], [45, 12.8], [43.3, 12.6], [39, 18], [35, 26], [32.6, 30]),
    weg([45, 12.8], [58, 15], [68, 15], [75.8, 11.25]),
    weg([39.5, -9], [55, 2], [75.8, 11.25]),
    weg([75.8, 11.25], [70, 18], [62, 23], [56.5, 27], [51, 27.5], [48, 30]),
    weg([75.8, 11.25], [78, 6], [81, 5.5], [95, 6], [102.25, 2.2], [105, 1.5], [110, 10], [113.3, 23.1]),
    // Mittelmeer
    weg([12.3, 45.4], [14, 43.5], [18.8, 40], [23, 35], [29.9, 31.2]),
    // Innerasien
    weg([29, 41], [36.2, 36.2], [44.4, 33.3], [52, 35.7], [62.2, 37.6], [67, 39.65], [76, 39.5], [89, 43], [94.7, 40.1], [103, 36], [108.9, 34.3]),
    // Sahara
    weg([-4.3, 31.3], [-5, 23.6], [-3, 16.8]),
  ],
  staedte: [
    ['Venedig', 12.3, 45.4, 'end', -8, -4],
    ['Konstantinopel', 28.98, 41, 'middle', 0, -10],
    ['Alexandria', 29.9, 31.2, 'end', -8, 14],
    ['Bagdad', 44.4, 33.3, 'start', 8, -5],
    ['Samarkand', 66.97, 39.65, 'middle', 0, -10],
    ['Dunhuang', 94.66, 40.14, 'middle', 0, -10],
    ['Hormus', 56.5, 27.1, 'start', 8, -6],
    ['Aden', 45, 12.8, 'end', -6, 20],
    ['Kilwa', 39.5, -9, 'start', 9, 5],
    ['Calicut', 75.8, 11.25, 'start', 9, -2, 'haupt'],
    ['Malakka', 102.25, 2.2, 'middle', 0, 24],
    ['Guangzhou', 113.3, 23.1, 'end', -8, -8],
    ['Chang’an', 108.9, 34.3, 'middle', 0, -10],
    ['Sidschilmasa', -4.3, 31.3, 'middle', 4, -10],
    ['Timbuktu', -3, 16.8, 'middle', 0, 24],
  ],
  meere: [['Indischer Ozean', 72, -10], ['Mittelmeer', 17, 34]],
  gebiete: [['Sahara', 10, 23]],
});

// Die Wege sind hier die Hauptsache: kräftiger als im Kartenwerkzeug vorgesehen.
const pfad = new URL('../public/bilder/handel-wege-karte.svg', import.meta.url);
writeFileSync(pfad, readFileSync(pfad, 'utf8').replace('stroke-width:.9;', 'stroke-width:2.4;'));
