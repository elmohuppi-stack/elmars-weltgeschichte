// Karte zum Teil „Ein Viertel der Welt“: Häfen, Stützpunkte und Schauplätze.
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britisches-weltreich-karte.svg',
  titel: 'Häfen, Stützpunkte und Schauplätze des britischen Weltreichs zwischen 1783 und 1914',
  skript: 'karte-england-britisches-weltreich.mjs',
  ausschnitt: [-100, -58, 180, 68],
  spalten: 3,
  orte: [
    [-0.1, 51.5, 'London', -16, -16],
    [-5.35, 36.14, 'Gibraltar', -26, 0],
    [14.5, 35.9, 'Malta', 0, -26],
    [32.55, 29.97, 'Suez', 20, -20],
    [45.0, 12.8, 'Aden', 14, -14],
    [18.4, -33.9, 'Kapstadt'],
    [57.5, -20.2, 'Mauritius'],
    [103.8, 1.3, 'Singapur'],
    [114.17, 22.3, 'Hongkong'],
    [151.2, -33.9, 'Sydney'],
    [174.08, -35.27, 'Waitangi'],
    [-59, -51.7, 'Falklandinseln'],
    [-76.6, 17.9, 'Morant Bay'],
  ],
  wege: [
    [[1, 50.5], [-6, 48.5], [-11, 43], [-10, 37], [-5.5, 36], [2, 37.5], [11, 37.5], [19, 34], [31, 32], [32.5, 30], [35, 27], [39, 20], [43.3, 12.7], [52, 13], [70, 9], [80, 5], [95, 6], [99, 4], [104, 1.3], [110, 9], [114.2, 22]],
    [[-11, 43], [-19, 28], [-20, 14], [-10, 0], [5, -18], [15, -33], [20, -36], [35, -32], [57.5, -20.5]],
  ],
  wegtext: 'wichtige Seewege (schematisch)',
});
