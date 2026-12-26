/**
 * Werkzeug für historische Karten als SVG, hell und dunkel, ohne Pakete.
 * Beispiel: karte-rom.mjs. Küsten: Natural Earth (gemeinfrei).
 */
import { writeFileSync } from 'node:fs';

/** Feste Commits, damit eine Karte sich später genauso wieder erzeugen lässt. */
export const AWMC = 'https://raw.githubusercontent.com/AWMC/geodata/7ecf8bccea2efe1e1e9df2daf6001942de73fb87/Cultural-Data';
const NATURAL_EARTH = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';

/** Lädt die Features einer GeoJSON-Datei. */
export async function laden(url) {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error(`${url}: ${antwort.status}`);
  return (await antwort.json()).features;
}

const rad = Math.PI / 180;
/** Flächentreue Kegelprojektion nach Albers; `mitte` [Länge, Breite] liegt auf dem Bildpunkt `ursprung`. */
function projektion({ mitte, parallelen, mass, ursprung }) {
  const [p1, p2] = parallelen.map((p) => p * rad);
  const n = (Math.sin(p1) + Math.sin(p2)) / 2, c = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
  const rho = (breite) => Math.sqrt(c - 2 * n * Math.sin(breite * rad)) / n;
  return ([l, b]) => {
    const w = n * (l - mitte[0]) * rad;
    return [ursprung[0] + mass * rho(b) * Math.sin(w), ursprung[1] - mass * (rho(mitte[1]) - rho(b) * Math.cos(w))];
  };
}

/** Schneidet einen Ring auf den Kartenbereich zu (Sutherland-Hodgman, in Grad). */
function zuschneiden(ring, [west, sued, ost, nord]) {
  for (const [achse, grenze, richtung] of [[0, west, 1], [0, ost, -1], [1, sued, 1], [1, nord, -1]]) {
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
const flaeche = (p) => Math.abs(p.reduce((s, q, i) => s + p.at(i - 1)[0] * q[1] - q[0] * p.at(i - 1)[1], 0)) / 2;
const teile = (g) => (g.type.startsWith('Multi') ? g.coordinates : [g.coordinates]);

const text = (klasse, name, [x, y], anker = 'middle') =>
  `<text class="${klasse}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}">${name}</text>`;

/**
 * Schreibt die Karte nach site/public/bilder/<datei>.
 *   ausschnitt  [West, Süd, Ost, Nord] in Grad, deutlich größer als das Bild (kein Bereich über 180°)
 *   gebiet      Features der hervorgehobenen Fläche; wege: Features mit Linien
 *   staedte     [Name, Länge, Breite, Ausrichtung, Versatz x, Versatz y, 'haupt'?]
 *   gebiete, meere  [Name, Länge, Breite]
 */
export async function karte({ datei, titel, quellen, skript, breite = 720, hoehe = 530, ausschnitt, gebiet, wege = [], staedte = [], gebiete = [], meere = [], ...sicht }) {
  const land = await laden(`${NATURAL_EARTH}/ne_50m_land.geojson`);
  const punkt = projektion(sicht);
  const imBild = (p) => p.some(([x, y]) => x > -20 && x < breite + 20 && y > -20 && y < hoehe + 20);
  const flaechen = (features, kleinste) => features.flatMap((f) => teile(f.geometry)).flat()
    .map((r) => zuschneiden(r, ausschnitt).map(punkt))
    .filter((r) => r.length > 2 && imBild(r) && flaeche(r) > kleinste)
    .map((r) => zug(vereinfachen(r, 0.45)) + 'Z').join('');
  const linien = (features) => features.filter((f) => f.geometry).flatMap((f) => teile(f.geometry))
    .map((l) => l.map(punkt)).filter(imBild).map((l) => zug(vereinfachen(l, 0.6))).join('');
  const orte = staedte.map(([name, l, b, anker, dx, dy, haupt]) => {
    const [x, y] = punkt([l, b]);
    return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${haupt ? 5.5 : 3.8}"/>`
      + text(haupt ? 'stadt haupt' : 'stadt', name, [x + dx, y + dy], anker);
  }).join('\n');

  writeFileSync(new URL(`../public/bilder/${datei}`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>${titel}</title>
<!-- Erzeugt von site/scripts/${skript}. Küsten: Natural Earth. ${quellen} -->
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
<rect class="meer" width="${breite}" height="${hoehe}"/>
<use href="#k" class="land"/>
<path class="reich" clip-path="url(#l)" d="${flaechen(gebiet, 0.4)}"/>
<use href="#k" class="kueste"/>
<path class="weg" d="${linien(wege)}"/>
${meere.map(([name, l, b]) => text('see', name, punkt([l, b]))).join('\n')}
${gebiete.map(([name, l, b]) => text('gebiet', name, punkt([l, b]))).join('\n')}
${orte}
</svg>
`);
}
