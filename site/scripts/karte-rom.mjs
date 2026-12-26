#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/rom-reich-117.svg: node scripts/karte-rom.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Reichsgebiet und Straßen: Ancient World Mapping Center,
 * Open Database License (ODbL 1.0). Der Nachweis muss unter der Karte stehen bleiben.
 */
import { writeFileSync } from 'node:fs';

const AWMC = 'https://raw.githubusercontent.com/AWMC/geodata/7ecf8bccea2efe1e1e9df2daf6001942de73fb87/Cultural-Data';
const NATURAL_EARTH = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const BREITE = 720, HOEHE = 530;

const laden = async (url) => {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error(`${url}: ${antwort.status}`);
  return (await antwort.json()).features;
};
const [land, reich, strassen] = await Promise.all([
  laden(`${NATURAL_EARTH}/ne_50m_land.geojson`),
  laden(`${AWMC}/political_shading/roman_empire_ce_117_extent/roman_empire_ce_117_extent.geojson`),
  laden(`${AWMC}/roads/roads.geojson`),
]);

// Flächentreue Kegelprojektion nach Albers
const rad = Math.PI / 180, mitte = [18, 40], p1 = 30 * rad, p2 = 50 * rad;
const n = (Math.sin(p1) + Math.sin(p2)) / 2, c = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
const rho = (breite) => Math.sqrt(c - 2 * n * Math.sin(breite * rad)) / n;
const MASS = 805, OX = 345, OY = 292;
const punkt = ([l, b]) => {
  const w = n * (l - mitte[0]) * rad;
  return [OX + MASS * rho(b) * Math.sin(w), OY - MASS * (rho(mitte[1]) - rho(b) * Math.cos(w))];
};

/** Schneidet einen Ring auf den Kartenbereich zu (Sutherland-Hodgman, in Grad). */
function zuschneiden(ring) {
  for (const [achse, grenze, richtung] of [[0, -30, 1], [0, 66, -1], [1, 12, 1], [1, 66, -1]]) {
    const drin = (p) => (p[achse] - grenze) * richtung >= 0;
    ring = ring.flatMap((p, i) => {
      const q = ring.at(i - 1);
      if (drin(p) === drin(q)) return drin(p) ? [p] : [];
      const t = (grenze - q[achse]) / (p[achse] - q[achse]);
      const s = [q[0] + t * (p[0] - q[0]), q[1] + t * (p[1] - q[1])];
      return drin(p) ? [s, p] : [s];
    });
  }
  return ring;
}
/** Douglas-Peucker: lässt Punkte weg, die weniger als `tol` Pixel ausmachen. */
function vereinfachen(p, tol) {
  if (p.length < 3) return p;
  const [a, z] = [p[0], p.at(-1)], dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy);
  let max = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = l ? Math.abs(dy * (p[i][0] - a[0]) - dx * (p[i][1] - a[1])) / l : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    if (d > max) { max = d; k = i; }
  }
  return max <= tol ? [a, z] : [...vereinfachen(p.slice(0, k + 1), tol).slice(0, -1), ...vereinfachen(p.slice(k), tol)];
}
const zug = (p) => 'M' + p.map((q) => q.map((x) => x.toFixed(1)).join(' ')).join('L');
const imBild = (p) => p.some(([x, y]) => x > -20 && x < BREITE + 20 && y > -20 && y < HOEHE + 20);
const flaeche = (p) => Math.abs(p.reduce((s, q, i) => s + p.at(i - 1)[0] * q[1] - q[0] * p.at(i - 1)[1], 0)) / 2;
const teile = (g) => (g.type.startsWith('Multi') ? g.coordinates : [g.coordinates]);

const flaechen = (features, kleinste) => features.flatMap((f) => teile(f.geometry)).flat()
  .map((r) => zuschneiden(r).map(punkt))
  .filter((r) => r.length > 2 && imBild(r) && flaeche(r) > kleinste)
  .map((r) => zug(vereinfachen(r, 0.45)) + 'Z').join('');
const linien = (features) => features.filter((f) => f.geometry).flatMap((f) => teile(f.geometry))
  .map((l) => l.map(punkt)).filter(imBild).map((l) => zug(vereinfachen(l, 0.6))).join('');

// Name, Länge, Breite, Ausrichtung, Versatz
const STAEDTE = [
  ['Rom', 12.49, 41.89, 'start', 10, -6, 'haupt'],
  ['Karthago', 10.32, 36.85, 'end', -8, 16],
  ['Alexandria', 29.9, 31.2, 'end', -8, 17],
  ['Antiochia', 36.16, 36.2, 'start', 8, 6],
  ['Athen', 23.72, 37.98, 'end', -8, 8],
  ['Londinium', -0.09, 51.51, 'end', -7, 6],
  ['Köln', 6.96, 50.94, 'start', 8, -4],
];
const GEBIETE = [
  ['Hispanien', -4.2, 40.2], ['Gallien', 2.4, 46.6], ['Dakien', 23.6, 46], ['Kleinasien', 32.2, 38.9],
  ['Ägypten', 30.6, 27.4], ['Syrien', 40, 33.6], ['Britannien', -2.6, 53.6],
];
const MEERE = [['Mittelmeer', 18.3, 34.6], ['Schwarzes Meer', 35.3, 43.2], ['Atlantik', -11, 45.6]];

const text = (klasse, name, [x, y], anker = 'middle') =>
  `<text class="${klasse}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}">${name}</text>`;
const staedte = STAEDTE.map(([name, l, b, anker, dx, dy, haupt]) => {
  const [x, y] = punkt([l, b]);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${haupt ? 5.5 : 3.8}"/>`
    + text(haupt ? 'stadt haupt' : 'stadt', name, [x + dx, y + dy], anker);
}).join('\n');

writeFileSync(new URL('../public/bilder/rom-reich-117.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BREITE} ${HOEHE}" width="${BREITE}" height="${HOEHE}">
<title>Das Römische Reich um 117 n. Chr.</title>
<!-- Erzeugt von site/scripts/karte-rom.mjs. Küsten: Natural Earth. Reichsgebiet und Straßen: Ancient World Mapping Center, ODbL 1.0. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec}.kueste{fill:none;stroke:#8d9ba3;stroke-width:.7}
.reich{fill:#dfa595;stroke:#dfa595;stroke-width:3}.weg{fill:none;stroke:#9a3324;stroke-width:.9;stroke-linejoin:round}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.75;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.stadt{font-size:18px;font-weight:600}.haupt{font-size:23px;font-weight:700}
.gebiet{font-size:18px;font-style:italic;fill:#6d2015}.see{font-size:17px;font-style:italic;fill:#48616e;stroke:none}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134}.kueste{stroke:#66757d}.reich{fill:#6f3227;stroke:#6f3227}.weg{stroke:#f0957f}
text{fill:#f2f4f5;stroke:#13171a}.gebiet{fill:#ffc9bb}.see{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}}
</style>
<defs><path id="k" d="${flaechen(land, 0.8)}"/><clipPath id="l"><use href="#k"/></clipPath></defs>
<rect class="meer" width="${BREITE}" height="${HOEHE}"/>
<use href="#k" class="land"/>
<path class="reich" clip-path="url(#l)" d="${flaechen(reich, 0.4)}"/>
<use href="#k" class="kueste"/>
<path class="weg" d="${linien(strassen.filter((f) => f.properties.Major_or_M === '1'))}"/>
${MEERE.map(([name, l, b]) => text('see', name, punkt([l, b]))).join('\n')}
${GEBIETE.map(([name, l, b]) => text('gebiet', name, punkt([l, b]))).join('\n')}
${staedte}
</svg>
`);
