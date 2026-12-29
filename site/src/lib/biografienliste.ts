/** Die erschienenen Biografien mit ihren Fassungen, A–Z. */
import { BIOGRAFIEN } from './biografien';
import { alleFamilien, artikelLink, istKurzfassung, istLesbar, zeitraum } from './artikel';
import { lesetext } from './text';

export async function biografienliste() {
  const familien = await alleFamilien();
  return BIOGRAFIEN.flatMap((b) => {
    const f = familien.find((x) => x.id === b.topic);
    if (!f) throw new Error(`Biografie ${b.name}: kein Artikel mit topic "${b.topic}"`);
    const texte = f.artikel.filter((a) => istLesbar(a) && !a.data.perspective);
    const lang = texte.find((a) => !istKurzfassung(a));
    const kurz = texte.find(istKurzfassung);
    const haupt = lang ?? kurz;
    if (!haupt) return [];
    const fassungen = ([['Kurz', kurz], ['Lang', lang]] as const)
      .flatMap(([name, a]) => (a ? [{ name, link: artikelLink(a), minuten: lesetext(a).minuten }] : []));
    return [{
      ...b, haupt, fassungen, link: artikelLink(haupt),
      // Der Name steht schon darüber.
      unterzeile: haupt.data.title.replace(`${b.name}: `, ''),
      von: haupt.data.von, bis: haupt.data.bis,
      zeit: zeitraum(haupt.data),
      neu: haupt.data.erschienen?.getTime() ?? 0,
      umfang: fassungen.at(-1)!.minuten,
      suche: `${b.name} ${haupt.data.title} ${haupt.data.summary} ${haupt.data.topics.join(' ')}`.toLowerCase(),
    }];
  }).sort((a, b) => a.ordnen.localeCompare(b.ordnen, 'de'));
}
