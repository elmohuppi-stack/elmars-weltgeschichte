#!/usr/bin/env node
/** Zeichnet site/public/bilder/theravada-karte.svg: node scripts/karte-theravada.mjs (in site/) */
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'theravada-karte.svg',
  titel: 'Orte des Theravada in Sri Lanka und auf dem südostasiatischen Festland',
  skript: 'karte-theravada.mjs',
  ausschnitt: [74, 4, 112, 24],
  orte: [
    [80.40, 8.35, 'Anuradhapura', -34, -6],
    [81.00, 7.94, 'Polonnaruwa', 28, -2],
    [80.64, 7.29, 'Kandy', -2, 30],
    [94.86, 21.17, 'Bagan'],
    [96.48, 17.34, 'Pegu (Bago)', -18, -12],
    [97.37, 16.92, 'Thaton', 22, 10],
    [99.70, 17.02, 'Sukhothai', 14, -6],
    [100.57, 14.35, 'Ayutthaya', -12, 14],
    [102.13, 19.89, 'Luang Prabang'],
    [103.87, 13.41, 'Angkor'],
  ],
});
