// Karte zu „Eroberer, Richter, Barone“: Schauplätze von 1066 bis 1307.
// node scripts/karte-england-normannen.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-normannen-karte.svg',
  titel: 'Schauplätze in England, Wales, Schottland und Nordfrankreich von 1066 bis 1307',
  skript: 'karte-england-normannen.mjs',
  ausschnitt: [-7.2, 49.0, 4.6, 57.2],
  orte: [
    [1.10, 49.44, 'Rouen'],
    [0.49, 50.86, 'Hastings 1066', 18, 22],
    [-0.13, 51.51, 'London', 16, -22],
    [-2.24, 51.86, 'Gloucester 1085', -30, -6],
    [-1.08, 53.96, 'York 1069 und 1190'],
    [1.30, 52.63, 'Norwich 1144', 18, -10],
    [1.08, 51.28, 'Canterbury 1170', 34, 4],
    [-0.57, 51.44, 'Runnymede 1215', -20, 30],
    [-0.54, 53.23, 'Lincoln 1217'],
    [3.21, 50.58, 'Bouvines 1214'],
    [0.01, 50.87, 'Lewes 1264', -12, 34],
    [-1.95, 52.09, 'Evesham 1265', 18, -26],
    [-4.28, 53.14, 'Caernarfon 1284'],
    [-3.43, 56.42, 'Scone', -6, -28],
    [-2.00, 55.77, 'Berwick 1296'],
    [-3.94, 56.12, 'Stirling 1297', -30, 16],
  ],
});
