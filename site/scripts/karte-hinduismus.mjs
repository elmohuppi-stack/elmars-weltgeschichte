#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/hinduismus-karte.svg: node scripts/karte-hinduismus.mjs (in site/)
 *
 * Küsten: Natural Earth, gemeinfrei. Lage der Orte: Wikipedia.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'hinduismus-karte.svg',
  skript: 'karte-hinduismus.mjs',
  titel: 'Heilige Orte in Indien und jenseits des Meeres',
  quellen: '',
  mitte: [95.5, 9.5], parallelen: [0, 25], mass: 850, ursprung: [360, 320], hoehe: 640,
  ausschnitt: [45, -30, 150, 50],
  gebiet: [],
  staedte: [
    ['Benares', 83.01, 25.32, 'start', 6, -8, 'haupt'],
    ['Nalanda', 85.44, 25.14, 'start', 9, 13],
    ['Khajuraho', 79.92, 24.85, 'middle', -6, -11],
    ['Besnagar', 77.82, 23.53, 'end', -8, -2],
    ['Ellora', 75.18, 20.03, 'end', -8, 6],
    ['Puri', 85.82, 19.81, 'start', 8, 8],
    ['Thanjavur', 79.14, 10.79, 'start', 8, -2],
    ['Angkor Wat', 103.87, 13.41, 'start', 7, -6, 'haupt'],
    ['Prambanan', 110.49, -7.75, 'middle', 8, 26],
    ['Borobudur', 110.20, -7.61, 'end', -6, -8],
    ['Bali', 115.09, -8.34, 'start', -4, -14],
  ],
  gebiete: [['Indien', 77.8, 17.3], ['Kambodscha', 105, 11], ['Java', 108, -5.2], ['Thailand', 101, 16.8], ['Sri Lanka', 83.3, 6.6]],
  meere: [['Indischer Ozean', 88, -3], ['Golf von Bengalen', 88.5, 14]],
});
