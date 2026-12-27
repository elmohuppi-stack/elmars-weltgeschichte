/** Ortskarten der Reihe Russland: node scripts/karte-russland.mjs (in site/). Küsten: Natural Earth, gemeinfrei. */
import { punktkarte } from './punktkarte.mjs';
const k = (datei, titel, ausschnitt, orte, wege, wegtext) =>
  punktkarte({ datei, titel, skript: 'karte-russland.mjs', ausschnitt, orte, wege, wegtext });

await k('russland-rus-karte.svg', 'Der Weg von der Ostsee nach Konstantinopel', [12, 38, 52, 63], [
  [32.3, 60.0, 'Ladoga, früher Stützpunkt der Rus'], [31.28, 58.52, 'Nowgorod'], [30.52, 50.45, 'Kiew'],
  [35.1, 47.85, 'Stromschnellen des Dnepr'], [33.5, 44.6, 'Cherson auf der Krim'], [28.98, 41.01, 'Konstantinopel'],
  [28.79, 55.49, 'Polozk'], [40.4, 56.13, 'Wladimir'], [49.0, 55.0, 'Bolgar an der Wolga'],
], [[[30.3, 59.9], [32.3, 60.0], [31.3, 58.5], [30.8, 55.3], [30.5, 50.45], [35.1, 47.85], [32.3, 46.5], [31.5, 45.5], [29.5, 43.5], [28.98, 41.01]]], 'Weg der Händler, schematisch');

await k('russland-moskau-karte.svg', 'Moskau und seine Nachbarn', [20, 42, 66, 66], [
  [37.62, 55.75, 'Moskau'], [31.28, 58.52, 'Nowgorod'], [35.9, 56.86, 'Twer'], [25.28, 54.69, 'Wilna, Litauen'],
  [49.1, 55.8, 'Kasan'], [48.03, 46.35, 'Astrachan'], [46.7, 47.2, 'Sarai, Sitz der Horde (ungefähr)'],
  [34.1, 44.75, 'Krim-Khanat'], [36.0, 54.6, 'Ugra, 1480'], [38.7, 53.7, 'Kulikowo, 1380'],
]);

await k('russland-peter-katharina-karte.svg', 'Kriege und neue Grenzen 1700 bis 1815', [8, 40, 48, 64], [
  [30.31, 59.94, 'Sankt Petersburg'], [28.19, 59.38, 'Narwa, 1700'], [34.55, 49.59, 'Poltawa, 1709'],
  [35.82, 55.52, 'Borodino, 1812'], [37.62, 55.75, 'Moskau'], [21.01, 52.23, 'Warschau'],
  [33.52, 44.6, 'Sewastopol, gegründet 1783'], [32.6, 46.63, 'Cherson'], [31.24, 51.5, 'Baturyn'], [13.4, 52.52, 'Berlin'],
]);

await k('russland-19-jahrhundert-karte.svg', 'Schauplätze des Jahrhunderts', [15, 38, 60, 64], [
  [30.31, 59.94, 'Sankt Petersburg'], [37.62, 55.75, 'Moskau'], [33.52, 44.6, 'Sewastopol, Krimkrieg'],
  [21.01, 52.23, 'Warschau, Aufstände 1830 und 1863'], [30.52, 50.45, 'Kiew, Attentat 1911'],
  [28.83, 47.01, 'Kischinjow, Pogrom 1903'], [49.87, 40.4, 'Baku, Öl'], [37.8, 48.0, 'Donezbecken, Kohle und Stahl'],
  [46.1, 43.1, 'Tschetschenien und Dagestan'],
]);

await k('russland-voelker-karte.svg', 'Völker des Reiches: Orte der Gewalt und der Deportation', [18, 36, 80, 64], [
  [49.1, 55.8, 'Kasan, erobert 1552'], [21.01, 52.23, 'Warschau, 1831 und 1863'], [30.52, 50.45, 'Kiew'],
  [47.5, 42.98, 'Dagestan, Krieg bis 1859'], [45.7, 43.32, 'Grosny, Deportation 1944'], [34.1, 44.95, 'Krim, Deportation 1944'],
  [46.0, 51.5, 'Wolgadeutsche, Deportation 1941'], [32.0, 54.78, 'Katyn, 1940'], [71.4, 51.1, 'Kasachstan, Verbannungsziel'],
]);

await k("russland-seit-1991-karte.svg", "Schauplätze 1991 bis 2012", [18, 38, 60, 62], [
  [37.62, 55.75, "Moskau, 1993"], [45.7, 43.32, "Grosny"], [44.55, 43.19, "Beslan, 2004"], [39.74, 54.63, "Rjasan, 1999"],
  [44.0, 42.22, "Südossetien, 2008"], [19.04, 47.5, "Budapest, 1994"],
]);

await k("russland-krieg-karte.svg", "Krieg gegen die Ukraine: Orte", [20, 43, 42, 56], [
  [30.52, 50.45, "Kiew"], [36.23, 49.99, "Charkiw"], [37.55, 47.1, "Mariupol"], [30.22, 50.55, "Butscha"],
  [34.1, 44.95, "Krim, annektiert 2014"], [37.8, 48.0, "Donezk"], [35.14, 47.84, "Saporischschja"], [37.62, 55.75, "Moskau"],
]);

await k("russland-und-der-westen-karte.svg", "Zwischen NATO und Russland", [8, 42, 45, 68], [
  [21.01, 52.23, "Polen, NATO seit 1999"], [24.75, 59.44, "Estland, seit 2004"], [24.11, 56.95, "Lettland, seit 2004"],
  [25.28, 54.69, "Litauen, seit 2004"], [24.94, 60.17, "Finnland, seit 2023"], [18.07, 59.33, "Schweden, seit 2024"],
  [30.52, 50.45, "Ukraine"], [27.57, 53.9, "Belarus"], [37.62, 55.75, "Moskau"],
]);
