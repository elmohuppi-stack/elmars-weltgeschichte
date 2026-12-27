// Karte zu „Die Insel nebenan“: Schauplätze 1169 bis 1998.
// node scripts/karte-england-irland-england.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'irland-england-karte.svg',
  titel: 'Schauplätze der Geschichte Irlands und Englands',
  skript: 'karte-england-irland-england.mjs',
  ausschnitt: [-11.0, 51.2, -4.6, 55.6],
  orte: [
    [-6.93, 52.17, 'Bannow Bay 1169'],
    [-7.25, 52.65, 'Kilkenny 1366'],
    [-6.35, 53.72, 'Drogheda 1649'],
    [-6.46, 52.34, 'Wexford 1649'],
    [-6.42, 53.72, 'Boyne 1690', -18, -12],
    [-7.31, 54.99, 'Derry 1689 und 1972'],
    [-6.65, 54.42, 'Portadown 1641'],
    [-5.93, 54.60, 'Belfast'],
    [-9.0, 52.85, 'Clare 1849'],
    [-9.30, 53.85, 'Mayo, Landliga 1879'],
    [-6.26, 53.35, 'Dublin 1916'],
    [-7.63, 54.34, 'Enniskillen 1987'],
    [-7.30, 54.60, 'Omagh 1998'],
  ],
});
