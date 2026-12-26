#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/exil-und-zweiter-tempel-karte.svg: node scripts/karte-exil.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte, Landschaften und Gewässer (Natural Earth, gemeinfrei).
 * Ortslagen nach den bekannten Grabungsstätten, auf wenige Kilometer genau.
 */
import { karte } from './kartenwerkzeug.mjs';

const datei = 'exil-und-zweiter-tempel-karte.svg';
const sicht = { mitte: [39, 31], parallelen: [26, 36], mass: 1900, ursprung: [360, 250] };

await karte({
  datei, skript: 'karte-exil.mjs', titel: 'Wo Judäer und Juden lebten: von Ägypten bis Persien',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 500, ...sicht,
  ausschnitt: [15, 10, 65, 52], gebiet: [],
  staedte: [
    ['Jerusalem', 35.22, 31.78, 'start', 10, 4, 'haupt'],
    ['Alexandria', 29.92, 31.2, 'start', 6, -10],
    ['Elephantine', 32.89, 24.09, 'start', 9, 6],
    ['Antiochia', 36.16, 36.2, 'start', 9, 6],
    ['Babylon', 44.42, 32.54, 'end', -9, -6],
    ['Nippur', 45.23, 32.13, 'start', 9, 14],
    ['Susa', 48.25, 32.19, 'start', 9, 6],
  ],
  gebiete: [['Ägypten', 29.5, 27], ['Judäa', 33.6, 30.6], ['Babylonien', 45.5, 34], ['Persien', 50.5, 30]],
  meere: [['Mittelmeer', 29.5, 34], ['Persischer Golf', 49, 27.5]],
});

