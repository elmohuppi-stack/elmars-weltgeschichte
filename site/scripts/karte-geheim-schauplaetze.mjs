// Übersichtskarte zur Bilanz der Reihe „Im Verborgenen“: Länder, in denen die erzählten Eingriffe spielen.
// Nur Punkte, keine Grenzen; die Punkte liegen auf den Hauptstädten (Kuba: Schweinebucht).
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'geheim-schauplaetze-karte.svg',
  titel: 'Schauplätze verdeckter Eingriffe, die in der Bilanz vorkommen, 1948 bis 2026',
  skript: 'karte-geheim-schauplaetze.mjs',
  ausschnitt: [-118, -52, 142, 68],
  spalten: 3,
  orte: [
    [12.5, 41.9, 'Italien 1948', -34, 4],
    [19.8, 41.33, 'Albanien ab 1949', -10, 30],
    [51.39, 35.7, 'Iran 1953'],
    [-90.5, 14.63, 'Guatemala 1954', -22, -8],
    [15.3, -4.33, 'Kongo 1960'],
    [-81.2, 22.1, 'Kuba 1961', 4, -20],
    [102.6, 17.97, 'Laos'],
    [106.8, -6.2, 'Indonesien 1965'],
    [-70.65, -33.45, 'Chile 1973'],
    [69.17, 34.53, 'Afghanistan'],
    [21.0, 52.23, 'Polen 1980er', 0, -28],
    [-86.3, 12.13, 'Nicaragua', -8, 24],
    [20.46, 44.8, 'Serbien 2000', 28, -4],
    [-66.9, 10.5, 'Venezuela 2026', 24, 2],
  ],
});
