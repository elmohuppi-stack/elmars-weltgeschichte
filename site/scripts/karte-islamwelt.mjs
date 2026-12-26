#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/juden-in-der-islamischen-welt-karte.svg: node scripts/karte-islamwelt.mjs (in site/)
 *
 * Ohne Grenzen, nur Orte, Landschaften und Gewässer (Natural Earth, gemeinfrei).
 * Ortslagen nach den bekannten Grabungsstätten, auf wenige Kilometer genau.
 */
import { karte } from './kartenwerkzeug.mjs';

const datei = 'juden-in-der-islamischen-welt-karte.svg';
const sicht = { mitte: [30, 28], parallelen: [20, 40], mass: 470, ursprung: [315, 240] };

await karte({
  datei, skript: 'karte-islamwelt.mjs', titel: 'Ein Netz von Gemeinden: von Spanien bis Indien',
  quellen: 'Ohne Grenzen.', breite: 720, hoehe: 500, ...sicht,
  ausschnitt: [-20, 0, 90, 55], gebiet: [],
  staedte: [
    ['Córdoba', -4.78, 37.89, 'start', 8, -6],
    ['Fes', -5.0, 34.03, 'start', 8, 12],
    ['Kairouan', 10.1, 35.68, 'start', 8, -6],
    ['Kairo', 31.24, 30.04, 'end', -8, 10, 'haupt'],
    ['Safed', 35.5, 32.96, 'start', 8, -2],
    ['Istanbul', 28.98, 41.01, 'start', 8, -6],
    ['Saloniki', 22.94, 40.64, 'end', -8, -4],
    ['Bagdad', 44.36, 33.31, 'start', 8, 4, 'haupt'],
    ['Sanaa', 44.2, 15.35, 'start', 8, 4],
    ['Aden', 45.03, 12.78, 'start', 8, 12],
    ['Mangalore', 74.86, 12.91, 'end', -8, -4],
  ],
  gebiete: [['al-Andalus', -4, 40.2], ['Jemen', 49, 17], ['Indien', 74, 20]],
  meere: [['Mittelmeer', 17, 35], ['Indischer Ozean', 60, 8]],
});

