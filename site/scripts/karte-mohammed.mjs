#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/mohammed-karte.svg: node scripts/karte-mohammed.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte (Natural Earth, gemeinfrei). Ortslagen auf wenige Kilometer genau.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'mohammed-karte.svg', skript: 'karte-mohammed.mjs', titel: 'Schauplätze im Leben Mohammeds',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 760,
  mitte: [39.8, 23], parallelen: [18, 28], mass: 3000, ursprung: [360, 420],
  ausschnitt: [10, 0, 70, 50], gebiet: [],
  staedte: [
    ['Mekka', 39.83, 21.42, 'start', 10, 6, 'haupt'],
    ['Medina', 39.61, 24.47, 'start', 10, 6, 'haupt'],
    ['Taif', 40.42, 21.27, 'start', 9, 16],
    ['Hudaibiya', 39.62, 21.45, 'end', -9, -4],
    ['Badr', 38.79, 23.78, 'end', -9, 6],
    ['Chaibar', 39.29, 25.69, 'start', 9, 0],
    ['Muta', 35.7, 31.09, 'start', 9, 6],
    ['Aksum', 38.72, 14.13, 'start', 9, 6],
    ['Jerusalem', 35.22, 31.78, 'end', -9, 0],
  ],
  gebiete: [['Hidschas', 41.6, 23.5], ['Äthiopien', 37, 12.5], ['Jemen', 45, 16]],
  meere: [['Rotes Meer', 37.2, 20.5], ['Mittelmeer', 32, 33]],
});
