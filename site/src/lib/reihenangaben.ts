/** Angaben zu einer Reihe und ihren Teilen, für Rubrikseiten und Startseite. */
import { reiheLink, teile, teilstaende, type Reihe, type Teil } from './religionen';
import { artikelLink } from './artikel';
import { lesetext } from './text';

const heute = new Date().getFullYear();

/** Jahre aus der Zeitangabe der Reihe, falls der Artikel (noch) keine nennt. */
function jahre(zeit: string): number[] {
  const teil = zeit.split('v. Chr.');
  const zahlen = (s: string) => (s.match(/\d+/g) ?? []).map(Number);
  const j = teil.flatMap((s, i) => zahlen(s).map((n) => (i < teil.length - 1 ? -n : n)));
  if (zeit.includes('heute')) j.push(heute);
  return j;
}

function angaben(t: Teil, stand: Awaited<ReturnType<typeof teilstaende>>) {
  const s = stand.get(t.topic)!;
  const haupt = s.lang ?? s.kurz;
  const j = jahre(t.zeit);
  return {
    fassungen: ([['Kurz', s.kurz], ['Lang', s.lang]] as const).flatMap(([name, a]) => (a ? [{ name, link: artikelLink(a), minuten: lesetext(a).minuten }] : [])),
    link: s.link && haupt ? artikelLink(haupt) : undefined,
    erschienen: !!haupt,
    von: haupt?.data.von ?? j[0],
    bis: haupt?.data.bis ?? j.at(-1),
    neu: haupt?.data.erschienen?.getTime() ?? 0,
  };
}

export function reihenangaben(r: Reihe, stand: Awaited<ReturnType<typeof teilstaende>>) {
  const liste = teile(r).map((t, i) => ({ ...t, ...angaben(t, stand), nr: i + 1 }));
  const da = liste.filter((t) => t.erschienen).length;
  return {
    r, teile: liste, neu: Math.max(...liste.map((t) => t.neu)),
    umfang: da === liste.length ? `${da} Teile` : `${liste.length} Teile · ${da} erschienen`,
  };
}
