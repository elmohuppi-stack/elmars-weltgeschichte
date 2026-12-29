#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/naturforscher-karte.svg: node scripts/karte-naturforscher.mjs (in site/)
 *
 * Die Wallace-Linie ist von Hand in groben Zügen gezogen und nur ein Schema.
 */
import { karte } from './kartenwerkzeug.mjs';

const linie = {
  geometry: {
    type: 'LineString',
    coordinates: [[115.5, -11], [115.75, -8.6], [116.3, -6.5], [117.7, -4], [118.2, -1.5], [119.5, 1], [120.8, 2.8], [123.5, 3.9], [126.8, 5], [129, 7.5]],
  },
};

await karte({
  datei: 'naturforscher-karte.svg',
  skript: 'karte-naturforscher.mjs',
  titel: 'Der Malaiische Archipel mit der Wallace-Linie zwischen Bali und Lombok',
  quellen: 'Verlauf der Wallace-Linie schematisch.',
  hoehe: 380,
  mitte: [118, -2], parallelen: [0, 14], mass: 880, ursprung: [360, 195],
  ausschnitt: [80, -30, 160, 30],
  gebiet: [],
  wege: [linie],
  staedte: [
    ['Singapur', 103.82, 1.35, 'start', 9, -6],
    ['Ternate', 127.38, 0.79, 'start', 9, -5, 'haupt'],
    ['Bali', 115.15, -8.4, 'end', -8, 20],
    ['Lombok', 116.35, -8.6, 'start', 6, 22],
  ],
  gebiete: [
    ['Sumatra', 101.3, -1.2], ['Borneo', 113.8, 0.2], ['Java', 110, -6.2], ['Sulawesi', 121.3, -2.2],
    ['Neuguinea', 136.5, -4], ['Molukken', 129.3, -1.6],
  ],
  meere: [['Wallace-Linie', 124.5, 6.3], ['Javasee', 111, -4.4], ['Bandasee', 126.5, -5.8]],
});
