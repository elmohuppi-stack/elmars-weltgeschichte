// node scripts/karte-england-brexit-und-union.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'brexit-und-union-karte.svg',
  skript: 'karte-england-brexit-und-union.mjs',
  titel: 'EU-Referendum 2016: Ergebnis in den vier Landesteilen',
  ausschnitt: [-16, 49.6, 7.6, 59.4],
  spalten: 1,
  orte: [
    [-1.5, 52.6, 'England: 53,4 % für den Austritt'],
    [-3.7, 52.3, 'Wales: 52,5 % für den Austritt'],
    [-4.2, 56.6, 'Schottland: 62,0 % für den Verbleib'],
    [-6.7, 54.6, 'Nordirland: 55,8 % für den Verbleib'],
  ],
});
