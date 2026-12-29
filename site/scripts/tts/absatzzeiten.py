"""Wann in einer Aufnahme welcher Absatz beginnt. Gleiche Rechnung wie absatzzeiten.mjs (für --holen); beide zusammen ändern."""
import math, re


def gewicht(s):
    """Geschätzte Sprechdauer in Zeichen; an Satzzeichen macht die Stimme Pausen."""
    return len(s) + 9 * len(re.findall(r"[.!?…:;]", s)) + 4 * s.count(",")


def beginne(abschnitte, dauer, pausen):
    """Beginn der Abschnitte eines Tonstücks in Sekunden: nach Textlänge geschätzt, dann auf eine Sprechpause gerückt."""
    zeiten = [0]
    ende = pausen[-1][0] if pausen and pausen[-1][1] >= dauer - 0.05 else dauer
    ab = pausen[0][1] if pausen and pausen[0][0] == 0 else 0
    for i in range(1, len(abschnitte)):
        davor, *rest = map(gewicht, abschnitte[i - 1:])
        spanne = (ende - ab) * davor / (davor + sum(rest))
        passend = [(von, bis) for von, bis in pausen
                   if von > ab and bis < ende and abs((von + bis) / 2 - ab - spanne) < max(1.5, spanne * 0.2)]
        beste = min(passend, key=lambda p: abs((p[0] + p[1]) / 2 - ab - spanne) - 3 * (p[1] - p[0]), default=None)
        ab = beste[1] if beste else ab + spanne
        zeiten.append(ab)
    return zeiten


def absatz_zeiten(teile, messungen):
    """Beginn aller Absätze der Aufnahme; `teile` wie im Auftrag, `messungen` in derselben Reihenfolge."""
    absaetze, ab = {}, 0
    for teil, m in zip(teile, messungen):
        for k, t in enumerate(beginne(teil["text"].split("\n\n"), m["dauer"], m["pausen"])):
            # Lange Absätze sind auf mehrere Abschnitte verteilt; es zählt der erste.
            absaetze.setdefault(teil["absaetze"][k], math.floor((ab + t) * 10 + 0.5) / 10)
        ab += m["dauer"] + teil["pause"]
    return [absaetze.get(i) for i in range(max(absaetze) + 1)]
