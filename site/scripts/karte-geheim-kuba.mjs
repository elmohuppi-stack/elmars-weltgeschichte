#!/usr/bin/env node
/**
 * Karte zur Landung in der Schweinebucht: node scripts/karte-geheim-kuba.mjs (in site/)
 * Ortskarte ohne Grenzen; die Linie nach Playa Girón ist schematisch. Küsten: Natural Earth (gemeinfrei).
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'geheim-kuba-karte.svg', titel: 'Kuba und die Orte der Landung von 1961', skript: 'karte-geheim-kuba.mjs',
  quellen: 'Ortslagen nach heutigen Koordinaten, Fahrtlinie schematisch.',
  hoehe: 720, mitte: [-80.3, 19.9], parallelen: [16, 24], mass: 3000, ursprung: [360, 360], ausschnitt: [-100, 5, -60, 36],
  gebiet: [],
  wege: [{ geometry: { type: 'LineString', coordinates: [[-83.38, 14.05], [-82.4, 17.5], [-81.4, 20.5], [-81.05, 22.02]] } }],
  staedte: [
    ['Miami', -80.19, 25.77, 'start', 9, 6],
    ['Havanna', -82.37, 23.12, 'end', -8, -6, 'haupt'],
    ['San Antonio de los Baños', -82.5, 22.89, 'end', -9, 16],
    ['Playa Larga', -81.11, 22.27, 'start', 9, -10],
    ['Playa Girón', -81.04, 22.07, 'start', 10, 14, 'haupt'],
    ['Santiago de Cuba', -75.82, 20.02, 'end', -2, -12],
    ['Guantánamo (US-Basis)', -75.15, 19.92, 'middle', -8, 28],
    ['Puerto Cabezas', -83.39, 14.03, 'start', 10, 6],
  ],
  gebiete: [['Kuba', -78.7, 22.9], ['Florida', -81.6, 27.0], ['Nicaragua', -85.1, 13.2]],
  meere: [['Karibisches Meer', -78.3, 16.8], ['Golf von Mexiko', -84.8, 25.2]],
});
