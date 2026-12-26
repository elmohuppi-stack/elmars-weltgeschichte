#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/kalifen-und-eroberer-karte.svg: node scripts/karte-kalifat.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte mit dem Jahr der Einnahme (Natural Earth, gemeinfrei).
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'kalifen-und-eroberer-karte.svg', skript: 'karte-kalifat.mjs', titel: 'Stationen der Eroberungen, 632 bis 751',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 440,
  mitte: [32, 31], parallelen: [22, 42], mass: 500, ursprung: [360, 220],
  ausschnitt: [-25, -5, 95, 62], gebiet: [],
  staedte: [
    ['Medina', 39.61, 24.47, 'start', 9, 8, 'haupt'],
    ['Damaskus 635', 36.29, 33.51, 'end', -8, -4],
    ['Fustat 641', 31.23, 30.0, 'end', -9, 16],
    ['Ktesiphon 637', 44.58, 33.09, 'start', 9, 14],
    ['Karthago 698', 10.32, 36.85, 'middle', 6, -12],
    ['Toledo 711', -4.02, 39.86, 'start', -4, -12],
    ['Samarkand 712', 66.97, 39.65, 'end', 0, -12],
    ['Multan 713', 71.47, 30.2, 'end', -8, 16],
    ['Konstantinopel', 28.98, 41.01, 'middle', 0, -12],
  ],
  gebiete: [], meere: [['Mittelmeer', 18, 36], ['Arabisches Meer', 63, 19]],
});
