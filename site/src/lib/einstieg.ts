/** Daten für Startseite, Zeitachse und Fragen. */
import aufnahmen from '../daten/audio.json';
import { alleFamilien, artikelLink, istFertig, zeitraum, type Artikel, type Familie } from './artikel';
import { BEREICHSFARBE, EPOCHEN, QUERSCHNITT } from './struktur';
import { inReihe, reiheLink, rubrik } from './religionen';
import { lesetext } from './text';

const HEUTE = new Date().getFullYear();
/** Abstand zur Gegenwart in Jahren (es gibt kein Jahr 0). */
export const jahreHer = (jahr: number) => HEUTE - jahr - (jahr < 0 ? 1 : 0);

const ohneTags = (html: string) => html.replace(/<[^>]+>/g, '');
const farbe = (f: Familie, a?: Artikel) => {
  const r = inReihe(f.id);
  return a?.data.farbe ?? (r ? rubrik(r.reihe).farbe : BEREICHSFARBE[f.bereich.slug]);
};

/** Marke für Artikel einer Reihe. */
function marke(f: Familie) {
  const r = inReihe(f.id);
  return r && { text: `${r.reihe.titel} · Teil ${r.nr} von ${r.anzahl}`, link: reiheLink(r.reihe) };
}
const fertige = async () => (await alleFamilien()).flatMap((f) => f.artikel.filter(istFertig).map((a) => ({ f, a })));

/** Ziel einer Frage oder Station. Fehlt die Überschrift, bricht der Build ab. */
function ziel(a: Artikel, abschnitt: string) {
  const treffer = lesetext(a).anker.find((x) => x.titel.toLowerCase().includes(abschnitt.toLowerCase()));
  if (!treffer) throw new Error(`${a.id}: keine Überschrift mit "${abschnitt}"`);
  return { href: `${artikelLink(a)}#${treffer.id}`, nummer: treffer.kapitel.match(/^(\d+)\./)?.[1] };
}

/** Was sich zwischen kurzer und langer Fassung unterscheidet. */
export interface Fassung {
  id: string; titel: string; text: string; link: string;
  minuten?: number; hoerminuten?: number; kapitel: { nr?: string; titel: string; href: string }[];
}

/** Ein Eintrag je Gegenstand: die lange Fassung, dazu `kurz`, falls erschienen. */
export interface Eintrag extends Fassung {
  zeit: string; farbe: string; fertig: boolean; status: string;
  kurz?: Fassung;
  reihe?: { text: string; link: string };
  /** Nur die Kurzfassung ist erschienen; dann stehen ihre Angaben im Eintrag selbst. */
  nurKurz?: boolean;
  neu: number; von?: number; bis?: number; suchtext: string;
  themen: string[]; epochen: string[]; regionen: string[]; arten: string[];
}

const GRENZEN = [-Infinity, -3000, 500, 1500, Infinity];
/** Jede Epoche, die die Zeitspanne berührt; ohne Jahre gilt der Ordner. */
function epochen(von: number | undefined, bis: number | undefined, f: Familie): string[] {
  if (von === undefined) return EPOCHEN.filter((e) => e === f.bereich).map((e) => e.titel);
  return EPOCHEN.filter((_, i) => von < GRENZEN[i + 1] && (bis ?? von) > GRENZEN[i]).map((e) => e.titel);
}

function filter(f: Familie, artikel: Artikel[], von?: number, bis?: number) {
  const alle = (werte: string[]) => [...new Set(werte)];
  return {
    themen: alle(artikel.flatMap((a) => a.data.themen)),
    // Querschnitte stehen neben den Epochen als eigener Zeitfilter, mit und ohne Jahreszahlen.
    epochen: [...epochen(von, bis, f), ...(f.bereich === QUERSCHNITT ? [QUERSCHNITT.titel] : [])],
    regionen: alle(artikel.flatMap((a) => a.data.region ?? [])),
    arten: alle(artikel.flatMap((a) => a.data.art ?? [])),
  };
}

const istKurz = (a: Artikel) => a.data.edition === 'kurz';

