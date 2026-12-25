/** Daten für die drei Reiter der Startseite: Lesetisch, Zeitachse, Fragen. */
import aufnahmen from '../daten/audio.json';
import { alleFamilien, artikelLink, istFertig, zeitraum, type Artikel, type Familie } from './artikel';
import { BEREICHSFARBE } from './struktur';
import { lesetext } from './text';

const HEUTE = new Date().getFullYear();
/** Abstand zur Gegenwart in Jahren (es gibt kein Jahr 0). */
export const jahreHer = (jahr: number) => HEUTE - jahr - (jahr < 0 ? 1 : 0);

const ohneTags = (html: string) => html.replace(/<[^>]+>/g, '');
const farbe = (f: Familie, a?: Artikel) => a?.data.farbe ?? BEREICHSFARBE[f.bereich.slug];
const fertige = async () => (await alleFamilien()).flatMap((f) => f.artikel.filter(istFertig).map((a) => ({ f, a })));

/** Ziel einer Frage oder Station. Fehlt die Überschrift, bricht der Build ab. */
function ziel(a: Artikel, abschnitt: string) {
  const treffer = lesetext(a).anker.find((x) => x.titel.toLowerCase().includes(abschnitt.toLowerCase()));
  if (!treffer) throw new Error(`${a.id}: keine Überschrift mit "${abschnitt}"`);
  return { href: `${artikelLink(a)}#${treffer.id}`, nummer: treffer.kapitel.match(/^(\d+)\./)?.[1] };
}

export interface Eintrag {
  id: string; titel: string; text: string; link: string; zeit: string; farbe: string; fertig: boolean; status: string;
  minuten?: number; hoerminuten?: number; kapitel: { nr?: string; titel: string; href: string }[];
  neu: number; von?: number; bis?: number; suchtext: string;
}

/** Jeder erschienene Artikel einzeln, dazu je ein Eintrag für Themen, von denen noch nichts erschienen ist. */
export async function eintraege(): Promise<Eintrag[]> {
  const liste = (await alleFamilien()).flatMap((f): Eintrag[] => {
    const erschienen = f.artikel.filter(istFertig);
    if (!erschienen.length) {
      return [{ id: f.id, titel: f.titel, text: f.text, link: f.link, zeit: zeitraum(f) || f.bereich.zeitraum, farbe: farbe(f, f.artikel[0]), fertig: false,
        status: f.status, kapitel: [], neu: 0, von: f.von, bis: f.bis, suchtext: [f.titel, f.text, ...f.schlagworte].join(' ').toLowerCase() }];
    }
    return erschienen.map((a) => {
      const { kapitel, minuten, anker } = lesetext(a);
      const audio = (aufnahmen as Record<string, { sekunden: number }>)[a.id];
      const inhalt = kapitel
        .filter((k) => k.titel !== a.data.title && !/^(Quellen|Literatur|Weiterführende)/i.test(k.titel))
        .map((k) => {
          const [, nr, titel] = k.titel.match(/^(?:(\d+)\.\s*)?(.*)$/)!;
          return { nr, titel, href: `${artikelLink(a)}#${k.id}` };
        });
      return {
        id: a.id, titel: a.data.title, text: a.data.summary, link: artikelLink(a), zeit: a.data.zeit ?? zeitraum(a.data), farbe: farbe(f, a),
        fertig: true, status: '', minuten, hoerminuten: audio && Math.max(1, Math.round(audio.sekunden / 60)), kapitel: inhalt,
        neu: (a.data.erschienen ?? a.data.updated)?.getTime() ?? 0, von: a.data.von, bis: a.data.bis ?? a.data.von,
        suchtext: [a.data.title, a.data.summary, ...a.data.topics, ...anker.map((k) => ohneTags(k.titel))].join(' ').toLowerCase(),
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
