// Karte zu „Vier Nationen, eine Krone“: Schauplätze 1282 bis 1831.
// node scripts/karte-england-britannien-union.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britannien-union-karte.svg',
  titel: 'Schauplätze der Entstehung Großbritanniens',
  skript: 'karte-england-britannien-union.mjs',
  ausschnitt: [-10.8, 49.8, 3.0, 58.8],
  orte: [
    [-4.27, 53.14, 'Caernarfon, Burg 1283'],
    [-3.85, 52.59, 'Machynlleth 1404'],
    [-3.38, 51.75, 'Merthyr Tydfil 1831'],
    [-2.59, 56.56, 'Arbroath 1320'],
    [-3.17, 55.98, 'Leith 1698', 16, -10],
    [-3.19, 55.95, 'Edinburgh 1707', -14, 16],
    [-5.06, 56.68, 'Glencoe 1692'],
    [-5.44, 56.87, 'Glenfinnan 1745', -18, -10],
    [-4.09, 57.48, 'Culloden 1746'],
    [-4.19, 58.32, 'Strathnaver 1814'],
  ],
});
