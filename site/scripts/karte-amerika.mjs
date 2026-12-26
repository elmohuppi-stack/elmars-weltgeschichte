// node scripts/karte-amerika.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'amerika-karte-orte.svg',
  skript: 'karte-amerika.mjs',
  titel: 'Orte und Zentren des alten Amerika',
  ausschnitt: [-150, -56, -20, 52],
  orte: [
    [-91.4, 32.6, 'Poverty Point'],
    [-107.96, 36.06, 'Chaco Canyon'],
    [-90.06, 38.66, 'Cahokia', 18, -18],
    [-94.76, 17.75, 'San Lorenzo (Olmeken)', 14, 26],
    [-96.77, 17.04, 'Monte Albán', -16, 22],
    [-98.84, 19.69, 'Teotihuacán', 24, -22],
    [-99.13, 19.43, 'Tenochtitlán', -26, -10],
    [-89.62, 17.22, 'Tikal (Maya)', 24, -10],
    [-77.18, -9.59, 'Chavín de Huántar', 30, -12],
    [-77.52, -10.89, 'Caral', -28, 0],
    [-68.67, -16.55, 'Tiwanaku', 30, 6],
    [-71.97, -13.52, 'Cusco (Inka)', 28, -16],
  ],
});
