#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/antike-entdecker-karte.svg: node scripts/karte-antike-entdecker.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen. Die Linien sind schematisch,
 * sie zeigen Richtung und Reichweite der Reisen nach dem Artikel, keine Routen.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const breite = 720, hoehe = 470;
const [west, ost, nord, sued] = [-31, 118, 68, -4];
const mx = breite / (ost - west), my = hoehe / (nord - sued);
const punkt = ([l, b]) => [(l - west) * mx, (nord - b) * my];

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

const kuesten = land
  .flatMap((f) => (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]))
  .flat()
  .map(zuschneiden)
  .filter((r) => r.length > 2)
  .map((r) => {
    let letzter;
    const p = r.map(punkt).filter((q, i) => {
      if (i && Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) < 0.7) return false;
      letzter = q;
      return true;
    });
    return p.length > 3 ? 'M' + p.map((q) => q.map((x) => x.toFixed(1)).join(' ')).join('L') + 'Z' : '';
  })
  .join('');

const xy = (o) => punkt(o).map((x) => x.toFixed(1)).join(' ');
/** Weg durch die Punkte, mit Pfeilspitze am Ende. */
const weg = (klasse, ...orte) => `<path class="weg ${klasse}" d="M${orte.map(xy).join('L')}" marker-end="url(#${klasse})"/>`;
const text = (klasse, name, o, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>` + text('ort', name, o, dx, dy, anker);
};

const wege = [
  // Hanno: von Karthago durch die Meerenge nach Süden
  weg('hanno', [10.2, 36.9], [2, 37.5], [-5.5, 35.9], [-11, 32], [-18, 21], [-19, 15]),
  // Pytheas: von Massalia in den Nordwesten
  weg('pytheas', [5.4, 43.3], [-1, 45.5], [-6, 49], [-8, 57], [-9, 63]),
  // Zhang Qian
  weg('zhang', [108.9, 34.3], [101, 40], [88, 43], [72, 41], [66.9, 37]),
  // Monsunroute
  weg('monsun', [35.5, 24], [39, 18], [44, 12], [54, 13.5], [76, 10.5]),
  // Gan Ying
  weg('gan', [83, 41.7], [70, 34], [61, 32], [49.5, 30.3]),
];

const orte = [
  ort('Massalia', [5.4, 43.3], 8, -6, 'start'),
  ort('Karthago', [10.2, 36.9], -2, 24, 'end'),
  ort('Alexandria', [29.9, 31.2], 0, -11),
  ort('Syene', [32.9, 24.1], -9, 6, 'end'),
  ort('Babylon', [44.4, 32.5], 0, -10),
  ort('Baktra', [66.9, 36.8], -6, -10, 'end'),
  ort('Chang’an', [108.9, 34.3], 0, 24),
];

const namen = [
  text('name hanno', 'Hanno', [-13, 25], 0, 0, 'start'),
  text('name pytheas', 'Pytheas', [-10, 53], -4, 0, 'end'),
  text('name zhang', 'Zhang Qian', [92, 46.5]),
  text('name gan', 'Gan Ying', [62, 28], 0, 4),
  text('name monsun', 'mit dem Monsun nach Indien', [61, 8]),
  text('gross', 'Britannien', [1, 57], 0, 0, 'start'),
  text('gross', 'Afrika', [12, 12]),
  text('gross', 'Indien', [79, 22]),
  text('gross', 'China', [106, 26]),
];

const farben = { hanno: ['#9a3324', '#f0957f'], pytheas: ['#1f5f7a', '#8fc8e0'], zhang: ['#7a5a00', '#e3bd5c'], monsun: ['#2f6b3a', '#93cf9c'], gan: ['#6b3a78', '#d3a6e0'] };
const spitze = (k) => `<marker id="${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path class="sp-${k}" d="M0 0L10 5L0 10Z"/></marker>`;
const stil = (i) => Object.entries(farben).map(([k, f]) => `path.${k}{stroke:${f[i]}}.sp-${k}{fill:${f[i]}}.name.${k}{fill:${f[i]}}`).join('');

writeFileSync(new URL('../public/bilder/antike-entdecker-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Reisen der Antike von Hanno bis Gan Ying</title>
<!-- Erzeugt von site/scripts/karte-antike-entdecker.mjs. Küsten: Natural Earth. Linien nach dem Artikel, schematisch. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}
.weg{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
path.monsun,path.gan{stroke-dasharray:8 5}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.name{font-size:19px;font-weight:700;font-style:italic}
.gross{font-size:18px;font-style:italic;fill:#48616e}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
${stil(0)}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2}.punkt{fill:#fff;stroke:#13171a}
${stil(1)}}
</style>
<defs>${Object.keys(farben).map(spitze).join('')}</defs>
<rect class="meer" width="${breite}" height="${hoehe}"/>
<path class="land" d="${kuesten}"/>
${wege.join('\n')}
${orte.join('\n')}
${namen.join('\n')}
</svg>
`);
