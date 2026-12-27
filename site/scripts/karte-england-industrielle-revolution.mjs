// Orte der Industrialisierung in Großbritannien.
import { punktkarte } from './punktkarte.mjs';

punktkarte({
  datei: 'industrielle-revolution-karte.svg',
  titel: 'Orte der Industrialisierung, 1709 bis 1851',
  skript: 'karte-england-industrielle-revolution.mjs',
  ausschnitt: [-7.6, 50.4, 2.4, 56.4],
  orte: [
    [-1.55, 53.09, 'Cromford: Spinnerei 1771'],
    [-2.24, 53.48, 'Manchester: Baumwolle'],
    [-2.98, 53.41, 'Liverpool: Baumwollhafen'],
    [-2.49, 52.63, 'Coalbrookdale: Eisen mit Koks'],
    [-1.90, 52.48, 'Birmingham und Dudley: Dampfmaschinen'],
    [-1.61, 54.98, 'Newcastle: Kohle'],
    [-4.25, 55.86, 'Glasgow: Watts Idee'],
    [-1.55, 53.80, 'Leeds: Flachs und Wolle'],
    [-0.13, 51.51, 'London: Ausstellung 1851'],
  ],
  wege: [[[-2.98, 53.41], [-2.24, 53.48]]],
  wegtext: 'Eisenbahn Liverpool–Manchester, 1830',
});
