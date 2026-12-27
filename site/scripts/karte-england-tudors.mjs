// node scripts/karte-england-tudors.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-tudors-karte.svg',
  skript: 'karte-england-tudors.mjs',
  titel: 'Schauplätze der Glaubenskämpfe, 1534 bis 1588',
  ausschnitt: [-6.2, 49.7, 3, 55.6],
  orte: [
    [-3.92, 50.76, 'Sampford Courtenay (1549)', 4, -30],
    [-3.53, 50.72, 'Exeter (1549)', 30, 8],
    [-3.56, 51.04, 'Morebath', 24, -24],
    [-0.13, 51.51, 'London'],
    [-1.26, 51.75, 'Oxford (1555/56)'],
    [1.3, 52.63, 'Norwich (1549)'],
    [-1.13, 53.52, 'Doncaster (1536)'],
    [-1.08, 53.96, 'York'],
    [-1.58, 54.77, 'Durham (1569)'],
    [-0.44, 52.52, 'Fotheringhay (1587)'],
    [0.36, 51.46, 'Tilbury (1588)', 34, 18],
    [2.13, 50.99, 'Gravelines (1588)'],
    [-2.72, 51.15, 'Glastonbury (1539)'],
  ],
});
