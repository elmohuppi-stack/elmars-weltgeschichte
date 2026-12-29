#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/alexander-zug-karte.svg: node scripts/karte-alexander.mjs (in site/)
 *
 * Reichsgebiet: Ancient World Mapping Center, Open Database License (ODbL 1.0).
 * Der Nachweis muss unter der Karte stehen bleiben.
 * Der Weg ist vereinfacht: gerade Linien zwischen Stationen, ohne Nebenzüge.
 */
import { AWMC, karte, laden } from './kartenwerkzeug.mjs';

const gebiet = await laden(`${AWMC}/political_shading/alexanders_empire/alexanders_empire.geojson`);

const hin = [
  [22.52, 40.76], [26.4, 40.2], [27.3, 40.25], [28.05, 38.5], [27.42, 37.04], [30.5, 37], [31.99, 39.65],
  [34.9, 36.92], [36.18, 36.85], [35.2, 33.27], [34.46, 31.5], [31.25, 29.85], [29.9, 31.2], [27.25, 31.35],
  [25.52, 29.2], [31.25, 29.85], [35.2, 33.27], [38.7, 35.8], [43.4, 36.56], [44.42, 32.54], [48.25, 32.19],
  [52.89, 29.93], [48.52, 34.8], [51.4, 35.6], [54.4, 36.4], [62.2, 34.35], [62, 31.5], [65.7, 31.6],
  [69.2, 34.55], [66.9, 36.76], [66.97, 39.65], [66.9, 36.76], [69.2, 34.55], [72.83, 33.75], [73.6, 32.9], [75.5, 31.8],
];
const zurueck = [
  [75.5, 31.8], [73.6, 32.9], [71.2, 30], [68.8, 27.5], [68.2, 25], [66.5, 25.6], [62.5, 25.8], [60.7, 27.2],
  [57.3, 28], [52.89, 29.93], [48.25, 32.19], [44.42, 32.54],
];
const linie = (coordinates) => ({ properties: {}, geometry: { type: 'LineString', coordinates } });

// Der Rückweg wird gestrichelt: in kurze Stücke zerlegt (Längen in Grad).
function striche(punkte, strich = 0.55, luecke = 0.5) {
  const teile = [];
  let an = true, rest = strich, stueck = [punkte[0]];
  for (let i = 1; i < punkte.length; i++) {
    let [a, z] = [punkte[i - 1], punkte[i]];
    let l = Math.hypot(z[0] - a[0], z[1] - a[1]);
    while (l > rest) {
      a = [a[0] + (z[0] - a[0]) * rest / l, a[1] + (z[1] - a[1]) * rest / l];
      l -= rest;
      if (an) teile.push(linie([...stueck, a]));
      an = !an;
      rest = an ? strich : luecke;
      stueck = [a];
    }
    rest -= l;
    stueck.push(z);
  }
  if (an) teile.push(linie(stueck));
  return teile;
}

await karte({
  datei: 'alexander-zug-karte.svg',
  skript: 'karte-alexander.mjs',
  titel: 'Alexanders Zug von 334 bis 323 v. Chr. und sein Reich',
  quellen: 'Reichsgebiet: Ancient World Mapping Center, ODbL 1.0.',
  hoehe: 440,
  mitte: [48, 33.5], parallelen: [28, 42], mass: 750, ursprung: [360, 220],
  ausschnitt: [8, 8, 95, 56],
  gebiet,
  wege: [linie(hin), ...striche(zurueck)],
  staedte: [
    ['Pella', 22.52, 40.76, 'start', -12, -9, 'haupt'],
    ['Granikos', 27.3, 40.25, 'start', 6, -8],
    ['Issos', 36.18, 36.85, 'start', 2, -10],
    ['Tyros', 35.2, 33.27, 'start', 8, 4],
    ['Siwa', 25.52, 29.2, 'middle', 0, 22],
    ['Alexandria', 29.9, 31.2, 'end', -8, -8],
    ['Gaugamela', 43.4, 36.56, 'start', 5, -9],
    ['Babylon', 44.42, 32.54, 'end', -3, 22, 'haupt'],
    ['Susa', 48.25, 32.19, 'start', 0, 21],
    ['Persepolis', 52.89, 29.93, 'middle', 0, 23],
    ['Ekbatana', 48.52, 34.8, 'start', 8, -6],
    ['Marakanda', 66.97, 39.65, 'end', -8, -4],
    ['Taxila', 72.83, 33.75, 'end', -4, -10],
    ['Hyphasis', 75.5, 31.8, 'end', 0, 23],
  ],
  gebiete: [['Ägypten', 29.5, 26.4], ['Baktrien', 63, 37.3], ['Indien', 74, 26.5], ['Gedrosien', 62.8, 28.2]],
  meere: [['Mittelmeer', 26, 34], ['Schwarzes Meer', 34.5, 43.3], ['Arabisches Meer', 63, 22]],
});
