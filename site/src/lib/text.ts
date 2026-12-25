import { Marked } from 'marked';
import type { Artikel } from './artikel.ts';

/** Gerüst aus der Artikelvorlage, das Leser nicht sehen sollen. */
const INTERN = ['Leitfrage', 'Arbeitsthese', 'Möglicher Zuschnitt', 'Prüfpunkte'];

function abschnitte(markdown: string) {
  return markdown.split(/^(?=# )/m).map((teil) => {
    const treffer = teil.match(/^# (.+)\n?/);
    return { titel: treffer?.[1].trim() ?? '', text: treffer ? teil.slice(treffer[0].length).trim() : teil.trim() };
  });
}

export function leitfrage(a: Artikel): string {
  const gefunden = abschnitte(a.body ?? '').find((s) => s.titel === 'Leitfrage');
  return gefunden ? (new Marked().parse(gefunden.text) as string) : '';
}

/** Der Artikel ohne interne Abschnitte, Kapitel auf Ebene 2. */
export function sichtbaresMarkdown(body: string): string {
  return abschnitte(body)
    .filter((s) => !INTERN.includes(s.titel))
    .map((s) => {
      if (s.titel === 'Entwurf') return s.text.replace(/^## (Einstieg|Hauptteil|Schluss)\s*$/gm, '');
      return s.titel ? `## ${s.titel}\n\n${s.text}` : s.text;
    })
    .join('\n\n');
}

/** `titel` ist maskiertes HTML ohne Tags. */
export interface Kapitel { id: string; titel: string }

/** Wandelt den sichtbaren Teil eines Artikels in HTML um und sammelt die Kapitel fürs Inhaltsverzeichnis. */
export function lesetext(a: Artikel): { html: string; kapitel: Kapitel[]; minuten: number } {
  const markdown = sichtbaresMarkdown(a.body ?? '');
  const kapitel: Kapitel[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
        const id = `kapitel-${kapitel.length + 1}`;
        kapitel.push({ id, titel: html.replace(/<[^>]+>/g, '') });
        return `<h2 id="${id}">${html}</h2>\n`;
      },
      table(token) {
        // Breite Tabellen scrollen in sich, nicht die ganze Seite.
        const zelle = (z: (typeof token.header)[number], t: string) => `<${t}>${this.parser.parseInline(z.tokens)}</${t}>`;
        const zeile = (r: typeof token.header, t: string) => `<tr>${r.map((z) => zelle(z, t)).join('')}</tr>`;
        return `<div class="tabelle"><table><thead>${zeile(token.header, 'th')}</thead><tbody>${token.rows.map((r) => zeile(r, 'td')).join('')}</tbody></table></div>`;
      },
    },
  });
  const html = marked.parse(markdown) as string;
  return { html, kapitel, minuten: Math.max(1, Math.round(markdown.split(/\s+/).length / 200)) };
}
