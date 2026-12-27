// node scripts/karte-england-england-bilanz.mjs (in site/)
// Schema: Wirtschaftsleistung je Kopf 1500 bis 1870 in fünf Ländern.
// Zahlen: Broadberry und Fukao, The Cambridge Economic History of the Modern World,
// Band 1, Einleitung, Tabelle i.1 (internationale Dollar von 1990).
import { writeFile } from 'node:fs/promises';

const jahre = [1500, 1600, 1700, 1750, 1800, 1870];
const reihen = [
  { name: 'Großbritannien', klasse: 'a', werte: [1041, 1037, 1513, 1695, 2097, 3657], ly: 0 },
  { name: 'Niederlande', klasse: 'b', werte: [1119, 2049, 1620, 1812, 2008, 2744], ly: 0 },
  { name: 'Frankreich', klasse: 'c', werte: [1063, 1010, 1063, 1052, 1126, 1876], ly: 0 },
  { name: 'Indien', klasse: 'd', werte: [600, 682, 622, 573, 569, 533], ly: -14 },
  { name: 'China', klasse: 'e', werte: [852, 859, 1089, 749, 654, 530], ly: 16 },
];
const x = (j) => 70 + ((j - 1500) / 370) * 470;
const y = (w) => 470 - (w / 4000) * 380;

let s = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="540" viewBox="0 0 720 540" font-family="system-ui, sans-serif">
<style>
.bg{fill:#fbf8f1} .t{fill:#2b2620} .m{fill:#6b6257} .g{stroke:#ddd5c6;stroke-width:1}
.l{fill:none;stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round}
.a{stroke:#b23a2e} .b{stroke:#d07a10} .c{stroke:#2f5f8f} .d{stroke:#4f7a3a} .e{stroke:#7a4f93}
.fa{fill:#b23a2e} .fb{fill:#9a590a} .fc{fill:#2f5f8f} .fd{fill:#4f7a3a} .fe{fill:#7a4f93}
.d{stroke-dasharray:9 6} .c{stroke-dasharray:2 7}
@media (prefers-color-scheme: dark){
.bg{fill:#1f1c18} .t{fill:#efe8da} .m{fill:#b9ae9d} .g{stroke:#433d34}
.a{stroke:#ef7a6d} .b{stroke:#f0a33f} .c{stroke:#7fb0e0} .d{stroke:#98c57f} .e{stroke:#c59ade}
.fa{fill:#ef7a6d} .fb{fill:#f0a33f} .fc{fill:#7fb0e0} .fd{fill:#98c57f} .fe{fill:#c59ade}}
</style>
<rect class="bg" width="720" height="540"/>
<text class="t" x="24" y="34" font-size="23" font-weight="700">Wirtschaftsleistung je Kopf, 1500 bis 1870</text>
<text class="m" x="24" y="62" font-size="18">Schätzungen in internationalen Dollar von 1990</text>
`;
for (let w = 0; w <= 4000; w += 1000) {
  s += `<line class="g" x1="70" x2="540" y1="${y(w)}" y2="${y(w)}"/><text class="m" x="62" y="${y(w) + 6}" font-size="18" text-anchor="end">${w}</text>\n`;
}
for (const j of [1500, 1600, 1700, 1800, 1870]) {
  s += `<text class="m" x="${x(j)}" y="500" font-size="18" text-anchor="middle">${j}</text>\n`;
}
for (const r of reihen) {
  const p = r.werte.map((w, i) => `${x(jahre[i]).toFixed(1)},${y(w).toFixed(1)}`).join(' ');
  s += `<polyline class="l ${r.klasse}" points="${p}"/>\n`;
  s += `<text class="f${r.klasse}" x="550" y="${y(r.werte.at(-1)) + 6 + r.ly}" font-size="19" font-weight="600">${r.name}</text>\n`;
}
s += `<text class="m" x="24" y="527" font-size="18">Werte für 1500, 1600, 1700, 1750, 1800 und 1870</text>
</svg>
`;
await writeFile(new URL('../public/bilder/england-bilanz-schema.svg', import.meta.url), s);
