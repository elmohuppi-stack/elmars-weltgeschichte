#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/moguln-karte.svg: node scripts/karte-moguln.mjs (in site/)
 *
 * Küsten und Flüsse (heutiger Verlauf): Natural Earth, gemeinfrei. Lage der Orte: Wikipedia.
 * Ohne Grenzen: Sultanat und Mogulreich änderten ihre Ausdehnung ständig, freie Geodaten fehlen.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const fluesse = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_rivers_lake_centerlines.geojson');

await karte({
  datei: 'moguln-karte.svg',
  skript: 'karte-moguln.mjs',
  titel: 'Orte aus fünfhundert Jahren Sultanen und Moguln',
  quellen: 'Flüsse: Natural Earth (heutiger Verlauf).',
  mitte: [78.5, 23], parallelen: [15, 32], mass: 1320, ursprung: [360, 350], hoehe: 700,
  ausschnitt: [45, -5, 115, 48],
  gebiet: [],
  wege: fluesse.filter((f) => ['Ganges', 'Indus'].includes(f.properties.name_en ?? f.properties.name)),
  staedte: [
    ['Ghazni', 68.42, 33.55, 'start', 8, -2],
    ['Lahore', 74.34, 31.55, 'end', -8, -2],
    ['Panipat', 76.97, 29.39, 'start', 8, -5],
    ['Delhi', 77.23, 28.61, 'end', -10, 5, 'haupt'],
    ['Agra', 78.02, 27.18, 'start', 9, 4, 'haupt'],
    ['Fatehpur Sikri', 77.66, 27.09, 'end', -8, 18],
    ['Benares', 83.01, 25.32, 'middle', 0, 26],
    ['Plassey', 88.28, 23.78, 'end', -8, 8],
    ['Somnath', 70.40, 20.89, 'middle', 6, 26],
    ['Raigad (Shivaji)', 73.44, 18.23, 'start', 9, 6],
    ['Vijayanagara (Hampi)', 76.46, 15.33, 'start', 9, 6],
    ['Goa', 73.83, 15.50, 'end', -8, 8],
    ['Kozhikode', 75.78, 11.25, 'end', -8, 6],
  ],
  gebiete: [['Sindh', 68.6, 26], ['Punjab', 73, 30.2], ['Bengalen', 89.6, 25], ['Dekkan', 79, 19.3], ['Kerala', 78, 9.6]],
  meere: [['Arabisches Meer', 66.5, 16], ['Golf von Bengalen', 87.5, 16]],
});

// Die Wege sind hier Flüsse: blau statt rot.
const datei = new URL('../public/bilder/moguln-karte.svg', import.meta.url);
writeFileSync(datei, readFileSync(datei, 'utf8').replace('stroke:#9a3324;stroke-width:.9', 'stroke:#3f7896;stroke-width:1.8').replace('.weg{stroke:#f0957f}', '.weg{stroke:#7fb4cc}'));
