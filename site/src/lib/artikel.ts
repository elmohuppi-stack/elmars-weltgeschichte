import { getCollection, type CollectionEntry } from 'astro:content';
import { BEREICHE, type Bereich } from './struktur';

export type Artikel = CollectionEntry<'artikel'>;

export const STATUS = { idee: 'In Planung', entwurf: 'In Arbeit', 'in-pruefung': 'In Prüfung', veroeffentlicht: '' } as const;
export const FASSUNG = { kurz: 'Kurze Fassung', lang: 'Lange Fassung' } as const;

/** Alle Texte zu einem Gegenstand: Fassungen, Perspektiven und eine optionale Übersicht (index.md). */
export interface Familie {
  id: string;
  titel: string;
  text: string;
  link: string;
  bereich: Bereich;
  uebersicht?: Artikel;
  artikel: Artikel[];
  von?: number;
  bis?: number;
  regionen: string[];
  schlagworte: string[];
  fertig: boolean;
  status: string;
}

export const istFertig = (a: Artikel) => a.data.status === 'veroeffentlicht';
/** Lokal (npm run dev) sind auch Entwürfe lesbar, veröffentlicht nur freigegebene Texte. */
export const istLesbar = (a: Artikel) => istFertig(a) || (import.meta.env.DEV && a.data.status !== 'idee');
export const artikelLink = (a: Artikel) => `/artikel/${a.id}/`;
/** Perspektivtexte zählen als eigene Texte, auch wenn sie kurz sind. */
export const istKurzfassung = (a: Artikel) => a.data.edition === 'kurz' && !a.data.perspective;

const pfad = (a: Artikel) => a.filePath!.replaceAll('\\', '/').split('content/').slice(1).join('content/');

function bereichVon(a: Artikel): Bereich {
  const bereich = BEREICHE.find((b) => pfad(a).startsWith(`${b.ordner}/`));
  if (!bereich) throw new Error(`Unbekannter Ordner für content/${pfad(a)}: in site/src/lib/struktur.ts ergänzen`);
  return bereich;
}

function familienId(a: Artikel): string {
  const ordner = pfad(a).slice(bereichVon(a).ordner.length + 1).split('/').slice(0, -1).at(-1);
  return a.data.topic ?? ordner ?? a.id;
}

const eindeutig = <T,>(liste: T[]) => [...new Set(liste)];
const rang = (a: Artikel) => (a.data.perspective ? 2 : 0) + (a.data.edition === 'lang' ? 1 : 0);

function baueFamilie(id: string, alle: Artikel[]): Familie {
  const uebersicht = alle.find((a) => pfad(a).endsWith('/index.md'));
  const artikel = alle.filter((a) => a !== uebersicht).sort((a, b) => Number(istFertig(b)) - Number(istFertig(a)) || rang(a) - rang(b) || a.data.title.localeCompare(b.data.title, 'de'));
  // Erschienene Texte stehen vorn. Titel und Ziel eines Themas gibt die lange Fassung, nicht die kurze.
  const haupt = uebersicht ?? artikel.find((a) => !istKurzfassung(a) && istFertig(a) === istFertig(artikel[0])) ?? artikel[0];
  const bereiche = eindeutig(alle.map(bereichVon));
  if (bereiche.length > 1) throw new Error(`Thema "${id}" liegt in mehreren Bereichen: ${alle.map(pfad).join(', ')}`);
  const von = alle.flatMap((a) => a.data.von ?? []);
  const bis = alle.flatMap((a) => a.data.bis ?? a.data.von ?? []);
  const reihenfolge = ['veroeffentlicht', 'in-pruefung', 'entwurf', 'idee'] as const;
  return {
    id, uebersicht, artikel, titel: haupt.data.title, text: haupt.data.summary, bereich: bereiche[0],
    // Eine Themenseite für einen einzigen Artikel wäre ein leerer Zwischenschritt; eine Kurzfassung zählt nicht mit.
    link: uebersicht || artikel.filter((a) => !istKurzfassung(a)).length > 1 ? `/thema/${id}/` : artikelLink(haupt),
    von: von.length ? Math.min(...von) : undefined,
    bis: bis.length ? Math.max(...bis) : undefined,
    regionen: eindeutig(alle.flatMap((a) => a.data.region ?? [])),
    schlagworte: eindeutig(alle.flatMap((a) => a.data.topics)),
    fertig: alle.some(istFertig),
    status: STATUS[reihenfolge.find((s) => alle.some((a) => a.data.status === s))!],
  };
}

export const chronologisch = (a: Familie, b: Familie) =>
  (a.von ?? Infinity) - (b.von ?? Infinity) || (a.bis ?? 0) - (b.bis ?? 0) || a.titel.localeCompare(b.titel, 'de');

let speicher: Promise<Familie[]> | undefined;

async function lade(): Promise<Familie[]> {
  const gruppen = Map.groupBy(await getCollection('artikel'), familienId);
  return [...gruppen].map(([id, artikel]) => baueFamilie(id, artikel)).sort(chronologisch);
}

/** Alle Themenfamilien, chronologisch. Im Build nur einmal berechnet. */
export const alleFamilien = () => (import.meta.env.DEV ? lade() : (speicher ??= lade()));

export const schlagwortSlug = (wort: string) =>
  wort.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/[^a-z0-9\u0300-\u036f]+/g, '-').replace(/[\u0300-\u036f]/g, '').replace(/^-|-$/g, '');

/** Verwandt sind Familien mit gemeinsamen Schlagworten, ausdrücklich genannte zuerst. */
export function verwandte(f: Familie, alle: Familie[]): Familie[] {
  const genannt = new Set(f.artikel.flatMap((a) => a.data.related ?? []));
  const punkte = (g: Familie) =>
    (genannt.has(g.id) || g.artikel.some((a) => genannt.has(a.id)) ? 100 : 0) +
    g.schlagworte.filter((s) => f.schlagworte.includes(s)).length * 2 + (g.fertig ? 1 : 0);
  return alle.filter((g) => g !== f && punkte(g) > 1).sort((a, b) => punkte(b) - punkte(a)).slice(0, 4);
}

const zahl = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
function einJahr(j: number, mitZusatz = true): string {
  if (j <= -1_000_000) return `vor ${zahl.format(-j / 1_000_000)} Mio. Jahren`;
  if (j <= -20_000) return `vor ${zahl.format(-j)} Jahren`;
  return j < 0 && mitZusatz ? `${-j} v. Chr.` : `${Math.abs(j)}`;
}

export function zeitraum({ von, bis }: { von?: number; bis?: number }): string {
  if (von === undefined) return '';
  if (bis === undefined || bis === von) return einJahr(von);
  if (von <= -20_000) return `${einJahr(von)} bis ${einJahr(bis)}`;
  if (von < 0 && bis > 0) return `${einJahr(von)} bis ${bis} n. Chr.`;
  return `${einJahr(von, false)}–${einJahr(bis)}`;
}
