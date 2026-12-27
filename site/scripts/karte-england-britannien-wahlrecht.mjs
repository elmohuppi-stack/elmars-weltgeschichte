// node scripts/karte-england-britannien-wahlrecht.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britannien-wahlrecht-karte.svg',
  skript: 'karte-england-britannien-wahlrecht.mjs',
  titel: 'Vor 1832: große Städte ohne Sitz und fast leere Wahlorte',
  ausschnitt: [-6.2, 49.9, 2.4, 54.6],
  spalten: 2,
  orte: [
    [-2.24, 53.48, 'Manchester: kein Sitz', -40, -4],
    [-1.55, 53.80, 'Leeds: kein Sitz', 14, -24],
    [-1.47, 53.38, 'Sheffield: kein Sitz', 34, 8],
    [-1.90, 52.48, 'Birmingham: kein Sitz'],
    [-1.805, 51.093, 'Old Sarum: unbewohnt, 2 Sitze'],
    [1.63, 52.28, 'Dunwich: 32 Wähler, 2 Sitze'],
    [-0.13, 51.51, 'London: das Unterhaus', 16, -20],
  ],
});
