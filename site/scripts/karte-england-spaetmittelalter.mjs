// node scripts/karte-england-spaetmittelalter.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-spaetmittelalter-karte.svg',
  skript: 'karte-england-spaetmittelalter.mjs',
  titel: 'Schauplätze in England und Frankreich, 1346 bis 1485',
  ausschnitt: [-7, 43.8, 6.5, 55],
  orte: [
    [-2.45, 50.61, 'Melcombe (1348)'],
    [-0.13, 51.51, 'London (1381)'],
    [-0.34, 51.75, 'St Albans (1455)', -14, -30],
    [-0.69, 54.07, 'Wharram Percy', 30, -12],
    [-1.26, 53.85, 'Towton (1461)', -30, -8],
    [-1.41, 52.6, 'Bosworth (1485)', -28, -6],
    [1.89, 50.26, 'Crécy (1346)', 28, -4],
    [2.14, 50.46, 'Agincourt (1415)', 30, -34],
    [1.85, 50.95, 'Calais', 24, -26],
    [0.34, 46.58, 'Poitiers (1356)'],
    [1.91, 47.9, 'Orléans (1429)'],
    [1.1, 49.44, 'Rouen (1431)'],
    [-0.04, 44.86, 'Castillon (1453)', 30, 8],
    [-0.58, 44.84, 'Bordeaux', -30, -8],
  ],
});
