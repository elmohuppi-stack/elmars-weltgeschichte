#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/selbstregierung-dogenwahl.svg (Schema): node scripts/karte-selbstregierung.mjs (in site/)
 * Ablauf nach https://en.wikipedia.org/wiki/Doge_of_Venice (Wahlverfahren seit 1268).
 */
import { writeFileSync } from 'node:fs';

const stufen = [
  ['los', '30', 'Ratsherren werden ausgelost'],
  ['los', '9', 'bleiben nach einem weiteren Los übrig'],
  ['wahl', '40', 'werden von den 9 gewählt'],
  ['los', '12', 'bleiben nach dem Los übrig'],
  ['wahl', '25', 'werden von den 12 gewählt'],
  ['los', '9', 'bleiben nach dem Los übrig'],
  ['wahl', '45', 'werden von den 9 gewählt'],
  ['los', '11', 'bleiben nach dem Los übrig'],
  ['wahl', '41', 'Wahlmänner werden von den 11 gewählt'],
  ['wahl', '1', 'Doge: Die 41 wählen ihn (mind. 25 Stimmen)'],
];
const oben = 112, schritt = 66;
const hoehe = oben + stufen.length * schritt + 20;
const teile = stufen.map(([art, zahl, satz], i) => {
  const y = oben + i * schritt;
  return `<rect class="${art}" x="24" y="${y}" width="672" height="48" rx="8"/>
<text class="art" x="42" y="${y + 31}">${art === 'los' ? 'LOS' : 'WAHL'}</text>
<text class="zahl" x="166" y="${y + 33}" text-anchor="middle">${zahl}</text>
<text x="212" y="${y + 31}">${satz}</text>`
    + (i < stufen.length - 1 ? `\n<path class="pfeil" d="M166 ${y + 50}v9m-5 -1l5 7l5 -7"/>` : '');
}).join('\n');

writeFileSync(new URL('../public/bilder/selbstregierung-dogenwahl.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${hoehe}" width="720" height="${hoehe}">
<title>Die Wahl des Dogen in Venedig seit 1268</title>
<!-- Erzeugt von site/scripts/karte-selbstregierung.mjs -->
<style>
.grund{fill:#f7f4ec}.los{fill:#f1ddd6;stroke:#9a3324;stroke-width:2}.wahl{fill:#dfe9ee;stroke:#48616e;stroke-width:2}
text{font-family:"Archivo Variable",Archivo,"Helvetica Neue",Arial,sans-serif;font-size:20px;fill:#1a2024}
.kopf{font-size:25px;font-weight:700}.art{font-weight:700}.zahl{font-size:27px;font-weight:700}
.pfeil{fill:none;stroke:#5b666d;stroke-width:2}
@media (prefers-color-scheme:dark){.grund{fill:#1d2124}.los{fill:#4a271f;stroke:#f0957f}.wahl{fill:#223540;stroke:#9fb6c2}text{fill:#f2f4f5}.pfeil{stroke:#9aa7ae}}
</style>
<rect class="grund" width="720" height="${hoehe}"/>
<text class="kopf" x="24" y="44">Venedig: zehn Runden bis zum Dogen</text>
<text x="24" y="80">Los und Wahl wechseln sich ab (Verfahren seit 1268)</text>
${teile}
</svg>
`);
