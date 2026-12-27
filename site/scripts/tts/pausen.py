"""Misst fertige Tonstücke auf dem Server: Länge und Sprechpausen, damit der Player Absätze markieren kann.

Aufruf durch scripts/vertonen.mjs: python3 pausen.py LAGER, die Dateinamen kommen als JSON-Liste über stdin.
Nur Standardbibliothek, denn es läuft außerhalb des Containers.
"""
import json, os, sys, wave
from array import array
from concurrent.futures import ProcessPoolExecutor

SCHRITT = 0.02  # Fenster in Sekunden
MIN_PAUSE = 0.2


def messe(pfad):
    with wave.open(pfad) as w:
        rate, ton = w.getframerate(), array("h", w.readframes(w.getnframes()))
    fenster = int(rate * SCHRITT)
    laut = [max(map(abs, ton[i:i + fenster:4])) for i in range(0, len(ton), fenster)]
    # Schwelle an der Lautstärke des Stücks ausrichten, nicht am absoluten Pegel
    schwelle = sorted(laut)[int(len(laut) * 0.9)] * 0.06
    pausen, ab = [], None
    for i, pegel in enumerate(laut + [32767]):
        if pegel < schwelle:
            ab = i if ab is None else ab
        elif ab is not None:
            if (i - ab) * SCHRITT >= MIN_PAUSE:
                pausen.append([round(ab * SCHRITT, 2), round(i * SCHRITT, 2)])
            ab = None
    return {"dauer": round(len(ton) / rate, 3), "pausen": pausen}


if __name__ == "__main__":
    lager, namen = sys.argv[1], json.load(sys.stdin)
    namen = [n for n in namen if os.path.exists(f"{lager}/{n}.wav")]
    with ProcessPoolExecutor(2) as pool:
        print(json.dumps(dict(zip(namen, pool.map(messe, [f"{lager}/{n}.wav" for n in namen], chunksize=8)))))
