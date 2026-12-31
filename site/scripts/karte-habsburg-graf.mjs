#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/habsburg-graf-karte.svg: node scripts/karte-habsburg-graf.mjs (in site/)
 *
 * Nur Orte und Flüsse, keine Grenzen. Küsten und Flüsse: Natural Earth (gemeinfrei).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const fluesse = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_rivers_lake_centerlines.geojson');

await karte({
  datei: 'habsburg-graf-karte.svg',
  skript: 'karte-habsburg-graf.mjs',
  titel: 'Schauplätze Rudolfs von Habsburg und seiner Söhne',
  quellen: 'Ortslagen nach heutigen Koordinaten, keine Grenzen.',
  mitte: [11.6, 48.9], parallelen: [46, 52], mass: 4200, ursprung: [360, 265],
  ausschnitt: [-5, 38, 30, 62],
  gebiet: [],
  wege: fluesse,
  staedte: [
    ['Habsburg', 8.18, 47.46, 'start', 9, 18, 'haupt'],
    ['Basel', 7.59, 47.56, 'end', -9, 4],
    ['Speyer', 8.43, 49.32, 'end', -9, 6],
    ['Frankfurt', 8.68, 50.11, 'start', 9, -4],
    ['Aachen', 6.08, 50.78, 'start', -6, -11],
    ['Nürnberg', 11.08, 49.45, 'start', 9, 6],
    ['Prag', 14.42, 50.09, 'start', 9, -4],
    ['Mühldorf', 12.52, 48.25, 'end', -9, 0],
    ['Dürnkrut', 16.85, 48.47, 'end', -6, -10],
    ['Wien', 16.37, 48.21, 'end', -9, 14, 'haupt'],
  ],
  gebiete: [['Elsass', 7.0, 48.3], ['Aargau', 8.6, 47.0], ['Böhmen', 14.3, 49.5], ['Österreich', 14.3, 48.35], ['Steiermark', 15.0, 47.25], ['Kärnten', 14.0, 46.75]],
});

// Die „Wege“ sind hier Flüsse und sollen blau statt rot erscheinen.
const ziel = new URL('../public/bilder/habsburg-graf-karte.svg', import.meta.url);
writeFileSync(ziel, readFileSync(ziel, 'utf8')
  .replace('.weg{fill:none;stroke:#9a3324;stroke-width:.9', '.weg{fill:none;stroke:#7fa3b5;stroke-width:1.6')
  .replace('.weg{stroke:#f0957f}', '.weg{stroke:#4f7686}'));
