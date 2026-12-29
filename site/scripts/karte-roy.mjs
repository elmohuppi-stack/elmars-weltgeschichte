#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/roy-stationen.svg: node scripts/karte-roy.mjs (in site/)
 * Nur Orte, ohne Grenzen und ohne Reisewege.
 */
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'roy-stationen.svg', skript: 'karte-roy.mjs', titel: 'Stationen im Leben von M. N. Roy',
  ausschnitt: [-135, -25, 155, 72], spalten: 2,
  orte: [
    [88.36, 22.57, 'Kalkutta, bis 1915'],
    [106.82, -6.18, 'Batavia, 1915'],
    [139.7, 35.68, 'Japan, 1915'],
    [-122.16, 37.43, 'Stanford, 1916'],
    [-74.0, 40.71, 'New York, 1916–17'],
    [-99.13, 19.43, 'Mexiko-Stadt, 1917–19'],
    [13.4, 52.52, 'Berlin, 1920er-Jahre'],
    [37.62, 55.75, 'Moskau, 1920–28'],
    [69.24, 41.3, 'Taschkent, 1920–21'],
    [114.3, 30.6, 'Wuhan, 1927'],
    [72.85, 19.07, 'Bombay, 1930–31'],
    [78.03, 30.32, 'Dehradun, 1937–54'],
  ],
});
