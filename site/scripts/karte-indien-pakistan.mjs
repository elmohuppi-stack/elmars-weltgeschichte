/** Karte ohne Grenzen: Orte zu Indien und den beiden Teilen Pakistans. In site/ ausführen. */
import { readFileSync, writeFileSync } from 'node:fs';
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'kolonialreiche-indien-pakistan-karte.svg', titel: 'Indien und die beiden Landesteile Pakistans', skript: 'karte-indien-pakistan.mjs',
  ausschnitt: [60, 5, 98, 37],
  orte: [
    [67.01, 24.86, 'Karachi (Westpakistan)'],
    [90.41, 23.81, 'Dhaka (Ostpakistan)'],
    [77.21, 28.61, 'Delhi (Indien)'],
    [78.27, 31.54, 'Kalpa (Chini), Indien'],
  ],
});

// Küstenkoordinaten auf ganze Einheiten runden (kleinere Datei)
const ziel = new URL('../public/bilder/kolonialreiche-indien-pakistan-karte.svg', import.meta.url);
writeFileSync(ziel, readFileSync(ziel, 'utf8').replace(/class="land" d="[^"]*"/, (d) => d.replace(/-?\d+\.\d/g, (z) => Math.round(+z))));
