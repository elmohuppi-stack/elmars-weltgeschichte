#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/arabien-vor-dem-islam-karte.svg: node scripts/karte-arabien.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte und Landschaften (Natural Earth, gemeinfrei). Ortslagen auf wenige Kilometer genau.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'arabien-vor-dem-islam-karte.svg', skript: 'karte-arabien.mjs', titel: 'Arabien und seine Nachbarn um 600',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 720,
  mitte: [44, 25], parallelen: [18, 32], mass: 1150, ursprung: [360, 360],
  ausschnitt: [0, -10, 90, 60], gebiet: [],
  staedte: [
    ['Konstantinopel', 28.98, 41.01, 'start', 9, 6],
    ['Jerusalem', 35.22, 31.78, 'end', -9, 6],
    ['Ktesiphon', 44.58, 33.09, 'start', 9, -3],
    ['al-Hira', 44.45, 31.95, 'start', 9, 14],
    ['Petra', 35.44, 30.33, 'end', -9, 14],
    ['Taima', 38.55, 27.63, 'start', 9, 0],
    ['Yathrib (Medina)', 39.61, 24.47, 'start', 9, 6],
    ['Mekka', 39.83, 21.42, 'start', 9, 6, 'haupt'],
    ['Nadschran', 44.13, 17.49, 'start', 9, 0],
    ['Sanaa', 44.21, 15.35, 'end', -9, 0],
    ['Marib', 45.33, 15.46, 'start', 9, 14],
    ['Aksum', 38.72, 14.13, 'end', -9, 6],
  ],
  gebiete: [['Byzantinisches Reich', 33, 38.5], ['Perserreich', 53, 33.5], ['Hidschas', 37, 23], ['Leeres Viertel', 51, 20], ['Himyar', 48.5, 16.6], ['Äthiopien', 37, 11.5]],
  meere: [['Rotes Meer', 37.3, 19], ['Persischer Golf', 52, 27.3], ['Arabisches Meer', 57, 14], ['Mittelmeer', 29, 34]],
});
