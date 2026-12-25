import { createHash } from 'node:crypto';
import { Marked, type Token, type Tokens } from 'marked';
import { sichtbaresMarkdown } from './text.ts';

/** Diese Kapitel stehen auf der Seite, werden aber nicht vorgelesen. */
const STUMM = /^(Quellen|Literatur|Anmerkungen|Weiterführende)/i;

/** Text ohne Auszeichnung; Fußnotenzeichen wie [1] oder [^1] fallen weg. */
function klartext(tokens: Token[] = []): string {
  return tokens.map((t) => {
    if (t.type === 'image' || t.type === 'html') return '';
    if (t.type === 'br') return ' ';
    if ('tokens' in t && t.tokens) return klartext(t.tokens);
    return 'text' in t ? (t.text as string) : '';
  }).join('').replace(/\[\^?\d+\]/g, '').replace(/\s+/g, ' ').trim();
}

const alsSatz = (s: string) => (/[.!?…:]["“”«»)]*$/.test(s) ? s : `${s}.`);

/** Kapitel des Artikels als Listen von Absätzen. Tabellen, Bilder und Code werden ausgelassen. */
export function sprechtext(titel: string, body: string): string[][] {
  const kapitel: string[][] = [[alsSatz(titel)]];
  let stumm = false;
  const lies = (tokens: Token[]) => {
    for (const t of tokens) {
      if (t.type === 'heading') {
        const text = klartext(t.tokens);
        if (t.depth <= 2) { stumm = STUMM.test(text); if (!stumm) kapitel.push([]); }
        if (!stumm && text) kapitel.at(-1)!.push(alsSatz(text));
      } else if (stumm) continue;
      else if (t.type === 'paragraph') { const text = klartext(t.tokens); if (text) kapitel.at(-1)!.push(text); }
      else if (t.type === 'blockquote') lies((t as Tokens.Blockquote).tokens);
      else if (t.type === 'list') for (const p of (t as Tokens.List).items) { const text = klartext(p.tokens); if (text) kapitel.at(-1)!.push(alsSatz(text)); }
    }
  };
  lies(new Marked().lexer(sichtbaresMarkdown(body)));
  return kapitel.filter((k) => k.length);
}

/** Kennung des gesprochenen Texts; weicht sie ab, ist die Aufnahme veraltet. */
export const textKennung = (titel: string, body: string) =>
  createHash('sha256').update(JSON.stringify(sprechtext(titel, body))).digest('hex').slice(0, 12);
