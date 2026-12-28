/**
 * Diagramm: Wirtschaftsleistung je Einwohner 1960 bis 1997 (in site/ ausführen).
 * Quelle: Weltbank, Indikator NY.GDP.PCAP.KD (Dollar von 2015), Lizenz CC BY 4.0, abgerufen 2026-12-28.
 */
import { writeFileSync } from 'node:fs';

const reihen = [
  ['Singapur', 'a', [3612,3777,3952,4240,4004,4215,4530,4985,5562,6237,6997,7723,8591,9326,9733,9974,10573,11142,11864,12834,13954,14737,15106,16187,17280,17149,17396,18987,20596,22032,23273,24133,24973,27140,29220,30380,31349,32835]],
  ['Südkorea', 'b', [1038,1077,1088,1153,1229,1286,1405,1498,1657,1856,2001,2171,2287,2583,2784,2955,3294,3645,3987,4270,4140,4378,4676,5228,5713,6106,6741,7535,8367,8878,9673,10619,11177,11837,12817,13924,14894,15682]],
  ['Kongo (Zaire)', 'c', [1303,1132,1337,1370,1301,1278,1326,1276,1292,1373,1331,1373,1339,1410,1415,1310,1208,1187,1089,1056,1046,1040,1005,987,1008,979,994,989,962,920,832,737,637,532,488,471,458,425]],
];

// Logarithmische Hochachse: gleiche Abstände bedeuten gleiche Vervielfachung.
const x = (jahr) => 90 + ((jahr - 1960) / 37) * 600;
const y = (wert) => 500 - (Math.log(wert / 300) / Math.log(40000 / 300)) * 390;
const zahl = (w) => w.toLocaleString('de-DE');

let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 620" width="720" height="620" font-family="system-ui, sans-serif">
<style>
  .bg{fill:#fbf8f2} text{fill:#2b2620;font-size:18px} .t{font-size:22px;font-weight:700} .g{stroke:#d8d0c2;stroke-width:1} .l{fill:none;stroke-width:4;stroke-linejoin:round}
  .a{stroke:#1f6f8b} .b{stroke:#b5541c;stroke-dasharray:14 5} .c{stroke:#4d3a75;stroke-dasharray:4 4}
  @media (prefers-color-scheme: dark){.bg{fill:#1c1a17} text{fill:#ece6da} .g{stroke:#433e35} .a{stroke:#6fc3df} .b{stroke:#f0935a} .c{stroke:#b9a3ea}}
</style>
<rect class="bg" width="720" height="620"/>
<text class="t" x="20" y="34">Wirtschaftsleistung je Einwohner</text>
<text x="20" y="62">Dollar von 2015; gleiche Abstände = gleiche Vervielfachung</text>
`;
for (const w of [500, 1000, 2000, 5000, 10000, 20000]) s += `<line class="g" x1="90" x2="690" y1="${y(w)}" y2="${y(w)}"/><text x="80" y="${y(w) + 6}" text-anchor="end">${zahl(w)}</text>\n`;
for (const j of [1960, 1970, 1980, 1990, 1997]) s += `<line class="g" x1="${x(j)}" x2="${x(j)}" y1="500" y2="508"/><text x="${x(j)}" y="530" text-anchor="middle">${j}</text>\n`;
for (const [, k, werte] of reihen) s += `<polyline class="l ${k}" points="${werte.map((w, i) => `${x(1960 + i).toFixed(1)},${y(w).toFixed(1)}`).join(' ')}"/>\n`;
reihen.forEach(([name, k, werte], i) => {
  const yy = 565 + i * 0, xx = 20 + i * 235;
  s += `<line class="l ${k}" x1="${xx}" x2="${xx + 40}" y1="${yy}" y2="${yy}"/><text x="${xx + 48}" y="${yy + 6}">${name}</text>\n`;
  s += `<text x="${xx + 48}" y="${yy + 32}">1997: ${zahl(werte.at(-1))}</text>\n`;
});
s += '</svg>\n';
writeFileSync('public/bilder/entwicklungsdiktaturen-wirtschaftsleistung.svg', s);
