// node scripts/karte-england-britannien-weltkriege.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britannien-weltkriege-karte.svg',
  skript: 'karte-england-britannien-weltkriege.mjs',
  titel: 'Ein Krieg des Weltreichs: Herkunftsländer und Schauplätze 1914 bis 1945',
  ausschnitt: [-130, -48, 180, 70],
  aufloesung: '110m',
  orte: [
    [-0.13, 51.5, 'London (Blitz)', -20, -12],
    [2.7, 50.0, 'Somme und Dünkirchen', 16, 14],
    [-75.7, 45.4, 'Kanada'],
    [149.1, -35.3, 'Australien'],
    [174.8, -41.3, 'Neuseeland'],
    [28.2, -25.7, 'Südafrika'],
    [36.8, -5.0, 'Ostafrika (Träger)'],
    [77.2, 28.6, 'Indien (Soldaten)'],
    [118, 36.5, 'China (Arbeiter)'],
    [44.4, 33.3, 'Irak (Feldzug ab 1914)'],
    [103.8, 1.35, 'Singapur (1942)'],
    [89.5, 23.0, 'Bengalen (Hungersnot)', 12, 14],
  ],
});
