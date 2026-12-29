#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/portugal-karte.svg: node scripts/karte-portugal.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen. Eigenes Skript mit einfacher
 * Zylinderprojektion, weil der Ausschnitt beide Seiten des Äquators umfasst.
 * Die Routen sind schematisch nach dem Artikel gezeichnet, keine Kurse.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const breite = 720;
const [west, ost, nord, sued] = [-45, 85, 45, -46];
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

// Dias: an der Küste nach Süden, hinaus aufs Meer, Landung östlich der Spitze.
const dias = `M${xy([-10, 37])}C${xy([-21, 26])} ${xy([-23, 14])} ${xy([-14, 7])}C${xy([-7, 0])} ${xy([4, 2])} ${xy([7, -3])}C${xy([13, -12])} ${xy([9, -18])} ${xy([13.5, -27])}C${xy([7, -36])} ${xy([8, -43])} ${xy([19, -41])}C${xy([25, -40])} ${xy([23, -37])} ${xy([22.2, -34.5])}L${xy([27.5, -34])}`;
// Da Gama: weiter Bogen durch den Atlantik, Ostküste, mit dem Monsun nach Indien.
const gama = `M${xy([-10, 38.5])}C${xy([-22, 30])} ${xy([-28, 22])} ${xy([-23, 15])}C${xy([-20, 10])} ${xy([-18, 8])} ${xy([-21, 3])}C${xy([-36, -12])} ${xy([-34, -34])} ${xy([-12, -35])}C${xy([0, -36])} ${xy([10, -34])} ${xy([17.8, -32.8])}C${xy([17, -37])} ${xy([21, -37])} ${xy([23, -35.5])}C${xy([31, -35])} ${xy([38, -26])} ${xy([37.5, -18.3])}L${xy([41.3, -15])}C${xy([43, -10])} ${xy([41, -6])} ${xy([40.5, -3.3])}C${xy([53, 0])} ${xy([66, 8])} ${xy([75.3, 11.2])}`;

const text = (klasse, name, ort, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(ort);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'start') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>` + text('ort', name, o, dx, dy, anker);
};

const orte = [
  ort('Lissabon', [-9.1, 38.7], 9, 0),
  ort('Ceuta', [-5.3, 35.9], 8, 14),
  ort('Kap Bojador', [-14.5, 26.1], 10, 5),
  ort('Arguim', [-16.4, 20.6], 10, 8),
  ort('Elmina', [-1.35, 5.1], 0, -10, 'middle'),
  ort('São Tomé', [6.6, 0.3], -4, 24, 'end'),
  ort('Kongo', [12.3, -6], 10, 5),
  ort('Kap der Guten Hoffnung', [18.4, -34.4], -12, -14, 'end'),
  ort('Mosambik', [40.7, -15], 10, 6),
  ort('Malindi', [40.1, -3.2], -10, -6, 'end'),
  ort('Calicut', [75.8, 11.25], 2, -12, 'middle'),
];

writeFileSync(new URL('../public/bilder/portugal-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Die Fahrten von Dias und da Gama</title>
<!-- Erzeugt von site/scripts/karte-portugal.mjs. Küsten: Natural Earth. Routen nach dem Artikel, schematisch. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}
.weg{fill:none;stroke-width:2.8;stroke-linecap:round}
.dias{stroke:#48616e;stroke-dasharray:8 6}.gama{stroke:#9a3324}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.legende{font-size:18px}
.gross{font-size:19px;font-style:italic;fill:#48616e;stroke:none;letter-spacing:1px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.dias{stroke:#9fc0d0}.gama{stroke:#f0957f}
text{fill:#f2f4f5;stroke:#13171a}.gross{fill:#9fb6c2;stroke:none}.punkt{fill:#fff;stroke:#13171a}}
</style>
<rect class="meer" width="${breite}" height="${hoehe}"/>
<path class="land" d="${kuesten}"/>
<path class="weg dias" d="${dias}"/>
<path class="weg gama" d="${gama}"/>
${text('gross', 'Atlantik', [-31, 33])}
${text('gross', 'Indischer Ozean', [64, -13])}
${text('gross', 'Afrika', [21, 14])}
${text('gross', 'Indien', [77, 23])}
${orte.join('\n')}
<path class="weg dias" d="M${xy([44, -36])}h40"/>${text('legende', 'Dias 1487–1488', [44, -36], 48, 6, 'start')}
<path class="weg gama" d="M${xy([44, -41])}h40"/>${text('legende', 'Da Gama 1497–1498', [44, -41], 48, 6, 'start')}
</svg>
`);
