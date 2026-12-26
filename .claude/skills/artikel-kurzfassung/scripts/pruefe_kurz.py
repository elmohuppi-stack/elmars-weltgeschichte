#!/usr/bin/env python3
"""Prüft eine Kurzfassung gegen ihre lange Fassung. Aufruf: pruefe_kurz.py <datei-kurz.md> [...] [--kapitel]"""
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'artikel-schreiben' / 'scripts'))
from pruefe import ANSAGEN, FORMEL, saetze  # noqa: E402


def teile(pfad):
    text = Path(pfad).read_text(encoding='utf-8')
    kopf = re.match(r'---\n(.*?)\n---\n(.*)', text, re.S)
    return kopf.groups() if kopf else ('', text)


def feld(meta, name):
    treffer = re.search(rf'^{name}:[ \t]*(.*)$', meta, re.M)
    return treffer.group(1).strip().strip('"\'') if treffer else ''


def lesetext(rumpf):
    entwurf = re.split(r'^# Entwurf\s*$', rumpf, flags=re.M)[-1]
    return re.split(r'^#{1,2} (?:\d+\. )?(?:Quellen|Literatur|Prüfpunkte)', entwurf, flags=re.M)[0]


def ohne_links(text):
    return re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text)


def worte(text):
    return re.findall(r'\w+', ohne_links(text).lower())


def zahlen(text):
    return set(re.findall(r'\d+(?:[.,]\d+)*', ohne_links(text)))


def lange_fassung(kurz, topic):
    wurzel = next(p for p in kurz.resolve().parents if p.name == 'content')
    for pfad in sorted(wurzel.rglob('*.md')):
        meta, _ = teile(pfad)
        if (pfad.resolve() != kurz.resolve() and pfad.name != 'index.md' and feld(meta, 'topic') == topic
                and feld(meta, 'edition') in ('', 'lang') and not feld(meta, 'perspective')):
            return pfad


