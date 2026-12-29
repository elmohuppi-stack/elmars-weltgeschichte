/** Stand der Aufnahmen für die Seite „Qualität, Vertonung“. */
import aufnahmen from '../daten/audio.json';
import stimmen from '../daten/stimmen.json';
import { alleFamilien, artikelLink, istFertig } from './artikel';
import { sprechtext, textKennung } from './sprechtext';

export const STAND = { fertig: 'fertig', veraltet: 'veraltet', fehlt: 'fehlt' } as const;
export type Stand = keyof typeof STAND;
interface Aufnahme { stimme: string; sekunden: number; text: string }

/** Alle veröffentlichten Fassungen mit dem Stand je Stimme; am weitesten vertonte zuerst. */
export async function vertonung() {
  const zeilen = (await alleFamilien()).flatMap((f) => [...(f.uebersicht ? [f.uebersicht] : []), ...f.artikel]).filter(istFertig).map((a) => {
    const [titel, body] = [a.data.title, a.body ?? ''];
    const eintrag = (aufnahmen as Record<string, Aufnahme & { weitere?: Aufnahme[] }>)[a.id];
    const vorhanden = eintrag ? [eintrag, ...(eintrag.weitere ?? [])] : [];
    const kennung = textKennung(titel, body);
    const je = Object.entries(stimmen).map(([id, name]) => {
      const x = vorhanden.find((v) => v.stimme === id);
      const stand: Stand = !x ? 'fehlt' : x.text === kennung ? 'fertig' : 'veraltet';
      return { id, name, stand, minuten: x && Math.max(1, Math.round(x.sekunden / 60)) };
    });
    return {
      id: a.id, kennung, titel, link: artikelLink(a), kurz: a.data.edition === 'kurz', je,
      zeichen: sprechtext(titel, body).flat().join(' ').length,
      fertig: je.filter((s) => s.stand === 'fertig').length,
    };
  }).sort((x, y) => y.fertig - x.fertig || x.titel.localeCompare(y.titel, 'de'));
  const uebersicht = Object.entries(stimmen).map(([id, name]) => {
    const zahl = (stand: Stand) => zeilen.filter((z) => z.je.some((s) => s.id === id && s.stand === stand)).length;
    return { id, name, fertig: zahl('fertig'), veraltet: zahl('veraltet') };
  });
  return { zeilen, uebersicht };
}
