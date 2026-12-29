#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/polynesien-karte.svg: node scripts/karte-polynesien.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Ohne Grenzen. Eigenes Skript, weil die Karte
 * über die Datumsgrenze reicht: Längen zählen hier von 0 bis 360 nach Osten.
 * Die Pfeile sind schematisch und zeigen Herkunft und Reihenfolge, keine Routen.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const land = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson');

const breite = 720, hoehe = 345;
const [west, ost, nord, sued] = [104, 292, 33, -57];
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

/** Pfeil von a nach b, über den Kontrollpunkt k (alles [Länge, Breite]). */
const pfeil = (klasse, a, k, b, enden = 'ende') => {
  const [p, q, r] = [a, k, b].map((o) => punkt(o).map((x) => x.toFixed(1)).join(' '));
  const anfang = enden === 'beide' ? ` marker-start="url(#${klasse})"` : '';
  return `<path class="weg ${klasse}" d="M${p}Q${q} ${r}"${anfang} marker-end="url(#${klasse})"/>`;
};

/** Text an [Länge, Breite] mit Versatz in Bildpunkten. */
const text = (klasse, name, ort, dx = 0, dy = 0, anker = 'middle') => {
  const [x, y] = punkt(ort);
  return `<text class="${klasse}" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anker}">${name}</text>`;
};
const ort = (name, o, dx, dy, anker = 'middle') => {
  const [x, y] = punkt(o);
  return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>` + text('ort', name, o, dx, dy, anker);
};

const wege = [
  // ältere Welle
  pfeil('alt', [121, 22], [119, 19], [121, 17]),
  pfeil('alt', [126, 13], [136, 19], [143.5, 15.5]),
  pfeil('alt', [126, 7], [134, 3], [148, -3.5]),
  pfeil('alt', [153, -6], [165, -7], [167, -13.5]),
  pfeil('alt', [170, -16], [177, -13], [185.5, -14]),
  // Aufbruch nach Osten
  pfeil('neu', [190, -14], [199, -12], [208, -16.5]),
  pfeil('neu', [210, -15], [202, 0], [204.5, 17]),
  pfeil('neu', [212.5, -19], [228, -34], [248, -28]),
  pfeil('neu', [208, -20], [201, -36], [179, -39]),
  pfeil('neu', [176, -43.5], [178, -47], [182, -45]),
  // Kontakt mit Südamerika
  pfeil('kontakt', [224, -10], [252, 3], [279, -6], 'beide'),
];

const orte = [
  ort('Taiwan', [121, 23.6], 10, 2, 'start'),
  ort('Philippinen', [122, 13], -6, 30),
  ort('Marianen', [145.5, 15.2], 2, -12),
  ort('Bismarck-Archipel', [151, -5], -4, 36),
  ort('Vanuatu', [167.5, -16], -6, 24, 'end'),
  ort('Tonga', [184.8, -21], -2, 24),
  ort('Samoa', [188, -13.8], 0, -12),
  ort('Tahiti', [210.5, -17.6], 10, 14, 'start'),
  ort('Hawaiʻi', [204.5, 19.6], 10, -8, 'start'),
  ort('Rapa Nui', [250.6, -27.1], 8, 22, 'start'),
  ort('Neuseeland', [174.5, -40], -12, 16, 'end'),
  ort('Chatham', [183.5, -44], 8, 16, 'start'),
];

const jahre = [
  text('jahr a', 'um 1500 v. Chr.', [146, 9]),
  text('jahr a', 'um 1300 v. Chr.', [153, 3.5], 0, 0, 'start'),
  text('jahr a', 'um 900 v. Chr.', [191, -29.5], 0, 4, 'end'),
  text('jahr n', 'um 1100', [199, -5], 0, 0),
  text('jahr n', 'um 1190–1290', [229, -36], 0, 10),
  text('jahr n', 'um 1500', [181, -50], 0, 8),
  text('jahr k', 'Kontakt um 1200', [252, 6]),
];

const spitze = (klasse) => `<marker id="${klasse}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="sp ${klasse}" d="M0 0L10 5L0 10Z"/></marker>`;

writeFileSync(new URL('../public/bilder/polynesien-karte.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>Wege der Besiedlung Ozeaniens</title>
<!-- Erzeugt von site/scripts/karte-polynesien.mjs. Küsten: Natural Earth. Pfeile und Daten nach dem Artikel, schematisch. -->
<style>
.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.8}
.weg{fill:none;stroke-width:2.6;stroke-linecap:round}
path.alt{stroke:#48616e}path.neu{stroke:#9a3324}path.kontakt{stroke:#7a5a00;stroke-dasharray:7 5}
.sp.alt{fill:#48616e;stroke:none}.sp.neu{fill:#9a3324;stroke:none}.sp.kontakt{fill:#7a5a00;stroke:none}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:18px;font-weight:600}.jahr{font-size:18px;font-style:italic}
.jahr.a{fill:#33474f}.jahr.n{fill:#8a2a1c}.jahr.k{fill:#664b00}
.gross{font-size:19px;font-style:italic;fill:#48616e;stroke:none;letter-spacing:1px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}
path.alt{stroke:#9fc0d0}path.neu{stroke:#f0957f}path.kontakt{stroke:#e3bd5c}
.sp.alt{fill:#9fc0d0;stroke:none}.sp.neu{fill:#f0957f;stroke:none}.sp.kontakt{fill:#e3bd5c;stroke:none}
text{fill:#f2f4f5;stroke:#13171a}.jahr.a{fill:#bcd7e3}.jahr.n{fill:#ffb5a3}.jahr.k{fill:#f0cf78}.gross{fill:#9fb6c2;stroke:none}.punkt{fill:#fff;stroke:#13171a}}
</style>
<defs>${spitze('alt')}${spitze('neu')}${spitze('kontakt')}</defs>
<rect class="meer" width="${breite}" height="${hoehe}"/>
<path class="land" d="${kuesten}"/>
${text('gross', 'Pazifik', [237, 17])}
${text('gross', 'Südamerika', [287, -16], 0, 0, 'end')}
${wege.join('\n')}
${orte.join('\n')}
${jahre.join('\n')}
</svg>
`);
