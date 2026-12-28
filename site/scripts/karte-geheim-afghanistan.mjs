/** Afghanistan und Pakistan zur Zeit des Krieges 1979 bis 1989: Schauplätze. Grenze Afghanistans: Natural Earth (gemeinfrei). */
import { karte, laden } from './kartenwerkzeug.mjs';

const laender = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_admin_0_countries.geojson');
const afghanistan = laender.filter((f) => f.properties.ADMIN === 'Afghanistan');
if (!afghanistan.length) throw new Error('Afghanistan fehlt in den Geodaten');

await karte({
  datei: 'geheim-afghanistan-karte.svg',
  titel: 'Schauplätze des Krieges in Afghanistan: Kabul, Herat, Kandahar, Dschalalabad und Pandschirtal, in Pakistan Peschawar und Karatschi',
  quellen: 'Grenze Afghanistans: Natural Earth.',
  skript: 'karte-geheim-afghanistan.mjs',
  hoehe: 660,
  ausschnitt: [45, 12, 90, 52],
  mitte: [67, 31.6], parallelen: [27, 37], mass: 2500, ursprung: [360, 335],
  gebiet: afghanistan,
  wege: afghanistan.map((f) => ({ geometry: { type: f.geometry.type === 'Polygon' ? 'MultiLineString' : 'MultiLineString', coordinates: f.geometry.type === 'Polygon' ? f.geometry.coordinates : f.geometry.coordinates.flat() } })),
  staedte: [
    ['Kabul', 69.17, 34.53, 'end', -10, 6, 'haupt'],
    ['Herat', 62.2, 34.35, 'start', 8, -8],
    ['Kandahar', 65.71, 31.62, 'start', 8, 6],
    ['Dschalalabad', 70.45, 34.43, 'end', 2, 28],
    ['Peschawar', 71.52, 34.01, 'start', 6, -10],
    ['Pandschirtal', 69.75, 35.35, 'start', 8, -10],
    ['Karatschi', 67.01, 24.86, 'start', 10, 6],
  ],
  gebiete: [['SOWJETUNION', 64.5, 38.5], ['IRAN', 58.8, 31.5], ['AFGHANISTAN', 65.3, 33.4], ['PAKISTAN', 68.8, 28.6]],
  meere: [['Arabisches Meer', 62.8, 24.3]],
});
