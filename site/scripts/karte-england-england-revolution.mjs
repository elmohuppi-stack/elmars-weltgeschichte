// Karte zu „Ein König ohne Kopf“: Schauplätze 1637 bis 1690 und der Weg der Flotte von 1688.
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-revolution-karte.svg',
  titel: 'Schauplätze der englischen Revolutionen, 1637 bis 1690',
  skript: 'karte-england-england-revolution.mjs',
  ausschnitt: [-10.8, 49.6, 5.2, 58.2],
  orte: [
    [-3.19, 55.95, 'Edinburgh 1637'],
    [-5.06, 56.68, 'Glencoe 1692'],
    [-2.52, 56.0, 'Dunbar 1650', 14, -8],
    [-1.15, 52.95, 'Nottingham 1642'],
    [-0.99, 52.4, 'Naseby 1645', 14, 6],
    [-2.22, 52.19, 'Worcester 1651'],
    [-0.13, 51.5, 'London 1649'],
    [-3.52, 50.4, 'Torbay 1688'],
    [-6.35, 53.72, 'Drogheda 1649'],
    [-6.46, 52.34, 'Wexford 1649'],
  ],
  wege: [[[4.1, 51.85], [3.0, 51.3], [1.5, 51.0], [-0.5, 50.3], [-2.5, 50.2], [-3.4, 50.38]]],
  wegtext: 'Flotte Wilhelms von Oranien, November 1688',
});
