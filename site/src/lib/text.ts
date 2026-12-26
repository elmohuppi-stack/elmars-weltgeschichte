import { Marked } from 'marked';
import type { Artikel } from './artikel.ts';
import { abbildung } from './bild.ts';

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
/** Zwischenüberschrift, auf die Fragen und Stationen zeigen; `kapitel` ist der Titel des umgebenden Kapitels. */
export interface Anker { id: string; titel: string; kapitel: string }

/** Wandelt den sichtbaren Teil eines Artikels in HTML um und sammelt die Kapitel fürs Inhaltsverzeichnis. */
export function lesetext(a: Artikel): { html: string; kapitel: Kapitel[]; minuten: number; anker: Anker[] } {
  const markdown = sichtbaresMarkdown(a.body ?? '');
  const kapitel: Kapitel[] = [];
  const anker: Anker[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const titel = html.replace(/<[^>]+>/g, '');
        if (depth !== 2 && depth !== 3) return `<h${depth}>${html}</h${depth}>\n`;
        const id = depth === 2 ? `kapitel-${kapitel.length + 1}` : `abschnitt-${anker.length + 1}`;
        if (depth === 2) kapitel.push({ id, titel });
        anker.push({ id, titel, kapitel: kapitel.at(-1)?.titel ?? titel });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      paragraph({ tokens }) {
        const [t] = tokens;
        if (tokens.length === 1 && t.type === 'image') return abbildung(t.href, t.text, t.title);
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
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
  return { html, kapitel, minuten: Math.max(1, Math.round(markdown.split(/\s+/).length / 200)), anker };
}