function fassung(a: Artikel) {
  const { kapitel, minuten, anker } = lesetext(a);
  const audio = (aufnahmen as Record<string, { sekunden: number }>)[a.id];
  const inhalt = kapitel
    .filter((k) => k.titel !== a.data.title && !/^(Quellen|Literatur|Weiterführende)/i.test(k.titel))
    .map((k) => {
      const [, nr, titel] = k.titel.match(/^(?:(\d+)\.\s*)?(.*)$/)!;
      return { nr, titel, href: `${artikelLink(a)}#${k.id}` };
    });
  return {
    angaben: { id: a.id, titel: a.data.title, text: a.data.summary, link: artikelLink(a), minuten,
      hoerminuten: audio && Math.max(1, Math.round(audio.sekunden / 60)), kapitel: inhalt } satisfies Fassung,
    neu: (a.data.erschienen ?? a.data.updated)?.getTime() ?? 0,
    woerter: [a.data.title, a.data.summary, ...a.data.topics, ...a.data.themen, ...(a.data.region ?? []), ...anker.map((k) => ohneTags(k.titel))],
  };
}

/** Jeder erschienene Artikel, Kurz- und Langfassung zusammen; dazu Themen, von denen noch nichts erschienen ist. */
export async function eintraege(): Promise<Eintrag[]> {
  const liste = (await alleFamilien()).flatMap((f): Eintrag[] => {
    const erschienen = f.artikel.filter(istFertig);
    if (!erschienen.length) {
      return [{ id: f.id, titel: f.titel, text: f.text, link: f.link, zeit: zeitraum(f) || f.bereich.zeitraum, farbe: farbe(f, f.artikel[0]), reihe: marke(f), fertig: false,
        status: f.status, kapitel: [], neu: 0, von: f.von, bis: f.bis, ...filter(f, f.artikel, f.von, f.bis),
        suchtext: [f.titel, f.text, ...f.schlagworte, ...f.regionen, ...f.artikel.flatMap((a) => a.data.themen)].join(' ').toLowerCase() }];
    }
    /** Die andere Länge desselben Blickwinkels. */
    const partner = (a: Artikel) => erschienen.find((b) => istKurz(b) !== istKurz(a) && b.data.perspective === a.data.perspective);
    return erschienen.filter((a) => !(istKurz(a) && partner(a))).map((a) => {
      const haupt = fassung(a);
      const k = istKurz(a) ? undefined : partner(a);
      const kurz = k && fassung(k);
      return {
        ...haupt.angaben, kurz: istKurz(a) ? haupt.angaben : kurz?.angaben, nurKurz: istKurz(a),
        zeit: a.data.zeit ?? zeitraum(a.data), farbe: farbe(f, a), reihe: marke(f), fertig: true, status: '',
        neu: Math.max(haupt.neu, kurz?.neu ?? 0), von: a.data.von, bis: a.data.bis ?? a.data.von,
        ...filter(f, [a], a.data.von, a.data.bis),
        suchtext: [...new Set([...haupt.woerter, ...(kurz?.woerter ?? [])])].join(' ').toLowerCase(),
      };
    });
  });
  return liste.sort((a, b) => Number(b.fertig) - Number(a.fertig) || b.neu - a.neu || a.titel.localeCompare(b.titel, 'de'));
}

/** Reihum aus allen Artikeln, damit sich die Themen mischen. */
export async function fragen() {
  const jeArtikel = (await fertige()).filter(({ a }) => a.data.fragen?.length).map(({ f, a }) =>
    a.data.fragen!.map((q) => ({ ...q, ...ziel(a, q.abschnitt), artikel: a.id, artikelTitel: a.data.title, farbe: farbe(f, a) })));
  const laengste = Math.max(0, ...jeArtikel.map((l) => l.length));
  return Array.from({ length: laengste }, (_, i) => jeArtikel.flatMap((l) => (l[i] ? [l[i]] : []))).flat();
}

export async function stationen() {
  return (await fertige())
    .flatMap(({ f, a }) => (a.data.stationen ?? []).map((s) => ({ ...s, ...ziel(a, s.abschnitt), artikel: a.id, artikelTitel: a.data.title, farbe: farbe(f, a) })))
    .sort((a, b) => a.jahr - b.jahr);
}
