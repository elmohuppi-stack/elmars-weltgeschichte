#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/rabbinen-und-talmud-karte.svg: node scripts/karte-rabbinen.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte, Landschaften und Gewässer (Natural Earth, gemeinfrei).
 * Ortslagen nach den bekannten Grabungsstätten, auf wenige Kilometer genau.
 */
import { karte } from './kartenwerkzeug.mjs';

const datei = 'rabbinen-und-talmud-karte.svg';
const sicht = { mitte: [39, 31], parallelen: [26, 36], mass: 1900, ursprung: [360, 250] };

await karte({
  datei, skript: 'karte-rabbinen.mjs', titel: 'Die Lehrhäuser: Galiläa und Babylonien',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 500, ...sicht,
  ausschnitt: [15, 10, 65, 52], gebiet: [],
  staedte: [
    ['Jerusalem', 35.22, 31.78, 'start', 10, 8, 'haupt'],
    ['Tiberias', 35.53, 32.79, 'start', 9, 4],
    ['Jawne', 34.74, 31.87, 'end', -9, -20],
    ['Alexandria', 29.92, 31.2, 'end', -6, 16],
    ['Dura Europos', 40.73, 34.75, 'start', 9, -4],
    ['Sura', 44.5, 31.9, 'end', -9, 12],
    ['Pumbedita', 43.7, 33.35, 'end', -9, -6],
    ['Nehardea', 43.95, 33.55, 'start', 9, -6],
  ],
  gebiete: [['Ägypten', 29.5, 27], ['Judäa', 33.6, 30.6], ['Babylonien', 46.5, 31], ['Persien', 50.5, 30]],
  meere: [['Mittelmeer', 29.5, 34], ['Persischer Golf', 49, 27.5]],
});

