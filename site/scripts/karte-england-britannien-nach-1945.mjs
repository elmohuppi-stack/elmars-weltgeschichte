// Schaubild zum Artikel „Die neue Insel“: Industriearbeitsplätze und im Ausland Geborene.
// Aufruf: node scripts/karte-england-britannien-nach-1945.mjs
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// ONS, Workforce Jobs, verarbeitendes Gewerbe, Vereinigtes Königreich, Zeitreihe JWR7, in Tausend
const jobs = [['1979', 6704], ['1983', 5175], ['1990', 4925], ['1997', 4284], ['2010', 2570], ['2016', 2655]];
// ONS, Volkszählungen, England und Wales: Anteil der im Ausland Geborenen in Prozent
const geboren = [['1951', 4.3], ['2011', 13.4], ['2021', 16.8]];

const zahl = (n) => n.toFixed(1).replace('.', ',');
const balken = (daten, y, max, farbe, text) => daten.map(([jahr, wert], i) => {
  const zeile = y + i * 36;
  const laenge = (wert / max) * 500;
  return `<text x="24" y="${zeile + 19}">${jahr}</text>
<rect x="90" y="${zeile}" width="${laenge.toFixed(1)}" height="26" fill="${farbe}"/>
<text x="${(100 + laenge).toFixed(1)}" y="${zeile + 19}">${text(wert)}</text>`;
}).join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500" width="720" height="500" font-family="system-ui, sans-serif" font-size="19" fill="#222">
<title>Industriearbeitsplätze in Großbritannien 1979 bis 2016 und im Ausland Geborene in England und Wales 1951 bis 2021</title>
<rect width="720" height="500" fill="#faf7f0"/>
<text x="24" y="34" font-weight="700">Arbeitsplätze in der Industrie, Millionen</text>
<text x="24" y="58" font-size="16" fill="#555">Verarbeitendes Gewerbe, Vereinigtes Königreich</text>
${balken(jobs, 74, 6704, '#8a4b2a', (w) => zahl(w / 1000))}
<text x="24" y="326" font-weight="700">Im Ausland geboren, Prozent</text>
<text x="24" y="350" font-size="16" fill="#555">Bevölkerung von England und Wales, Volkszählungen</text>
${balken(geboren, 366, 16.8, '#2f5d7c', zahl)}
<text x="24" y="486" font-size="16" fill="#555">Quelle: Office for National Statistics. Ungleiche Zeitabstände.</text>
</svg>
`;

await writeFile(fileURLToPath(new URL('../public/bilder/britannien-nach-1945-karte.svg', import.meta.url)), svg);
