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
  perser: {
    datei: 'perser-orte-karte.svg', titel: 'Orte des Perserreichs vom Mittelmeer bis Iran',
    mitte: [44, 33], parallelen: [28, 40], mass: 900, ursprung: [360, 265], ausschnitt: [0, 5, 90, 55],
    staedte: [
      ['Persepolis', 52.89, 29.93, 'start', 9, 14, 'haupt'], ['Pasargadae', 53.17, 30.2, 'start', 9, -6], ['Susa', 48.25, 32.19, 'start', 4, 22],
      ['Ekbatana', 48.52, 34.8, 'start', 9, -6], ['Bisotun', 47.44, 34.39, 'end', -9, -6], ['Babylon', 44.42, 32.54, 'end', 4, -11],
      ['Sardes', 28.04, 38.49, 'start', 8, -6], ['Athen', 23.72, 37.98, 'end', -8, 8], ['Memphis', 31.25, 29.85, 'start', 8, 6],
      ['Elephantine', 32.89, 24.08, 'start', 8, 6], ['Jerusalem', 35.21, 31.77, 'start', 8, 6],
    ],
    gebiete: [['Lydien', 29.6, 36.9], ['Persis', 52, 27.8], ['Medien', 50.5, 36], ['Ägypten', 29, 26.5], ['Baktrien', 62, 37]],
    meere: [['Mittelmeer', 26, 33.8], ['Persischer Golf', 51.5, 26.3], ['Schwarzes Meer', 35, 43.2]],
  },
  bronze: {
    datei: 'bronzezeit-orte-karte.svg', titel: 'Orte der Spätbronzezeit am östlichen Mittelmeer',
    mitte: [34, 36], parallelen: [30, 42], mass: 1500, ursprung: [360, 265], ausschnitt: [8, 18, 62, 52],
    staedte: [
      ['Hattusa', 34.61, 40.02, 'start', 9, 6, 'haupt'], ['Ugarit', 35.78, 35.6, 'start', 9, 4], ['Kadesch', 36.52, 34.56, 'start', 9, 12],
      ['Byblos', 35.65, 34.12, 'end', -8, 4], ['Megiddo', 35.18, 32.58, 'end', -8, 0], ['Uluburun', 29.68, 36.13, 'end', -8, 14],
      ['Amarna', 30.9, 27.65, 'start', 9, 4], ['Mykene', 22.75, 37.73, 'start', 9, 4], ['Babylon', 44.42, 32.54, 'end', 0, -11], ['Assur', 43.26, 35.46, 'start', 9, 4],
    ],
    gebiete: [['Hethiter', 32.5, 38.8], ['Mitanni', 40.5, 36.8], ['Ägypten', 29.5, 29.3], ['Zypern', 33.2, 35.0]],
    meere: [['Mittelmeer', 27, 33.5], ['Schwarzes Meer', 34, 43]],
  },
  sassaniden: {
    datei: 'sassaniden-grenze-karte.svg', titel: 'Städte und Festungen zwischen Rom und Persien',
    mitte: [42, 35], parallelen: [28, 40], mass: 1500, ursprung: [360, 265], ausschnitt: [15, 15, 70, 50],
    staedte: [
      ['Ktesiphon', 44.58, 33.09, 'start', 9, 6, 'haupt'], ['Nisibis', 41.22, 37.07, 'start', 9, 6], ['Edessa', 38.79, 37.16, 'end', -8, -4],
      ['Antiochia', 36.16, 36.2, 'end', -8, 8], ['Palmyra', 38.28, 34.55, 'end', -8, 4], ['Jerusalem', 35.21, 31.77, 'end', -8, 8],
      ['Konstantinopel', 28.98, 41.01, 'start', 6, -9], ['Alexandria', 29.9, 31.2, 'start', -38, 22], ['Ninive', 43.15, 36.36, 'start', 9, 8],
    ],
    gebiete: [['Armenien', 44.2, 40.2], ['Iran', 52, 33], ['Ägypten', 30, 28], ['Arabien', 41, 27]],
    meere: [['Mittelmeer', 28, 34], ['Schwarzes Meer', 34, 43], ['Persischer Golf', 50.5, 27.5]],
  },
  kreuzzuege: {
    datei: 'kreuzfahrer-orte-karte.svg', titel: 'Orte zwischen Konstantinopel, Kairo und Bagdad',
    mitte: [37, 34], parallelen: [28, 40], mass: 1700, ursprung: [360, 265], ausschnitt: [15, 15, 65, 50],
    staedte: [
      ['Jerusalem', 35.21, 31.77, 'start', 10, 8, 'haupt'], ['Akkon', 35.07, 32.93, 'end', -8, 0], ['Hattin', 35.44, 32.8, 'start', 9, 0],
      ['Damaskus', 36.29, 33.51, 'start', 9, 0], ['Aleppo', 37.16, 36.2, 'start', 9, 8], ['Antiochia', 36.16, 36.2, 'end', -8, 6],
      ['Edessa', 38.79, 37.16, 'start', 9, -3], ['Kairo', 31.24, 30.04, 'end', -8, 8], ['Bagdad', 44.36, 33.31, 'start', 9, 6],
      ['Konstantinopel', 28.98, 41.01, 'start', 6, -9], ['Manzikert', 42.54, 39.15, 'start', 9, 0],
    ],
    gebiete: [['Anatolien', 33, 39], ['Ägypten', 29.5, 27.5]],
    meere: [['Mittelmeer', 28, 33.8], ['Schwarzes Meer', 34, 43]],
  },
  mandate: {
    datei: 'mandate-orte-karte.svg', titel: 'Städte der Mandatszeit und Arabiens',
    mitte: [41, 29], parallelen: [20, 36], mass: 1300, ursprung: [360, 265], ausschnitt: [15, 5, 70, 45],
    staedte: [
      ['Bagdad', 44.36, 33.31, 'start', 9, 6, 'haupt'], ['Damaskus', 36.29, 33.51, 'start', 9, -3], ['Beirut', 35.5, 33.89, 'end', -8, -3],
      ['Jerusalem', 35.21, 31.77, 'end', -8, 8], ['Amman', 35.93, 31.95, 'start', 9, 8], ['Mossul', 43.13, 36.34, 'start', 9, 0],
      ['Basra', 47.78, 30.5, 'start', 9, 6], ['Riad', 46.72, 24.69, 'start', 9, 6], ['Mekka', 39.83, 21.42, 'start', 9, 6],
      ['Medina', 39.61, 24.47, 'start', 9, 6], ['Kairo', 31.24, 30.04, 'end', -8, 8],
    ],
    gebiete: [['Irak', 42, 32.2], ['Syrien', 38.5, 35.3], ['Saudi-Arabien', 44, 22.5], ['Ägypten', 29, 26]],
    meere: [['Mittelmeer', 27, 33.6], ['Rotes Meer', 37.5, 20.5], ['Persischer Golf', 50.8, 27.3]],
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
