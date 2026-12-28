/** Karte: Orte des Aufstands in der Vendée 1793, mit der Loire (Natural Earth, gemeinfrei). In site/ ausführen. */
import { readFileSync, writeFileSync } from 'node:fs';
import { laden } from './kartenwerkzeug.mjs';
import { punktkarte } from './punktkarte.mjs';

const ausschnitt = [-4.8, 45.9, 1.2, 48.4];
const datei = 'vendee-aufstand-karte.svg';
await punktkarte({
  datei, titel: 'Orte des Aufstands in der Vendée 1793', skript: 'karte-vendee.mjs', ausschnitt, aufloesung: '50m',
  orte: [
    [-1.823, 46.993, 'Machecoul', -26, 20],
    [-1.014, 47.362, 'Saint-Florent-le-Vieil', 18, -30],
    [-1.554, 47.218, 'Nantes', -20, -28],
  ],
});

// Loire ergänzen
const fluesse = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_10m_rivers_lake_centerlines.geojson');
const [west, sued, ost, nord] = ausschnitt;
const jeGrad = 720 / (ost - west);
const streckung = 1 / Math.cos(((sued + nord) / 2) * (Math.PI / 180));
const d = fluesse.filter((x) => x.properties.name === 'Loire')
  .flatMap((x) => (x.geometry.type === 'LineString' ? [x.geometry.coordinates] : x.geometry.coordinates))
  .map((l) => 'M' + l.map(([a, b]) => `${((a - west) * jeGrad).toFixed(1)} ${((nord - b) * jeGrad * streckung).toFixed(1)}`).join('L')).join('');
if (!d) throw new Error('Loire nicht gefunden');
const ziel = new URL(`../public/bilder/${datei}`, import.meta.url);
const namen = [['Loire', -0.3, 47.5], ['Atlantik', -3.9, 46.6], ['Bretagne', -3.2, 48.1], ['Gebiet südlich der Loire', -0.9, 46.6]]
  .map(([n, a, b]) => `<text class="leg" text-anchor="middle" x="${((a - west) * jeGrad).toFixed(1)}" y="${((nord - b) * jeGrad * streckung).toFixed(1)}">${n}</text>`).join('');
writeFileSync(ziel, readFileSync(ziel, 'utf8').replace(/class="land" d="[^"]*"/, (p) => p.replace(/-?\d+\.\d/g, (z) => Math.round(+z))).replace('<circle', `<path fill="none" stroke="#4d8fb3" stroke-width="2.5" d="${d}"/>${namen}\n<circle`));
