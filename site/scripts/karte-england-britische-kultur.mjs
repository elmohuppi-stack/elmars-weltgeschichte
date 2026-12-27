// node scripts/karte-england-britische-kultur.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';
await punktkarte({
  datei: 'britische-kultur-karte.svg',
  skript: 'karte-england-britische-kultur.mjs',
  titel: 'Orte der britischen Kulturgeschichte: von London nach Hamburg, New York, Kalkutta und aus der Karibik zurück',
  ausschnitt: [-95, -2, 100, 66],
  orte: [
    [-0.1, 51.5, 'London: Globe, BBC', 8, 34],
    [-2.98, 53.4, 'Liverpool: die Beatles', -24, -26],
    [10, 53.55, 'Hamburg: Beatles ab 1960', 22, -24],
    [8.68, 50.11, 'Frankfurt: Goethe 1771', 40, 14],
    [-74, 40.7, 'New York: Ed Sullivan 1964'],
    [-61.5, 10.65, 'Trinidad: James, Calypso'],
    [-76.8, 18, 'Kingston: Sound Systems', -12, -6],
    [88.36, 22.57, 'Kalkutta: Macaulay 1835'],
  ],
  wege: [
    [[-61.5, 10.65], [-35, 33], [0.4, 51.45]],
    [[-2.98, 53.4], [-35, 52], [-74, 40.7]],
    [[-0.1, 51.5], [30, 38], [60, 22], [88.36, 22.57]],
  ],
  wegtext: 'Wege von Menschen und Werken, schematisch',
});
