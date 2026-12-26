// Die Sprachausgabe verspricht sich bei Ziffern („3200“ klang wie „300-200“), deshalb werden Zahlen ab 100 ausgeschrieben.
const EINER = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf',
  'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZEHNER = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

function teil(n: number): string {
  if (n < 20) return EINER[n];
  if (n < 100) return (n % 10 ? `${EINER[n % 10]}und` : '') + ZEHNER[Math.floor(n / 10)];
  if (n < 1000) return `${EINER[Math.floor(n / 100)]}hundert${teil(n % 100)}`;
  if (n < 1_000_000) return `${teil(Math.floor(n / 1000))}tausend${teil(n % 1000)}`;
  const [wert, eins, viele] = n < 1e9 ? [1e6, 'eine Million', 'Millionen'] : [1e9, 'eine Milliarde', 'Milliarden'];
  const k = Math.floor(n / wert);
  return `${k === 1 ? eins : `${teil(k)} ${viele}`} ${teil(n % wert)}`.trim();
}

/** Zahlwort; „eins“ am Ende, wie man es allein spricht. */
export const zahlwort = (n: number) => (n === 0 ? 'null' : teil(n).replace(/ein$/, 'eins'));
/** Jahre von 1100 bis 1999 heißen „neunzehnhundert…“. */
const jahr = (n: number) => (n >= 1100 && n < 2000 ? `${EINER[Math.floor(n / 100)]}hundert${n % 100 ? zahlwort(n % 100) : ''}` : zahlwort(n));

export const zahlenSprechen = (text: string) => text
  .replace(/(\d)\s*[–—]\s*(?=\d)/g, '$1 bis ')
  // Dezimalzahlen wie 3,3 bleiben stehen.
  .replace(/(?<![\d.,])(\d{1,3}(?:\.\d{3})+|\d+)(?![\d]|[.,]\d)/g, (ganz, ziffern: string) => {
    const n = Number(ziffern.replaceAll('.', ''));
    if (n < 100 || n >= 1e12) return ganz;
    return /^\d{4}$/.test(ziffern) ? jahr(n) : zahlwort(n);
  });
