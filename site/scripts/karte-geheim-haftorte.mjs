// Karte zum Teil „Die dunkle Seite“: Haftorte des CIA-Programms und der Weg el-Masris.
// Nur Punkte, keine Grenzen. Bei Ländern ohne genannten Ort steht der Punkt für das Land.
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'geheim-haftorte-karte.svg',
  titel: 'Guantánamo, Haftorte der CIA in Europa und Asien und der Weg Khaled el-Masris',
  skript: 'karte-geheim-haftorte.mjs',
  ausschnitt: [-92, -2, 118, 66],
  spalten: 2,
  orte: [
    [-75.15, 19.9, 'Guantánamo (Kuba)'],
    [21.06, 53.62, 'Stare Kiejkuty (Polen)', -38, -6],
    [23.9, 55.3, 'Litauen', 20, -22],
    [25.0, 45.9, 'Rumänien', 34, -6],
    [69.17, 34.53, 'bei Kabul: COBALT'],
    [101.0, 15.0, 'Thailand (nach Berichten)'],
    [21.43, 42.0, 'Mazedonien: el-Masri', 16, 26],
    [20.0, 41.1, 'Albanien: Freilassung', -24, 24],
  ],
  wege: [[[21.43, 42.0], [45, 43], [69.17, 34.53]]],
  wegtext: 'el-Masris Verschleppung (schematisch)',
});
