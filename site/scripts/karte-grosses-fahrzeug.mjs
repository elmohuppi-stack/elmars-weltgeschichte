#!/usr/bin/env node
/** Zeichnet site/public/bilder/grosses-fahrzeug-karte.svg: node scripts/karte-grosses-fahrzeug.mjs (in site/) */
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'grosses-fahrzeug-karte.svg',
  titel: 'Orte des Buddhismus im Norden Indiens, die der Artikel nennt',
  skript: 'karte-grosses-fahrzeug.mjs',
  ausschnitt: [66, 19, 93, 36],
  orte: [
    [71.6, 34.0, 'Peschawar (Gandhara)'],
    [77.67, 27.50, 'Mathura'],
    [81.39, 25.33, 'Kaushambi'],
    [85.13, 25.99, 'Vaishali', 2, -26],
    [85.14, 25.61, 'Pataliputra (Patna)', -30, -8],
    [85.44, 25.14, 'Nalanda', -2, 36],
    [85.52, 25.20, 'Odantapuri', 30, 26],
    [84.99, 24.70, 'Bodh Gaya', -34, 20],
    [87.28, 25.32, 'Vikramashila', 32, 0],
  ],
});
