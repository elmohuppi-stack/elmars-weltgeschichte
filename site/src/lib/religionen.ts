/**
 * Rubrik „Religionen“: Reihen als Leseweg. Die Artikel liegen weiter in ihrer Epoche
 * oder unter content/querschnitt/; zur Reihe gehören sie über ihre `topic`-ID.
 */
import { alleFamilien, artikelLink, istFertig, istKurzfassung, type Artikel } from './artikel';

export interface Teil { topic: string; titel: string; zeit: string; text: string }
export interface Reihe {
  slug: string; titel: string; leittitel: string; text: string;
  /** Überschrift über den Artikeln zur Wirkung. */
  wirkungTitel: string;
  gruppen: { titel: string; teile: Teil[] }[];
  /** Vorhandene Artikel (slugs) zur Wirkung der Religion. */
  wirkung: string[];
  /** Weitere vorhandene Artikel, die nur die Rubrikseite nennt. */
  auch?: string[];
}

export const REIHEN: Reihe[] = [
  {
    slug: 'christentum', titel: 'Christentum', leittitel: 'Vom Wanderprediger zur Weltreligion',
    wirkungTitel: 'Was das Christentum bewirkt hat',
    text: 'Wie aus einer kleinen jüdischen Bewegung eine Religion mit vielen Kirchen auf allen Kontinenten wurde.',
    gruppen: [
      { titel: 'Ursprünge', teile: [
        { topic: 'welt-jesu', titel: 'Die Welt Jesu', zeit: '63 v. Chr. – um 30', text: 'Judäa unter Rom: Tempel, Parteien, Kulte und Philosophen.' },
        { topic: 'jesus-von-nazareth', titel: 'Jesus von Nazareth', zeit: 'um 4 v. Chr. – um 30', text: 'Was wir über ihn wissen können und was nicht.' },
        { topic: 'christentum-eigene-religion', titel: 'Eine eigene Religion entsteht', zeit: '30–150', text: 'Paulus, die Christen aus den Völkern und die lange Trennung vom Judentum.' },
      ] },
      { titel: 'Reich und Kirche', teile: [
        { topic: 'christentum-reichsreligion', titel: 'Vom verfolgten Glauben zur Reichsreligion', zeit: '150–451', text: 'Verfolgung, Konstantin, Nicäa und die Auswahl der Bibel.' },
        { topic: 'papsttum', titel: 'Wie der Bischof von Rom Papst wurde', zeit: '100–1122', text: 'Ein Amt wächst zur Macht, die Kaiser herausfordert.' },
        { topic: 'moenchtum', titel: 'Mönche, Klöster, Orden', zeit: 'um 270 – heute', text: 'Rückzug aus der Welt, der die Welt verändert.' },
      ] },
      { titel: 'Spaltungen und Welt', teile: [
        { topic: 'kirchen-in-ost-und-west', titel: 'Ost, West und die vergessenen Kirchen', zeit: '431–1054', text: 'Äthiopien, Syrien, Asien und der Bruch zwischen Rom und Byzanz.' },
        { topic: 'reformation', titel: 'Reformation und Antwort Roms', zeit: '1378–1648', text: 'Hus, Luther, Calvin, Trient und der Krieg um die Wahrheit.' },
        { topic: 'weltchristentum', titel: 'Das Weltchristentum', zeit: '1492 – heute', text: 'Mission, Kolonialzeit, Pfingstkirchen und Säkularisierung.' },
      ] },
    ],
    wirkung: ['christentum-protestantismus-aufstieg-europas', 'rom-reich-recht-infrastruktur', 'geburt-europas-300-800'],
    auch: ['islam-und-europa'],
  },
  {
    slug: 'islam', titel: 'Islam', leittitel: 'Vom Propheten zur Weltreligion',
    wirkungTitel: 'Was der Islam bewirkt hat',
    text: 'Wie aus der Verkündigung Mohammeds eine Weltreligion, eine politische Ordnung und eine Zivilisation wurde.',
    gruppen: [
      { titel: 'Ursprünge', teile: [
        { topic: 'arabien-vor-dem-islam', titel: 'Arabien am Rand zweier Weltreiche', zeit: '300 – 610', text: 'Stämme, Handel und viele Götter zwischen Byzanz und Persien.' },
        { topic: 'mohammed', titel: 'Mohammed', zeit: 'um 570 – 632', text: 'Mekka, Medina und was wir darüber wissen können.' },
        { topic: 'islam-glaube', titel: 'Glauben und leben', zeit: 'Grundlagen', text: 'Koran, Propheten, die fünf Säulen, Tag und Jahr.' },
      ] },
      { titel: 'Reich, Recht und Zivilisation', teile: [
        { topic: 'kalifen-und-eroberer', titel: 'Nachfolger und Eroberer', zeit: '632–750', text: 'Kalifen, Eroberungen, Bürgerkriege, Sunniten und Schiiten.' },
        { topic: 'gelehrte-richter-mystiker', titel: 'Gelehrte, Richter, Mystiker', zeit: '750–1100', text: 'Hadithe, Scharia, Rechtsschulen, Theologie und Sufis.' },
        { topic: 'islamische-weltzivilisation', titel: 'Eine Weltzivilisation', zeit: '750–1500', text: 'Städte, Wissen und Handel von Spanien bis Südostasien.' },
      ] },
      { titel: 'Großreiche und Gegenwart', teile: [
        { topic: 'osmanen-safawiden-moguln', titel: 'Osmanen, Safawiden, Moguln', zeit: '1450–1800', text: 'Drei Reiche, drei Modelle von Herrschaft und Religion.' },
        { topic: 'islam-reform-kolonialzeit', titel: 'Reform, Kolonialzeit, Islamismus', zeit: '1750–1979', text: 'Erneuerer, Kolonialherrschaft, Nationalismus und Iran 1979.' },
        { topic: 'islam-heute', titel: 'Eine Religion, viele Welten', zeit: '1979 – heute', text: 'Länder, Richtungen, Alltag und Muslime in Europa.' },
      ] },
    ],
    wirkung: ['islam-und-europa', 'handel-und-macht', 'die-welt-vor-dem-westen-1200-1500'],
  },
];

