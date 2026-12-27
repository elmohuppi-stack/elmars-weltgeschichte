// node scripts/karte-england-seemacht.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'england-seemacht-karte.svg',
  skript: 'karte-england-seemacht.mjs',
  titel: 'Schauplätze und Stützpunkte, 1497 bis 1713',
  ausschnitt: [-100, 3, 16, 64],
  aufloesung: '50m',
  orte: [
    [-2.59, 51.45, 'Bristol (Cabot, 1497)', -34, -28],
    [-4.14, 50.37, 'Plymouth', -34, 10],
    [0.53, 51.39, 'Chatham (1667)', 14, -36],
    [1.85, 50.95, 'Calais und Gravelines (1588)', 34, 6],
    [-5.35, 36.14, 'Gibraltar (1704/1713)'],
    [4.25, 39.89, 'Menorca (1713)'],
    [3.06, 36.75, 'Algier'],
    [-55.5, 48.5, 'Neufundland'],
    [-85, 59, 'Hudsonbai (1670)'],
    [-74.0, 40.71, 'New York (1664)'],
    [-76.78, 37.21, 'Jamestown (1607)', -26, -8],
    [-75.7, 35.9, 'Roanoke (1585)', 24, 10],
    [-76.8, 18.0, 'Jamaika (1655)'],
    [-79.6, 9.6, 'Nombre de Dios (1572)'],
  ],
});
