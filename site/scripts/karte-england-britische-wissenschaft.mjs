// node scripts/karte-england-britische-wissenschaft.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'britische-wissenschaft-karte.svg',
  skript: 'karte-england-britische-wissenschaft.mjs',
  titel: 'Orte der Forschung, 1600 bis 1900',
  ausschnitt: [-8, 49.8, 3, 58],
  aufloesung: '50m',
  orte: [
    [-3.19, 55.95, 'Edinburgh: Edmonstone und Darwin'],
    [-2.11, 57.15, 'Aberdeen: zwei Universitäten'],
    [-1.90, 52.48, 'Birmingham: Lunar Society'],
    [-2.59, 53.39, 'Warrington: Dissenter-Akademie'],
    [-1.48, 52.92, 'Derby: Joseph Wright'],
    [0.12, 52.20, 'Cambridge: Newton und Maxwell'],
    [-1.26, 51.75, 'Oxford: Boyle und Hooke'],
    [-0.13, 51.51, 'London: Royal Society, Faraday'],
    [-0.62, 52.81, 'Woolsthorpe: Newtons Geburtsort'],
    [-2.93, 50.73, 'Lyme Regis: Mary Anning'],
  ],
});
