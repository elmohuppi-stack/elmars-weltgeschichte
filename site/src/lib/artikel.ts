import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';

export type Artikel = CollectionEntry<'artikel'>;

/** Reihenfolge und Titel der Bereiche; der Schlüssel ist der Ordner unter content/. */
export const BEREICHE: Record<string, string> = {
  'epochen/vor-und-fruehgeschichte': 'Vor- und Frühgeschichte',
  'epochen/antike': 'Antike',
  'epochen/mittelalter': 'Mittelalter',
  'epochen/neuzeit': 'Neuzeit',
  querschnitt: 'Querschnitte',
};

export const STATUS = { idee: 'In Planung', entwurf: 'In Arbeit', 'in-pruefung': 'In Prüfung', veroeffentlicht: '' } as const;
export const FASSUNG = { kurz: 'Kurze Fassung', lang: 'Lange Fassung' } as const;

export const link = (a: Artikel) => `/artikel/${a.id}/`;

export function bereich(a: Artikel): string {
  const pfad = a.filePath!.replaceAll('\\', '/').split('content/')[1];
  // Themenordner unterhalb eines Bereichs zählen zu diesem Bereich.
  return Object.keys(BEREICHE).find((ordner) => pfad.startsWith(`${ordner}/`)) ?? '';
}

export async function alleArtikel(): Promise<Artikel[]> {
  const artikel = await getCollection('artikel');
  for (const a of artikel) {
    if (!bereich(a)) throw new Error(`Unbekannter Bereich für ${a.filePath}: in src/lib/artikel.ts ergänzen`);
  }
  return artikel.sort((a, b) => a.data.title.localeCompare(b.data.title, 'de'));
}

export const themaSlug = (thema: string) =>
  thema.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
  return gefunden ? (marked.parse(gefunden.text) as string) : '';
}

export function artikelHtml(a: Artikel): string {
  const markdown = abschnitte(a.body ?? '')
    .filter((s) => !INTERN.includes(s.titel))
    .map((s) => {
      if (s.titel === 'Entwurf') return s.text.replace(/^## (Einstieg|Hauptteil|Schluss)\s*$/gm, '');
      return s.titel ? `## ${s.titel}\n\n${s.text}` : s.text;
    })
    .join('\n\n');
  return marked.parse(markdown) as string;
}
