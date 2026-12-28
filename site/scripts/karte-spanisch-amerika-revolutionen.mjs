// node scripts/karte-spanisch-amerika-revolutionen.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'spanisch-amerika-revolutionen-karte.svg',
  skript: 'karte-spanisch-amerika-revolutionen.mjs',
  titel: 'Schauplätze der Unabhängigkeit in Amerika, 1808 bis 1830',
  ausschnitt: [-120, -42, -30, 32],
  spalten: 3,
  orte: [
    [-100.93, 21.16, 'Dolores', -14, -18],
    [-99.13, 19.43, 'Mexiko-Stadt', -16, 22],
    [-72.34, 18.54, 'Port-au-Prince'],
    [-75.5, 10.4, 'Cartagena', -26, -10],
    [-66.9, 10.5, 'Caracas', 6, -22],
    [-63.55, 8.12, 'Angostura', 26, 6],
    [-74.07, 4.71, 'Bogotá', 22, 14],
    [-76.6, 2.44, 'Popayán', -28, 0],
    [-79.9, -2.19, 'Guayaquil', -24, 6],
    [-77.03, -12.05, 'Lima', -22, 4],
    [-74.22, -13.16, 'Ayacucho', 20, 12],
    [-58.38, -34.6, 'Buenos Aires', 22, 8],
    [-43.2, -22.9, 'Rio de Janeiro'],
  ],
});
