// Wege des Buddhismus zwischen Indien und China (schematisch).
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'buddhismus-in-china-wege.svg',
  titel: 'Wege zwischen Indien und China',
  skript: 'karte-buddhismus-in-china.mjs',
  ausschnitt: [65, -11, 125, 47],
  orte: [
    [112.45, 34.62, 'Luoyang'],
    [108.94, 34.34, 'Chang’an'],
    [94.66, 40.14, 'Dunhuang'],
    [89.19, 42.95, 'Turfan'],
    [82.96, 41.72, 'Kucha'],
    [79.93, 37.11, 'Khotan'],
    [85.44, 25.14, 'Nalanda'],
    [80.6, 7.9, 'Sri Lanka'],
    [110.0, -7.3, 'Java'],
    [120.4, 36.1, 'Shandong'],
  ],
  wege: [
    // Nordrand des Tarimbeckens
    [[112.45, 34.62], [108.94, 34.34], [103.8, 36.1], [94.66, 40.14], [93.5, 42.8], [89.19, 42.95], [82.96, 41.72], [76, 39.47], [73.5, 36.3], [71.6, 34], [77, 29], [85.44, 25.14]],
    // Südrand
    [[94.66, 40.14], [88.2, 39], [79.93, 37.11], [76.5, 36.8], [73.5, 36.3]],
    // Seeweg
    [[85.44, 25.14], [88, 21.8], [85, 16], [81.5, 8.5], [82, 5.5], [95, 6.5], [101, 2], [105, -3], [107, -5.5], [110, -6.3], [109, -3], [110, 4], [114, 14], [119, 22], [123, 29], [121, 36]],
  ],
  wegtext: 'Karawanen- und Seewege, stark vereinfacht',
  spalten: 2,
  aufloesung: '50m',
});
