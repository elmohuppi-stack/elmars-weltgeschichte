#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/indischer-ozean-karte.svg: node scripts/karte-indischer-ozean.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen, weil der Ausschnitt beide Seiten
 * des Äquators umfasst, mit einfacher Zylinderprojektion. Orte nach dem Artikel,
 * Windpfeile schematisch (Sommermonsun aus Südwesten, Wintermonsun aus Nordosten).
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const breite = 720;
const [west, ost, nord, sued] = [31, 127, 38, -15];
const mass = breite / (ost - west);
const hoehe = Math.round((nord - sued) * mass);
const punkt = ([l, b]) => [(l - west) * mass, (nord - b) * mass];
const xy = (o) => punkt(o).map((x) => x.toFixed(1)).join(' ');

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
      if (i && Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) < 0.8) return false;
      letzter = q;
      return true;
    });
    return p.length > 2 ? 'M' + p.map((q) => q.map((x) => x.toFixed(1)).join(' ')).join('L') + 'Z' : '';
  })
  .join('');

const text = (klasse, name, ort, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(ort);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'start') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>` + text('ort', name, o, dx, dy, anker);
};

/** Windpfeil von `a` nach `z` (Länge, Breite). */
const pfeil = (klasse, a, z) => `<path class="wind ${klasse}" marker-end="url(#${klasse}-spitze)" d="M${xy(a)}L${xy(z)}"/>`;
const spitze = (klasse) => `<marker id="${klasse}-spitze" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path class="${klasse}-kopf" d="M0 0L10 5L0 10z"/></marker>`;

const orte = [
  ort('Dschidda', [39.2, 21.5], 9, 4),
  ort('Aden', [45, 12.8], -4, -10, 'end'),
  ort('Dhofar', [54.1, 17], -6, -9, 'end'),
  ort('Hormus', [56.4, 27.1], 9, -6),
  ort('Cambay', [72.6, 22.3], 9, -4),
  ort('Calicut', [75.8, 11.25], 9, 0),
  ort('Malé', [73.5, 4.2], -9, 6, 'end'),
  ort('Galle', [80.2, 6], 9, 12),
  ort('Malakka', [102.25, 2.2], 8, -3),
  ort('Quanzhou', [118.6, 24.9], -9, 0, 'end'),
  ort('Mogadischu', [45.3, 2], 9, 8),
  ort('Malindi', [40.1, -3.2], 9, 8),
  ort('Kilwa', [39.5, -9], 9, 8),
];

const winde = [
  ...[[[52, 6], [61, 12]], [[61, 4], [70, 10]], [[84, 8], [91, 14]], [[109, 11], [114, 18]]].map(([a, z]) => pfeil('sommer', a, z)),
  ...[[[68, 18], [60, 13]], [[68, 0], [59, -5]], [[95, 14], [87, 9]], [[121, 20], [115, 13]]].map(([a, z]) => pfeil('winter', a, z)),
];

writeFileSync(new URL('../public/bilder/indischer-ozean-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Häfen am Indischen Ozean und die beiden Monsunwinde</title>
<!-- Erzeugt von site/scripts/karte-indischer-ozean.mjs. Küsten: Natural Earth. Windpfeile schematisch. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}
.wind{fill:none;stroke-width:3.5;stroke-linecap:round}
.sommer{stroke:#9a3324}.sommer-kopf{fill:#9a3324}.winter{stroke:#2f6d8a;stroke-dasharray:9 6}.winter-kopf{fill:#2f6d8a}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.legende{font-size:18px}
.gross{font-size:19px;font-style:italic;fill:#48616e;stroke:none;letter-spacing:1px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
.sommer{stroke:#f0957f}.sommer-kopf{fill:#f0957f}.winter{stroke:#9fc0d0}.winter-kopf{fill:#9fc0d0}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2;stroke:none}.punkt{fill:#fff;stroke:#13171a}}
</style>
<defs>${spitze('sommer')}${spitze('winter')}</defs>
<rect class="meer" width="${breite}" height="${hoehe}"/>
<path class="land" d="${kuesten}"/>
${winde.join('\n')}
${text('gross', 'Arabien', [49, 25])}
${text('gross', 'Afrika', [36.5, 8])}
${text('gross', 'Indien', [79.5, 18.5])}
${text('gross', 'China', [108, 30])}
${text('gross', 'Indischer Ozean', [82, -4])}
${orte.join('\n')}
${pfeil('sommer', [62, -10], [69, -10])}${text('legende', 'Sommer: Wind aus Südwesten', [71, -10], 0, 6, 'start')}
${pfeil('winter', [69, -13], [62, -13])}${text('legende', 'Winter: Wind aus Nordosten', [71, -13], 0, 6, 'start')}
</svg>
`);
