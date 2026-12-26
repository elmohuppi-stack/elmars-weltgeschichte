/**
 * Einfache Karte ohne Grenzen: Küsten (Natural Earth, gemeinfrei), nummerierte Orte,
 * Legende darunter, wahlweise schematische Wege. Hell und dunkel.
 * Beispiel: karte-amerika.mjs
 */
import { writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';

const NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson';

/**
 *   ausschnitt  [West, Süd, Ost, Nord] in Grad; die Höhe folgt aus der mittleren Breite
 *   orte        [Länge, Breite, Legende, Versatz x?, Versatz y?]
 *   wege        [[[Länge, Breite], …], …]  werden gestrichelt und geglättet gezeichnet
 */
export async function punktkarte({ datei, titel, skript, ausschnitt: [west, sued, ost, nord], orte, wege = [], wegtext, spalten = 2, aufloesung = '50m' }) {
  const land = await laden(`${NE}/ne_${aufloesung}_land.geojson`);
  const B = 720;
  const jeGrad = B / (ost - west);
  const streckung = 1 / Math.cos(((sued + nord) / 2) * (Math.PI / 180));
  const H = Math.round((nord - sued) * jeGrad * streckung);
  const punkt = ([l, b]) => [(l - west) * jeGrad, (nord - b) * jeGrad * streckung];
  const f = (p) => p.map((z) => z.toFixed(1)).join(' ');
  const sichtbar = (r) => r.some(([l]) => l > west - 40 && l < ost + 40) && r.some(([, b]) => b > sued - 20 && b < nord + 20);
  const kueste = land.flatMap((x) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates)).flat()
    .filter(sichtbar)
    .map((r) => {
      let letzter = [-99, -99];
      const p = r.map(punkt).filter((q) => (Math.hypot(q[0] - letzter[0], q[1] - letzter[1]) > 1.3 ? (letzter = q, true) : false));
      return p.length > 2 ? 'M' + p.map(f).join('L') + 'Z' : '';
    }).join('');
  const glatt = (w) => {
    const p = w.map(punkt);
    let d = 'M' + f(p[0]);
    for (let i = 1; i < p.length - 1; i++) d += 'Q' + f(p[i]) + ' ' + f([(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]);
    return d + 'L' + f(p.at(-1));
  };
  const marken = orte.map(([l, b, , dx = 0, dy = 0], i) => {
    const [x, y] = punkt([l, b]);
    const linie = dx || dy ? `<path class="zeiger" d="M${f([x, y])}L${f([x + dx, y + dy])}"/><circle class="ort" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"/>` : '';
    return `${linie}<circle class="punkt" cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="12"/><text class="nr" x="${(x + dx).toFixed(1)}" y="${(y + dy + 5).toFixed(1)}">${i + 1}</text>`;
  }).join('\n');
  const zeilen = Math.ceil(orte.length / spalten);
  const legende = orte.map((o, i) => `<text class="leg" x="${14 + Math.floor(i / zeilen) * (B / spalten)}" y="${H + 30 + (i % zeilen) * 27}">${i + 1}  ${o[2]}</text>`).join('\n');
  const hoehe = H + 22 + zeilen * 27 + (wegtext ? 34 : 0);

  writeFileSync(new URL(`../public/bilder/${datei}`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${hoehe}" width="${B}" height="${hoehe}">
<title>${titel}</title>
<!-- Erzeugt von site/scripts/${skript}. Küsten: Natural Earth. -->
<style>
.grund{fill:#f7f4ec}.meer{fill:#e3ecf0}.land{fill:#f7f4ec;stroke:#8d9ba3;stroke-width:.6}
.weg{fill:none;stroke:#b8432f;stroke-width:3;stroke-dasharray:7 5;stroke-linecap:round}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;fill:#1a2024}
.punkt{fill:#1a2024;stroke:#fff;stroke-width:1.5}.ort{fill:#1a2024}.zeiger{stroke:#1a2024;stroke-width:1.2}
.nr{font-size:15px;font-weight:700;fill:#fff;text-anchor:middle}.leg{font-size:19px;white-space:pre}
@media (prefers-color-scheme:dark){
.grund{fill:#13171a}.meer{fill:#1a252b}.land{fill:#2b3134;stroke:#66757d}.weg{stroke:#f0957f}
text{fill:#f2f4f5}.punkt{fill:#f2f4f5;stroke:#13171a}.ort{fill:#f2f4f5}.zeiger{stroke:#f2f4f5}.nr{fill:#13171a}}
</style>
<rect class="grund" width="${B}" height="${hoehe}"/>
<svg width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
<rect class="meer" width="${B}" height="${H}"/>
<path class="land" d="${kueste}"/>
${wege.map((w) => `<path class="weg" d="${glatt(w)}"/>`).join('\n')}
${marken}
</svg>
${legende}
${wegtext ? `<text class="leg" x="14" y="${hoehe - 14}">- - -  ${wegtext}</text>` : ''}
</svg>
`);
}
