#!/usr/bin/env node
/**
 * Karten der Reihe Naher Osten: node scripts/karte-nahost.mjs [name] (in site/)
 * Ortskarten ohne Grenzen. Küsten: Natural Earth (gemeinfrei).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { karte, laden } from './kartenwerkzeug.mjs';

const FLUESSE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_rivers_lake_centerlines.geojson';

const KARTEN = {
  staedte: {
    datei: 'mesopotamien-staedte-karte.svg', titel: 'Frühe Städte zwischen Euphrat und Tigris',
    mitte: [43.5, 33.3], parallelen: [28, 38], mass: 2500, ursprung: [360, 265], ausschnitt: [25, 18, 62, 46],
    staedte: [
      ['Uruk', 45.64, 31.32, 'end', -9, 14, 'haupt'], ['Ur', 46.1, 30.96, 'start', 9, 12], ['Eridu', 45.99, 30.82, 'end', -6, 24],
      ['Lagasch', 46.41, 31.41, 'start', 9, 0], ['Umma', 45.89, 31.62, 'start', 4, -10], ['Nippur', 45.23, 32.13, 'end', -9, 2],
      ['Kisch', 44.6, 32.54, 'start', 9, -2], ['Susa', 48.25, 32.19, 'start', 9, 6], ['Tell Brak', 41.06, 36.67, 'end', -9, 6],
      ['Tell Leilan', 41.51, 36.96, 'start', 9, -6], ['Mari', 40.89, 34.55, 'end', -9, 6],
    ],
    gebiete: [['Sumer', 44.1, 30.6], ['Akkad', 43.5, 33.0], ['Elam', 49.6, 31.6]],
    meere: [['Persischer Golf', 49.6, 28.9], ['Euphrat', 39.0, 35.4], ['Tigris', 44.4, 35.0]],
  },
};

// Flüsse werden als Linien gezeichnet und blau statt rot gefärbt.
const fluesse = await laden(FLUESSE);
const namen = process.argv.slice(2);
for (const name of namen.length ? namen : Object.keys(KARTEN)) {
  const k = KARTEN[name];
  await karte({ skript: 'karte-nahost.mjs', quellen: 'Nur Orte und Flüsse, keine Grenzen.', gebiet: [], wege: fluesse, ...k });
  const pfad = new URL(`../public/bilder/${k.datei}`, import.meta.url);
  writeFileSync(pfad, readFileSync(pfad, 'utf8').replace('stroke:#9a3324;stroke-width:.9', 'stroke:#5d87a0;stroke-width:1.6').replace('.weg{stroke:#f0957f}', '.weg{stroke:#7fa9c2}'));
}
