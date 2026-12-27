// node scripts/karte-england-britannien-sklaverei.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britannien-sklaverei-karte.svg',
  skript: 'karte-england-britannien-sklaverei.mjs',
  titel: 'Der Dreieckshandel: britische Häfen, Westafrika und die Karibik',
  ausschnitt: [-84, -6, 12, 60],
  aufloesung: '110m',
  spalten: 2,
  orte: [
    [-2.99, 53.41, 'Liverpool', -34, -12],
    [-2.59, 51.45, 'Bristol', -38, 14],
    [-0.13, 51.51, 'London', 30, 12],
    [-13.23, 8.48, 'Sierra Leone'],
    [-1.25, 5.1, 'Cape Coast'],
    [-59.6, 13.1, 'Barbados'],
    [-77.86, 18.03, 'Black River (Jamaika)', -8, 22],
    [-72.34, 18.54, 'Saint-Domingue (Haiti)', 18, -18],
    [-58.16, 6.8, 'Demerara'],
  ],
  wege: [
    [[-5, 52], [-17, 35], [-21, 17], [-14, 7], [-2, 4]],
    [[-2, 4], [-25, 3], [-45, 10], [-59, 13], [-68, 15], [-77, 17]],
    [[-77, 18], [-74, 22], [-70, 32], [-45, 42], [-20, 50], [-6, 52]],
  ],
  wegtext: 'Dreiecksfahrt, stark vereinfacht',
});
