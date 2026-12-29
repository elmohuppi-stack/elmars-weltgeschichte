#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/pazifik-karte.svg: node scripts/karte-pazifik.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen. Eigenes Skript, weil die Karte
 * über die Datumsgrenze reicht: Längen zählen hier von 0 bis 360 nach Osten.
 * Eine Orientierungskarte: nur Orte und Jahre aus dem Artikel, keine Routen.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const [west, ost, nord, sued] = [103, 220, 26, -48];
const breite = 720, hoehe = Math.round((breite / (ost - west)) * (nord - sued));
const mass = breite / (ost - west);
const punkt = ([l, b]) => [(l - west) * mass, (nord - b) * mass];

/** Schneidet einen Ring auf den Kartenbereich zu (Sutherland-Hodgman, in Grad). */
function zuschneiden(ring) {
  for (const [achse, grenze, richtung] of [[0, west - 2, 1], [0, ost + 2, -1], [1, sued - 2, 1], [1, nord + 2, -1]]) {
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

// Jeder Ring zweimal: an seinem Ort und um 360 Grad nach Osten verschoben (Amerika, Ostpazifik).
const kuesten = land
  .flatMap((f) => (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]))
  .flat()
  .flatMap((r) => [r, r.map(([l, b]) => [l + 360, b])])
  .map(zuschneiden)
  .filter((r) => r.length > 2)
  .map((r) => {
    let letzter;
    const p = r.map(punkt).filter((q, i) => {
      if (i && Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) < 0.6) return false;
      letzter = q;
      return true;
    });
    return p.length > 2 ? 'M' + p.map((q) => q.map((x) => x.toFixed(1)).join(' ')).join('L') + 'Z' : '';
  })
  .join('');

/** Text an [Länge, Breite] mit Versatz in Bildpunkten. */
const text = (klasse, name, ort, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(ort);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>` + text('ort', name, o, dx, dy, anker);
};

const orte = [
  ort('Batavia', [106.8, -6.2], -18, 26, 'start'),
  ort('Cape York 1606', [142.3, -11], -10, -4, 'end'),
  ort('Salomonen 1568', [159.5, -8.3], -4, -14),
  ort('Santa Cruz 1595', [165.9, -10.7], 12, -6, 'start'),
  ort('Vanikoro 1788', [166.9, -11.7], 14, 15, 'start'),
  ort('Vanuatu 1606', [167, -15.4], 12, 22, 'start'),
  ort('Botany Bay 1770', [151.2, -34], -10, 6, 'end'),
  ort('Tasmanien 1642', [147.3, -43], -12, 8, 'end'),
  ort('Golden Bay 1642', [172.8, -40.7], 12, 4, 'start'),
  ort('Tahiti 1767', [210.5, -17.6], -4, 28),
  ort('Hawaiʻi 1779', [204.1, 19.5], -12, 6, 'end'),
];

writeFileSync(new URL('../public/bilder/pazifik-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Orte der Suche nach dem Südkontinent</title>
<!-- Erzeugt von site/scripts/karte-pazifik.mjs. Küsten: Natural Earth. Orte und Jahre nach dem Artikel. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}
.gross{font-size:19px;font-style:italic;fill:#48616e;stroke:none;letter-spacing:1px}
.punkt{fill:#9a3324;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2;stroke:none}.punkt{fill:#f0957f;stroke:#13171a}}
</style>
<rect class="meer" width="${breite}" height="${hoehe}"/>
<path class="land" d="${kuesten}"/>
${text('gross', 'Australien', [133, -25])}
${text('gross', 'Pazifik', [193, 4])}
${orte.join('\n')}
</svg>
`);