/** Angekündigt ohne Termin. */
export const SPAETER = [
  { titel: 'Judentum', text: 'Von den Anfängen bis heute' },
  { titel: 'Buddhismus', text: 'Von Indien nach Ostasien' },
  { titel: 'Hinduismus', text: 'Viele Wege, ein Name' },
];

export const teile = (r: Reihe) => r.gruppen.flatMap((g) => g.teile);

/** Stelle eines Themas in seiner Reihe, etwa Teil 1 von 9. */
export function inReihe(topic: string) {
  for (const reihe of REIHEN) {
    const alle = teile(reihe);
    const i = alle.findIndex((t) => t.topic === topic);
    if (i >= 0) return { reihe, teil: alle[i], nr: i + 1, anzahl: alle.length, davor: alle[i - 1], danach: alle[i + 1] };
  }
}

export const reiheLink = (r: Reihe) => `/religionen/${r.slug}/`;

/** Je Teil die erschienenen Fassungen, sonst die Ankündigung, falls eine Datei da ist. */
export async function teilstaende() {
  const familien = await alleFamilien();
  return new Map(REIHEN.flatMap(teile).map((t) => {
    const artikel = familien.find((f) => f.id === t.topic)?.artikel ?? [];
    const fertig = artikel.filter((a) => istFertig(a) && !a.data.perspective);
    const kurz = fertig.find(istKurzfassung);
    const lang = fertig.find((a) => !istKurzfassung(a));
    const haupt: Artikel | undefined = lang ?? kurz ?? artikel[0];
    return [t.topic, { kurz, lang, link: haupt && artikelLink(haupt) }];
  }));
}

/** Vorhandene Artikel in der Reihenfolge der genannten slugs. */
export async function genannte(slugs: string[]) {
  const alle = (await alleFamilien()).flatMap((f) => f.artikel.map((a) => ({ f, a })));
  return slugs.map((s) => {
    const treffer = alle.find((x) => x.a.id === s);
    if (!treffer) throw new Error(`Religionen: Artikel "${s}" gibt es nicht`);
    return treffer;
  });
}
