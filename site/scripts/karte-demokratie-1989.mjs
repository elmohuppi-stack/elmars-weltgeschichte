// node scripts/karte-demokratie-1989.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'demokratie-1989-karte.svg',
  skript: 'karte-demokratie-1989.mjs',
  titel: 'Aufbrüche und Umbrüche von 1974 bis 2004',
  ausschnitt: [-90, -42, 135, 70],
  spalten: 3,
  aufloesung: '110m',
  orte: [
    [-9.14, 38.72, 'Lissabon 1974', -22, 6],
    [-3.7, 40.42, 'Madrid 1977', 6, 24],
    [-58.38, -34.6, 'Buenos Aires 1983'],
    [120.98, 14.6, 'Manila 1986'],
    [126.98, 37.57, 'Seoul 1987', 6, 6],
    [-70.65, -33.45, 'Santiago 1988', -20, 0],
    [116.4, 39.9, 'Peking 1989', -12, -8],
    [21.01, 52.23, 'Warschau 1989', 14, -26],
    [12.37, 51.34, 'Leipzig 1989', -26, -20],
    [14.42, 50.08, 'Prag 1989', -40, 8],
    [26.1, 44.43, 'Bukarest 1989', 22, 16],
    [28.19, -25.75, 'Pretoria 1994'],
    [20.46, 44.82, 'Belgrad 2000', -8, 30],
    [30.52, 50.45, 'Kiew 2004', 30, -10],
  ],
});
