#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/antarktis-karte.svg und antarktis-karte-pol.svg:
 * node scripts/karte-antarktis.mjs (in site/)
 *
 * Küsten und Schelfeis: Natural Earth (gemeinfrei). Eigene Projektion, weil die Kegelprojektion
 * aus kartenwerkzeug.mjs am Pol nicht taugt (abstandstreu vom Südpol, 0° oben).
 * Die Wege sind von Hand aus wenigen Stützpunkten gezeichnet und nur ungefähr.
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';
const [land, schelf] = await Promise.all([
  laden(`${NE}/ne_50m_land.geojson`),
  laden(`${NE}/ne_50m_antarctic_ice_shelves_polys.geojson`),
]);

const teile = (g) => (g.type.startsWith('Multi') ? g.coordinates : [g.coordinates]);
const rad = Math.PI / 180;

function karte({ datei, titel, breite, hoehe, pol, mass, kreise, wege, orte, namen }) {
  const p = ([l, b]) => {
    const r = (90 + b) * mass;
    return [pol[0] + r * Math.sin(l * rad), pol[1] - r * Math.cos(l * rad)];
  };
  const z = (pt) => pt.map((x) => x.toFixed(1)).join(' ');
  // Natural Earth schneidet am 180. Längengrad: dort füllen, aber keinen Küstenstrich ziehen.
  const naht = (q) => Math.abs(q[0]) > 179.99;
  const flaechen = (features, klasse) => {
    const ringe = features.flatMap((f) => teile(f.geometry)).flat()
      .filter((ring) => ring.some(([, b]) => b < -40))
      .filter((ring) => ring.map(p).some(([x, y]) => x > -20 && x < breite + 20 && y > -20 && y < hoehe + 20))
      // Punkte unter 1,2 Pixel Abstand weglassen, damit die Datei klein bleibt.
      .map((ring) => ring.reduce((s, q) => {
        const r = s.at(-1);
        if (r && !naht(q) && !naht(r) && Math.hypot(p(q)[0] - p(r)[0], p(q)[1] - p(r)[1]) < (breite === 720 && mass < 20 ? 2.4 : 1.2)) return s;
        return [...s, q];
      }, []))
      .filter((r) => r.length > 2);
    const flaeche = ringe.map((r) => 'M' + r.map((q) => z(p(q))).join('L') + 'Z').join('');
    const kueste = ringe.map((r) => r.map((q, i) => (i === 0 || (naht(q) && naht(r[i - 1])) ? 'M' : 'L') + z(p(q))).join('')).join('');
    return `<path class="${klasse}" d="${flaeche}"/>\n<path class="${klasse}-rand" d="${kueste}"/>`;
  };
  const text = (klasse, name, [x, y], anker = 'middle') =>
    `<text class="${klasse}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}">${name}</text>`;

  writeFileSync(new URL(`../public/bilder/${datei}`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}">
<title>${titel}</title>
<!-- Erzeugt von site/scripts/karte-antarktis.mjs. Küsten und Schelfeis: Natural Earth. -->
<style>
.meer{fill:#d5e3ea}.land{fill:#fbfaf6;stroke:#fbfaf6;stroke-width:.8}.schelf{fill:#e9e6da;stroke:#e9e6da;stroke-width:.8}
.land-rand,.schelf-rand{fill:none;stroke:#7d8b93;stroke-width:.7}
.netz{fill:none;stroke:#8d9ba3;stroke-width:.8;stroke-dasharray:3 5}
.weg{fill:none;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.a{stroke:#9a3324}.s{stroke:#1f5f8b;stroke-dasharray:9 6}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024;stroke:#fff;stroke-opacity:.8;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke}
.ort{font-size:19px;font-weight:600}.haupt{font-size:22px;font-weight:700}
.raum{font-size:19px;font-style:italic;fill:#48616e}.ta{fill:#9a3324;font-weight:700;font-size:21px}.ts{fill:#1f5f8b;font-weight:700;font-size:21px}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}
@media (prefers-color-scheme:dark){
.meer{fill:#1a252b}.land{fill:#353c40;stroke:#353c40}.schelf{fill:#2a3438;stroke:#2a3438}.netz{stroke:#66757d}
.a{stroke:#f0957f}.s{stroke:#8cc4ee}
text{fill:#f2f4f5;stroke:#13171a}.raum{fill:#b4c8d2}.ta{fill:#f7ab99}.ts{fill:#a5d2f5}.punkt{fill:#fff;stroke:#13171a}}
</style>
<rect class="meer" width="${breite}" height="${hoehe}"/>
${flaechen(land, 'land')}
${flaechen(schelf, 'schelf')}
${kreise.map((b) => `<circle class="netz" cx="${pol[0]}" cy="${pol[1]}" r="${((90 + b) * mass).toFixed(1)}"/>`).join('\n')}
${wege.map(([klasse, punkte]) => `<path class="weg ${klasse}" d="M${punkte.map((q) => z(p(q))).join('L')}"/>`).join('\n')}
${orte.map(([name, l, b, anker, dx, dy, klasse = 'ort']) => {
    const [x, y] = p([l, b]);
    return `<circle class="punkt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>` + text(klasse, name, [x + dx, y + dy], anker);
  }).join('\n')}
${namen.map(([klasse, name, x, y, anker]) => text(klasse, name, [x, y], anker)).join('\n')}
</svg>
`);
}

karte({
  datei: 'antarktis-karte.svg',
  titel: 'Die Antarktis und die Schauplätze der Expeditionen von 1897 bis 1922',
  breite: 720, hoehe: 720, pol: [400, 365], mass: 9.3,
  kreise: [-66.56],
  wege: [['s', [[-52.3, -68.7], [-55.2, -61.1], [-46, -57], [-37.3, -54.1]]]],
  orte: [
    ['Südpol', 0, -90, 'start', 10, -8, 'haupt'],
    ['Belgica im Eis', -88, -70.5, 'start', -20, 30],
    ['Endurance sinkt', -52.3, -68.7, 'start', 12, 8],
    ['Elephant Island', -55.2, -61.1, 'end', -10, -4],
    ['Südgeorgien', -36.8, -54.3, 'start', 8, -10],
    ['Kap Adare', 170.2, -71.3, 'start', 10, 16],
    ['Kap Denison', 142.7, -67, 'start', 10, 14],
    ['Kap Evans', 166.4, -77.6, 'start', 10, 6],
    ['Framheim', -164, -78.6, 'end', -10, 6],
  ],
  namen: [
    ['raum', 'Weddellmeer', 300, 285], ['raum', 'Rossmeer', 390, 525], ['raum', 'Südamerika', 100, 100],
    ['raum', 'Australien liegt hier', 600, 690], ['raum', 'Polarkreis', 630, 300],
  ],
});

// Ausschnitt Rossmeer bis Pol: Der Pol ist oben, die Stützpunkte sind unten.
karte({
  datei: 'antarktis-karte-pol.svg',
  titel: 'Die Wege von Amundsen und Scott zum Südpol 1911 und 1912',
  breite: 720, hoehe: 760, pol: [360, 70], mass: 48,
  kreise: [-85, -80],
  wege: [
    ['s', [[166.4, -77.6], [166.7, -77.85], [170, -78.5], [170, -79.5], [175, -82], [172, -83.5], [168, -84.5], [162, -85.2], [155, -87], [0, -90]]],
    ['a', [[-164, -78.6], [-165, -80], [-164, -82], [-164, -84.5], [-163, -85.4], [-166, -87], [-170, -88.4], [0, -90]]],
  ],
  orte: [
    ['Südpol', 0, -90, 'start', 14, -10, 'haupt'],
    ['Framheim', -164, -78.6, 'end', -12, 8, 'haupt'],
    ['Kap Evans', 166.4, -77.6, 'start', 12, 8, 'haupt'],
    ['One Ton Depot', 170, -79.5, 'start', 12, 6],
    ['Beardmore-Gletscher', 170, -84, 'start', 14, 6],
    ['Axel-Heiberg-Gletscher', -163.5, -85, 'end', -14, 6],
    ['Shackletons Umkehr 1909', 162, -88.38, 'start', 14, 6],
  ],
  namen: [
    ['raum', 'Ross-Schelfeis', 360, 505], ['raum', '85° Süd', 360, 298], ['raum', '80° Süd', 360, 538],
    ['ta', 'Amundsen', 40, 430, 'start'], ['ts', 'Scott', 640, 430, 'end'],
  ],
});