def pruefe(datei, zeige_kapitel):
    kurz = Path(datei)
    meta, rumpf = teile(kurz)
    fehler, hinweise = [], []
    topic = feld(meta, 'topic')
    lang = lange_fassung(kurz, topic) if topic else None
    if not lang:
        print(f'{datei}: FEHLER keine lange Fassung mit topic "{topic}" gefunden')
        return 1
    lmeta, lrumpf = teile(lang)
    lslug = feld(lmeta, 'slug')
    lkapitel = re.findall(r'^## (.+)$', lesetext(lrumpf), re.M)
    # So zählt die Website: Einstieg, Hauptteil, Schluss verschwinden.
    lkapitel = [k for k in lkapitel if k.strip() not in ('Einstieg', 'Hauptteil', 'Schluss')]

    for name in ('title', 'slug', 'summary', 'themen', 'art', 'region', 'updated'):
        if not re.search(rf'^{name}:[ \t]*(?!""|\[\])(\S|\n[ \t]+-)', meta, re.M):
            fehler.append(f'Metadatum fehlt oder ist leer: {name}')
    if feld(meta, 'edition') != 'kurz':
        fehler.append('edition muss "kurz" sein')
    if feld(meta, 'slug') != f'{topic}-kurz':
        hinweise.append(f'slug ist nicht "{topic}-kurz"')
    if feld(lmeta, 'edition') != 'lang':
        fehler.append(f'in {lang.name} fehlt edition: "lang"')
    for name in ('themen', 'art', 'region', 'von', 'bis'):
        if feld(meta, name) != feld(lmeta, name):
            hinweise.append(f'{name} weicht von der langen Fassung ab')
    for name in ('fragen', 'stationen'):
        if re.search(rf'^{name}:[ \t]*(\n[ \t]+-|\[.+\])', meta, re.M):
            fehler.append(f'{name} weglassen, sonst stehen sie doppelt auf der Website')

    text = lesetext(rumpf)
    anzahl, lanzahl = len(text.split()), len(lesetext(lrumpf).split())
    soll = min(1300, max(800, round(lanzahl / 10)))
    if not 0.8 * soll <= anzahl <= 1.2 * soll:
        hinweise.append(f'{anzahl} Wörter, Ziel etwa {soll}')
    if not 3 <= len(re.findall(r'^## ', text, re.M)) <= 6:
        hinweise.append('gut sind drei bis fünf Abschnitte und ein Schluss')
    if re.search(r'^(###|\s*[-*] |\s*\d+\. |\|)', text, re.M):
        hinweise.append('Liste, Tabelle oder ### im Text: als Fließtext in ##-Abschnitten erzählen')
    if re.match(r'\s*#', text):
        hinweise.append('der Text beginnt mit einer Überschrift statt mit der Szene')

    links = re.findall(rf'\]\(/artikel/{re.escape(lslug)}/(#[^)]*)?\)', text)
    if not links:
        fehler.append(f'kein Link auf die lange Fassung /artikel/{lslug}/')
    anker = [a for a in links if a]
    if len(anker) < 2:
        hinweise.append('weniger als zwei offene Fäden mit Link auf ein Kapitel')
    for a in anker:
        nr = re.fullmatch(r'#kapitel-(\d+)', a)
        if not nr or not 1 <= int(nr.group(1)) <= len(lkapitel):
            fehler.append(f'Kapitellink führt ins Leere: {a}')
        else:
            print(f'  Link {a} -> "{lkapitel[int(nr.group(1)) - 1]}"')

    lganz = f'{lmeta}\n{lrumpf}'
    neu = sorted(zahlen(text.replace('](/artikel/', '](')) - zahlen(lganz))
    if neu:
        hinweise.append('Zahlen, die in der langen Fassung nicht vorkommen: ' + ', '.join(neu))
    lw, kw = worte(lrumpf), worte(text)
    bekannt = {tuple(lw[i:i + 8]) for i in range(len(lw) - 7)}
    kopiert = [' '.join(kw[i:i + 8]) for i in range(len(kw) - 7) if tuple(kw[i:i + 8]) in bekannt]
    if len(kopiert) > 8:
        hinweise.append(f'viel wörtlich übernommen, etwa: "{kopiert[0]} …"')

    absaetze = [b.strip() for b in re.split(r'\n\s*\n', text) if b.strip() and not b.strip().startswith(('#', '!', '>'))]
    alle = [s for a in absaetze for s in saetze(ohne_links(a))]
    mittel = sum(len(s.split()) for s in alle) / max(1, len(alle))
    if not 10 <= mittel <= 17:
        hinweise.append(f'mittlere Satzlänge {mittel:.1f} Wörter (gut sind 11 bis 16)')
    lange = [s for s in alle if len(s.split()) > 30]
    if lange:
        hinweise.append(f'{len(lange)} Sätze über 30 Wörter, etwa: "{lange[0][:70]} …"')
    if alle and len(alle[0].split()) > 16:
        hinweise.append(f'der erste Satz hat {len(alle[0].split())} Wörter')
    if re.search(ANSAGEN, text) or re.search(FORMEL, text):
        hinweise.append('wertende Ansage oder "nicht nur ... sondern" im Text')

    print(f'{datei}: {anzahl} Wörter (lang: {lanzahl}), Satzlänge {mittel:.1f}')
    for f in fehler:
        print('  FEHLER ', f)
    for h in hinweise:
        print('  Hinweis', h)
    if zeige_kapitel:
        print(f'  Kapitel von {lang.name}:')
        for i, k in enumerate(lkapitel, 1):
            print(f'    /artikel/{lslug}/#kapitel-{i}  {k}')
    return 1 if fehler else 0


if __name__ == '__main__':
    dateien = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not dateien:
        sys.exit(__doc__)
    sys.exit(max(pruefe(d, '--kapitel' in sys.argv) for d in dateien))
