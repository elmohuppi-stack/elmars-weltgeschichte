/** Bestimmt, wann in einer Aufnahme welcher Absatz beginnt, damit der Player ihn markieren kann. */

/** Geschätzte Sprechdauer in Zeichen; an Satzzeichen macht die Stimme Pausen. */
const gewicht = (s) => s.length + 9 * (s.match(/[.!?…:;]/g) ?? []).length + 4 * (s.match(/,/g) ?? []).length;

/**
 * Beginn der Abschnitte eines Tonstücks in Sekunden. Geschätzt wird nach Textlänge,
 * dann auf die passendste Sprechpause in der Nähe gerückt.
 */
export function beginne(abschnitte, { dauer, pausen }) {
  const zeiten = [0];
  const ende = pausen.at(-1)?.[1] >= dauer - 0.05 ? pausen.at(-1)[0] : dauer;
  let ab = pausen[0]?.[0] === 0 ? pausen[0][1] : 0;
  for (let i = 1; i < abschnitte.length; i++) {
    const [davor, ...rest] = abschnitte.slice(i - 1).map(gewicht);
    const spanne = (ende - ab) * davor / rest.reduce((n, g) => n + g, davor);
    const kosten = ([von, bis]) => Math.abs((von + bis) / 2 - ab - spanne) - 3 * (bis - von);
    const [beste] = pausen.filter(([von, bis]) => von > ab && bis < ende && Math.abs((von + bis) / 2 - ab - spanne) < Math.max(1.5, spanne * 0.2))
      .sort((x, y) => kosten(x) - kosten(y));
    ab = beste?.[1] ?? ab + spanne;
    zeiten.push(ab);
  }
  return zeiten;
}

/** Beginn aller Absätze der Aufnahme; `teile` wie im Auftrag, `messungen` in derselben Reihenfolge. */
export function absatzZeiten(teile, messungen) {
  const absaetze = [];
  let ab = 0;
  teile.forEach((teil, i) => {
    beginne(teil.text.split('\n\n'), messungen[i]).forEach((t, k) => {
      // Lange Absätze sind auf mehrere Abschnitte verteilt; es zählt der erste.
      absaetze[teil.absaetze[k]] ??= Math.round((ab + t) * 10) / 10;
    });
    ab += messungen[i].dauer + teil.pause;
  });
  return { absaetze, sekunden: ab };
}
