#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/amerika-1776-orte.svg: node scripts/karte-amerika-1776.mjs (in site/)
 *
 * Nur Küsten (Natural Earth, gemeinfrei) und Orte; bewusst ohne historische Grenzen.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'amerika-1776-orte.svg',
  skript: 'karte-amerika-1776.mjs',
  titel: 'Schauplätze an der Ostküste Nordamerikas 1763 bis 1783',
  quellen: 'Nur Orte, keine Grenzen.',
  hoehe: 620,
  mitte: [-74, 39], parallelen: [33, 45], mass: 1650, ursprung: [380, 320],
  ausschnitt: [-100, 20, -45, 55],
  gebiet: [],
  staedte: [
    ['Boston', -71.06, 42.36, 'start', 11, 3, 'haupt'],
    ['New York', -74.0, 40.71, 'start', 11, 8, 'haupt'],
    ['Philadelphia', -75.16, 39.95, 'end', -10, 0, 'haupt'],
    ['Saratoga', -73.63, 43.0, 'end', -9, -1],
    ['Mount Vernon', -77.09, 38.71, 'end', -9, 6],
    ['Yorktown', -76.51, 37.24, 'start', 9, 8],
    ['Charleston', -79.93, 32.78, 'start', 9, 8],
  ],
  gebiete: [
    ['Appalachen', -83.2, 37], ['Virginia', -79.2, 37.2], ['South Carolina', -81, 34.1],
    ['Nova Scotia', -63.3, 45.4], ['Québec', -72.5, 47.3],
  ],
  meere: [['Atlantik', -69, 35.5]],
});
