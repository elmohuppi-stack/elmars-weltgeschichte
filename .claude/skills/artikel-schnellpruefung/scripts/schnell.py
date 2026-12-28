#!/usr/bin/env python3
"""Schnellprüfung: offene Artikel listen, Ergebnisse prüfen, Übersicht bauen.

  schnell.py offen [--fassung lang|kurz]
  schnell.py pruefe content/<pfad>.md
  schnell.py uebersicht
"""
import hashlib, json, re, sys
from collections import Counter
from datetime import date
from pathlib import Path

ZIEL = Path("protokolle/schnell")
STUFEN = ("gut", "teils", "schwach")
FELDER = ("verstaendlichkeit", "stil", "inhalt", "deutung", "aufbau", "form")
DICHTE = ("duenn", "passend", "dicht", "ueberladen")
TON = {1: "Aufzählung", 2: "Bericht", 3: "Erklärung", 4: "Erzählung", 5: "reine Erzählung"}
ANZEIGE = {"duenn": "dünn", "ueberladen": "überladen", "verstaendlichkeit": "Verständlichkeit"}


def artikel():
    for p in sorted(Path("content").rglob("*.md")):
        t = p.read_text(encoding="utf-8")
        if t.startswith("---") and re.search(r"^status:\s*[\"']?veroeffentlicht", t, re.M):
            yield p, t


def ist_kurz(p):
    return p.stem.endswith("-kurz")


def stand(t):
    return hashlib.sha256(t.encode()).hexdigest()[:12]


