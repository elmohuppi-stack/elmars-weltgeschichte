import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';

const maskiert = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Breite und Höhe aus JPEG, PNG oder SVG, damit die Seite beim Laden nicht springt. */
function masse(daten: Buffer): [number, number] | undefined {
  if (daten.readUInt16BE(0) === 0xffd8) {
    for (let i = 2; i < daten.length - 9; i += 2 + daten.readUInt16BE(i + 2)) {
      const marke = daten[i + 1];
      if (marke >= 0xc0 && marke <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marke)) return [daten.readUInt16BE(i + 7), daten.readUInt16BE(i + 5)];
    }
  }
  if (daten.toString('latin1', 1, 4) === 'PNG') return [daten.readUInt32BE(16), daten.readUInt32BE(20)];
  const svg = daten.toString('utf8', 0, 600).match(/<svg[^>]* width="(\d+)" height="(\d+)"/);
  return svg ? [Number(svg[1]), Number(svg[2])] : undefined;
}

/**
 * Bild als Abbildung: `![Beschreibung](/bilder/datei.jpg "Unterschrift | Nachweis")`.
 * Unterschrift und Nachweis dürfen Markdown enthalten. Fehlt etwas, bricht der Build ab.
 */
export function abbildung(href: string, beschreibung: string, titel: string | null | undefined): string {
  const fehler = (was: string) => new Error(`Bild ${href}: ${was}`);
  if (!href.startsWith('/bilder/')) throw fehler('muss unter site/public/bilder/ liegen');
  const datei = join(process.cwd(), 'public', href);
  if (!existsSync(datei)) throw fehler('Datei fehlt');
  if (!beschreibung.trim()) throw fehler('Beschreibung in den eckigen Klammern fehlt');
  const [unterschrift, nachweis] = (titel ?? '').split(' | ');
  if (!nachweis) throw fehler('Nachweis fehlt, erwartet "Unterschrift | Nachweis"');
  const groesse = masse(readFileSync(datei));
  if (!groesse) throw fehler('Breite und Höhe nicht lesbar');
  const zeile = (s: string) => new Marked().parseInline(s) as string;
  const [breite, hoehe] = groesse;
  return `<figure class="abbildung${hoehe > breite ? ' hoch' : ''}"><a href="${href}" title="Bild vergrößern"><img src="${href}" alt="${maskiert(beschreibung)}" width="${breite}" height="${hoehe}" loading="lazy" decoding="async"></a>`
    + `<figcaption>${zeile(unterschrift)} <span class="nachweis">${zeile(nachweis)}</span></figcaption></figure>\n`;
}
