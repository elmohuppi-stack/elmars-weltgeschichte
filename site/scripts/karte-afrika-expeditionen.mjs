/** Karte zum Artikel afrika-expeditionen: Schauplätze und vier Reisewege, stark vereinfacht. */
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'afrika-expeditionen-karte.svg',
  skript: 'karte-afrika-expeditionen.mjs',
  titel: 'Schauplätze der Forschungsreisen in Afrika im 19. Jahrhundert',
  ausschnitt: [-20, -28, 45, 36],
  aufloesung: '110m',
  orte: [
    [-6.27, 13.44, 'Segu am Niger'],
    [-3.0, 16.77, 'Timbuktu'],
    [13.19, 32.89, 'Tripolis'],
    [13.57, 12.9, 'Kuka am Tschadsee'],
    [13.23, -8.84, 'Luanda'],
    [25.86, -17.92, 'Mosi-oa-Tunya (Victoriafälle)'],
    [39.2, -6.16, 'Sansibar', 14, 6],
    [29.67, -4.91, 'Ujiji am Tanganjikasee'],
    [33.2, 0.42, 'Abfluss des Victoriasees'],
    [30.3, -12.3, 'Chitambo, Livingstones Tod'],
  ],
  wege: [
    // Park 1795 bis 1796: vom Gambia nach Segu
    [[-16.0, 13.5], [-12.5, 14.0], [-10.0, 15.0], [-8.0, 14.2], [-6.27, 13.44]],
    // Barth 1850 bis 1854: Tripolis, Kuka, Timbuktu
    [[13.19, 32.89], [13.0, 26.0], [8.0, 17.0], [13.57, 12.9], [5.0, 13.0], [0.0, 14.5], [-3.0, 16.77]],
    // Livingstone 1853 bis 1856: vom Sambesi nach Luanda und quer zur Ostküste
    [[23.4, -18.1], [22.5, -12.0], [13.23, -8.84], [22.5, -13.0], [25.86, -17.92], [31.0, -16.0], [36.89, -17.88]],
    // Stanley 1874 bis 1877: von der Ostküste zur Kongomündung
    [[38.9, -6.44], [33.0, -3.0], [33.2, 0.42], [29.67, -4.91], [26.2, -4.2], [25.2, 0.5], [21.0, 2.2], [18.0, -1.0], [13.05, -5.85]],
  ],
  wegtext: 'Wege von Park, Barth, Livingstone und Stanley, stark vereinfacht',
});
