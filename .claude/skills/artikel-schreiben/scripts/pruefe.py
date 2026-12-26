#!/usr/bin/env python3
"""Misst einen Artikel und meldet typische Schwächen. Aufruf: pruefe.py <datei.md> [...]"""
import re
import sys
from pathlib import Path

ANSAGEN = r'(?i)\b(bemerkenswert\w*|besonders (?:interessant|wichtig|bedeutsam|bemerkenswert)\w*|hier liegt|hier wird es|ein entscheidender punkt|das ist (?:besonders )?(?:wichtig|entscheidend))'
FORMEL = r'\b[Nn]icht (?:nur|einfach|bloß)\b[^.!?]{0,90}\bsondern\b'
ICH = r'(?i)\b(ich würde|ich möchte|meine (?:zentrale )?these|mein\w* (?:\w+ )?urteil)'
RESTE = r'(?i)\b(dein\w* (?:geplant\w+|artikel|projekt)|unser\w* (?:gemeinsam\w+ )?geschichtsprojekt|redaktionelle einordnung|für die weitere arbeit)'


def saetze(absatz):
    return [s for s in re.split(r'(?<=[.!?“])\s+(?=[A-ZÄÖÜ„])', absatz) if len(s.split()) > 1]


def pruefe(pfad):
    text = Path(pfad).read_text(encoding='utf-8')
    fehler, hinweise = [], []
    kopf = re.match(r'---\n(.*?)\n---\n(.*)', text, re.S)
    if not kopf:
        print(f'{pfad}: FEHLER keine Metadaten')
        return 1
    meta, rumpf = kopf.groups()

    for feld in ('title', 'slug', 'summary', 'themen', 'art', 'region', 'updated', 'fragen', 'stationen'):
        if not re.search(rf'^{feld}:[ \t]*(?!""|\[\])(\S|\n[ \t]+-)', meta, re.M):
            fehler.append(f'Metadatum fehlt oder ist leer: {feld}')

    if '\n# Entwurf' not in '\n' + rumpf:
        fehler.append('Abschnitt "# Entwurf" fehlt')
    entwurf = re.split(r'^# Entwurf\s*$', rumpf, flags=re.M)[-1]
    lese = re.split(r'^# (?:Quellen|Prüfpunkte)', entwurf, flags=re.M)[0]
    ende = re.search(r'^#{1,2} .*(?:Quellen|Literatur).*$', entwurf, re.M)
    quellen = entwurf[ende.end():].split('\n# Prüfpunkte')[0] if ende else ''
    if ende:
        lese = lese[:ende.start()]

    for zeile in re.findall(r'^# .*', lese, re.M):
        fehler.append(f'Überschrift der Ebene 1 im Lesetext: {zeile[:70]}')
    for zeile in re.findall(r'^#{2,4} .*\*\*.*', lese, re.M):
        fehler.append(f'Fettdruck in Überschrift: {zeile[:70]}')
    for treffer in sorted(set(re.findall(RESTE, lese))):
        fehler.append(f'Gesprächsrest im Text: "{treffer}"')
    if len(re.findall(r'^\s*(?:[-*]|\d+\\?\.) ', quellen, re.M)) < 5:
        fehler.append('Quellenverzeichnis fehlt oder hat weniger als 5 Einträge')

    for treffer in sorted(set(re.findall(r'\]\((https?://[^/)]+/?)\)', entwurf))):
        fehler.append(f'Scheinbeleg, Link nur auf eine Startseite: {treffer}')
    if re.search(r'\\\\?\[ |\\times', lese):
        fehler.append('Formelreste (\\[ … \\]) sind auf der Seite sichtbar')

    nummern = [int(n) for n in re.findall(r'^## (\d+)\.', lese, re.M)]
    if nummern and nummern != list(range(1, len(nummern) + 1)):
        fehler.append(f'Kapitelnummern haben Lücken oder Sprünge: {nummern}')

    woerter = len(lese.split())
    kapitel = re.split(r'^## ', lese, flags=re.M)[1:]
    bloecke = [b.strip() for b in re.split(r'\n\s*\n', lese) if b.strip()]
    absaetze = [b for b in bloecke if not re.match(r'[#|>!*-]|\d+\\?\.', b)]
    alle = [s for a in absaetze for s in saetze(a)]
    satzlaenge = sum(len(s.split()) for s in alle) / max(1, len(alle))
    einzeln = sum(len(saetze(a)) <= 1 for a in absaetze) / max(1, len(absaetze))
    listen = sum(1 for b in bloecke if re.match(r'(-|\*|\d+\\?\.) ', b))
    ansagen = len(re.findall(ANSAGEN, lese))
    formel = len(re.findall(FORMEL, lese))

    if woerter < 7000:
        hinweise.append(f'nur {woerter} Wörter (Vorgabe 10.000 bis 13.000)')
    if woerter > 15000:
        hinweise.append(f'{woerter} Wörter: kürzen oder teilen')
    if not 10 <= len(kapitel) <= 22:
        hinweise.append(f'{len(kapitel)} Kapitel (gut sind 12 bis 18)')
    duenn = [k.split('\n')[0] for k in kapitel if len(k.split()) < 300]
    if duenn:
        hinweise.append('sehr kurze Kapitel: ' + '; '.join(duenn))
    if not 11.5 <= satzlaenge <= 18:
        hinweise.append(f'mittlere Satzlänge {satzlaenge:.1f} Wörter (gut sind 12 bis 17)')
    if einzeln > 0.12:
        hinweise.append(f'{einzeln:.0%} der Absätze haben nur einen Satz')
    if listen > 5:
        hinweise.append(f'{listen} Listen: Zusammenhänge als Fließtext erzählen')
    if ansagen > 5:
        hinweise.append(f'{ansagen} wertende Ansagen ("bemerkenswert", "besonders wichtig" ...)')
    ich = len(re.findall(ICH, lese))
    if ich:
        hinweise.append(f'{ich}-mal Ich-Stimme: bewusst gesetzt oder Gesprächsrest?')
    if formel > 5:
        hinweise.append(f'{formel}-mal "nicht nur/einfach ... sondern"')
    start = next((a for a in absaetze), '')
    if not re.search(r'\d', start):
        hinweise.append('erster Absatz ohne Zeitangabe: beginnt der Text mit einer konkreten Szene?')

    print(f'{pfad}: {woerter} Wörter, {len(kapitel)} Kapitel, Satzlänge {satzlaenge:.1f}, {listen} Listen')
    for f in fehler:
        print('  FEHLER ', f)
    for h in hinweise:
        print('  Hinweis', h)
    return 1 if fehler else 0


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.exit(max(pruefe(p) for p in sys.argv[1:]))
