// Karte zu „Wer waren die Ersten?“: Fundorte und Schauplätze, dazu der Verlauf des Hadrianswalls.
// node scripts/karte-england-anfaenge.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-anfaenge-karte.svg',
  titel: 'Fundorte und Schauplätze von den ersten Menschen bis zum Königreich England',
  skript: 'karte-england-anfaenge.mjs',
  ausschnitt: [-8.8, 49.7, 4.2, 57.0],
  orte: [
    [1.53, 52.82, 'Happisburgh: Fußspuren', 20, -10],
    [-2.77, 51.28, 'Cheddar: Skelett', -34, 4],
    [-1.83, 51.18, 'Stonehenge', 8, 30],
    [-2.36, 51.38, 'Bath: Fluchtafeln', -6, -30],
    [-2.36, 54.99, 'Vindolanda', -8, -30],
    [-6.40, 56.33, 'Iona: Kloster'],
    [1.34, 52.09, 'Sutton Hoo: Grabschiff', 26, 10],
    [1.08, 51.28, 'Canterbury 597', 16, 20],
    [-0.61, 54.49, 'Whitby 664', 20, -6],
    [-1.80, 55.67, 'Lindisfarne 793', 18, -10],
    [-2.13, 51.27, 'Edington 878', -30, 38],
    [-1.55, 52.84, 'Repton: Winterlager 873', -26, -6],
    [-1.08, 53.96, 'York (Jorvik)'],
    [-2.93, 53.33, 'Brunanburh 937?', -28, -4],
  ],
  wege: [[[-3.21, 54.95], [-2.94, 54.89], [-2.6, 54.99], [-2.36, 55.01], [-2.0, 55.02], [-1.6, 54.98], [-1.5, 54.99]]],
  wegtext: 'Hadrianswall, ab 122',
});
