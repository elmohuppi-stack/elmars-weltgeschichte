// Karte zu „Unter britischer Herrschaft“: Schauplätze in Indien, 1757 bis 1905.
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britisch-indien-karte.svg',
  titel: 'Indien unter britischer Herrschaft: Orte dieser Erzählung',
  skript: 'karte-england-britisch-indien.mjs',
  ausschnitt: [64, 6.5, 98, 35.5],
  orte: [
    [88.36, 22.57, 'Kalkutta 1784'],
    [88.25, 23.8, 'Plassey 1757'],
    [90.4, 23.72, 'Dhaka (Musselin)', 8, 14],
    [80.27, 13.08, 'Madras 1877'],
    [72.88, 19.08, 'Bombay 1853'],
    [73.86, 18.52, 'Poona 1875', 10, 12],
    [77.21, 28.66, 'Delhi 1857', -48, 2],
    [77.71, 28.98, 'Meerut 1857'],
    [80.35, 26.45, 'Kanpur 1857'],
    [78.57, 25.45, 'Jhansi 1858'],
    [76.69, 12.42, 'Seringapatam 1799', -70, 8],
    [74.34, 31.55, 'Lahore 1849'],
    [96.15, 16.8, 'Rangun 1862', -90, 4],
  ],
});