def glatt(s):
    s = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[*_`„“”\"‚‘’'»«]", "", s)
    return re.sub(r"\s+", " ", s).strip(" .…").lower()


def lade(p):
    f = ZIEL / (p.stem + ".json")
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None


def maengel(e, p, t):
    m, g = [], glatt(t)
    if e.get("datei") != str(p):
        m.append(f"datei muss {p} sein")
    if e.get("ton") not in TON:
        m.append("ton muss eine ganze Zahl von 1 bis 5 sein")
    if e.get("dichte") not in DICHTE:
        m.append("dichte: " + ", ".join(DICHTE))
    m += [f"{f}: gut, teils oder schwach" for f in FELDER if e.get(f) not in STUFEN]
    m += [f"{k} fehlt" for k in ("ton_grund", "urteil") if not e.get(k)]
    b = e.get("befunde")
    if not isinstance(b, list) or len(b) > 5:
        m.append("befunde: Liste mit höchstens fünf Einträgen")
        b = []
    zitate = [("ton_zitat", e.get("ton_zitat")), ("staerke", (e.get("staerke") or {}).get("zitat"))]
    for i, x in enumerate(b, 1):
        zitate.append((f"Befund {i}", x.get("zitat")))
        if x.get("feld") not in FELDER + ("ton", "dichte") or not x.get("problem"):
            m.append(f"Befund {i}: feld oder problem fehlt")
    for name, z in zitate:
        if not z or glatt(z) not in g:
            m.append(f"{name}: Zitat steht nicht wörtlich im Artikel: {z!r}")
    noetig = [f for f in FELDER if e.get(f) in ("teils", "schwach")]
    noetig += ["dichte"] if e.get("dichte") in ("duenn", "dicht", "ueberladen") else []
    noetig += ["ton"] if e.get("ton") in (1, 2, 5) else []
    fehlt = set(noetig) - {x.get("feld") for x in b}
    if fehlt and len(b) < 5:
        m.append("Befund fehlt zu: " + ", ".join(sorted(fehlt)))
    return m


def ampel(e):
    schwach = [f for f in FELDER if e[f] == "schwach"]
    teils = [f for f in FELDER if e[f] == "teils"]
    sprache = (e["ton"] in (1, 2, 5)) + (e["dichte"] in ("duenn", "ueberladen"))
    if e["ton"] == 1 or "inhalt" in schwach or len(schwach) + sprache >= 2:
        return "rot"
    if schwach or sprache or len(teils) + (e["dichte"] == "dicht") >= 3:
        return "gelb"
    return "grün"


def jahre(t):
    k = re.sub(r"\]\([^)]*\)", "]", t.split("---", 2)[2].split("\n# Quellen")[0])
    w = len(k.split())
    return w, round(1000 * len(re.findall(r"\b1\d{3}\b|\b20[0-3]\d\b|\b\d{1,4} (?:v|n)\. Chr", k)) / max(w, 1))


def main(a):
    if not a:
        sys.exit(__doc__)
    if a[0] == "offen":
        fassung = a[a.index("--fassung") + 1] if "--fassung" in a else None
        for p, t in artikel():
            if fassung and ist_kurz(p) != (fassung == "kurz"):
                continue
            e = lade(p)
            if not e or e.get("stand") != stand(t):
                print(p)
    elif a[0] == "pruefe":
        p = Path(a[1]); t = p.read_text(encoding="utf-8")
        try:
            e = lade(p)
        except json.JSONDecodeError as x:
            sys.exit(f"Kein gültiges JSON: {x}")
        if not e:
            sys.exit(f"{ZIEL / (p.stem + '.json')} fehlt")
        m = maengel(e, p, t)
        if m:
            sys.exit("\n".join(m))
        if e.get("stand") != stand(t) or "datum" not in e:
            e["datum"] = date.today().isoformat()
        e["stand"] = stand(t)
        (ZIEL / (p.stem + ".json")).write_text(json.dumps(e, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("in Ordnung")
    elif a[0] == "uebersicht":
        uebersicht()
    else:
        sys.exit(__doc__)


def uebersicht():
    zeilen, fehlend, ungueltig = [], 0, []
    for p, t in artikel():
        try:
            e = lade(p)
        except json.JSONDecodeError:
            ungueltig.append(p.stem); continue
        if not e:
            fehlend += 1; continue
        if maengel(e, p, t) or e.get("stand") != stand(t):
            ungueltig.append(p.stem); continue
        zeilen.append((ampel(e), p, t, e))
    rang = {"rot": 0, "gelb": 1, "grün": 2}
    zeilen.sort(key=lambda z: (rang[z[0]], z[3]["ton"], z[1].stem))
    o = ["# Schnellprüfung aller Artikel", "",
         "Erzeugt von `schnell.py uebersicht`, nicht von Hand ändern. Eine Sichtung ohne Internet: **Tatsachen wurden nicht geprüft**, auch nicht bei grüner Ampel.", "",
         f"Gesichtet: {len(zeilen)}. Noch offen: {fehlend}. Ungültig oder veraltet: {len(ungueltig)}{' (' + ', '.join(ungueltig) + ')' if ungueltig else ''}.", "",
         "- **rot:** gründlich prüfen und überarbeiten", "- **gelb:** lesbar, aber mit deutlicher Schwäche", "- **grün:** funktioniert", "",
         "## Verteilung", "", "| Fassung | rot | gelb | grün | " + " | ".join(f"Ton {k} {v}" for k, v in TON.items()) + " |",
         "|" + "---|" * 9]
    for name, k in (("lang", False), ("kurz", True)):
        z = [x for x in zeilen if ist_kurz(x[1]) == k]
        am, to = Counter(x[0] for x in z), Counter(x[3]["ton"] for x in z)
        o.append(f"| {name} | " + " | ".join(str(am[c]) for c in rang) + " | " + " | ".join(str(to[c]) for c in TON) + " |")
    o += ["", "Schwächen nach Feld (Zahl der Artikel mit Befund): " + (", ".join(
        f"{ANZEIGE.get(f, f)} {n}" for f, n in Counter(f for x in zeilen for f in {b['feld'] for b in x[3]['befunde']}).most_common()) or "keine") + "."]
    for name, k in (("Lange Fassungen", False), ("Kurzfassungen", True)):
        o += ["", f"## {name}", "", "| Ampel | Artikel | Wörter | Jahre je 1000 Wörter | Ton | Dichte | nicht „gut“ | Urteil |", "|---|---|---|---|---|---|---|---|"]
        for am, p, t, e in zeilen:
            if ist_kurz(p) != k:
                continue
            w, j = jahre(t)
            rest = ", ".join(ANZEIGE.get(f, f) + (" (schwach)" if e[f] == "schwach" else "") for f in FELDER if e[f] != "gut") or "–"
            o.append(f"| {am} | [{p.stem}](schnell/{p.stem}.json) | {w} | {j} | {e['ton']} {TON[e['ton']]} | {ANZEIGE.get(e['dichte'], e['dichte'])} | {rest} | {e['urteil'].replace('|', '/')} |")
    Path("protokolle/schnellpruefung.md").write_text("\n".join(o) + "\n", encoding="utf-8")
    print(f"protokolle/schnellpruefung.md: {len(zeilen)} gesichtet, {fehlend} offen, {len(ungueltig)} ungültig")


main(sys.argv[1:])
