# Prüfprotokoll: Arm sein: Bettler, Almosen, Armenhaus

- **Datei:** `content/querschnitt/alltag/armut-kurz.md`
- **Adresse:** `/artikel/alltag-armut-kurz/`
- **Fassung:** kurz

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | rund 160 | 0 | 1 | 0 | 8 | 0 |
| Prüfung 2 | 2026-12-29 | 182 | 0 | 0 | 0 | 0 neu | 0 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2026-12-29, Stand 40c4ab7 mit ungespeicherten Änderungen. Sparprüfung auf Auftrag: keine Skripte, kein Build. Die Kürze ist gewollt.

### Behauptungen

Gemeinsam mit der langen Fassung geprüft (`protokolle/alltag-armut.md`): A01, A02, A06, A08, A11, A12 bestätigt, außerdem Spitäler und Armenhäuser (https://de.wikipedia.org/wiki/Armenhaus) und die Kapitelanker #kapitel-2 und #kapitel-4 (`site/src/lib/text.ts`). Keine Abweichung zur langen Fassung. Deren B01 bis B03 betreffen Stellen, die hier nicht vorkommen.

### Stärken

- Einstieg mit dem Maurer und klarer Bogen bis heute.

### Befunde

**B01** · Fehler · mittel · Sprache
- **Stelle:** Schluss: „Wer Almosen gab, erzählt das Kapitel über Stiftungen, wie Armut zur Massenfrage wurde das Kapitel darüber, und alles die lange Fassung.“
- **Problem:** Komma nach „wurde“ fehlt, „das Kapitel darüber“ ist leer, der Satz klingt beim ersten Lesen kaputt.
- **Vorschlag:** „Mehr über [Almosen und Stiftungen](/artikel/alltag-armut/#kapitel-2), über [die Massenarmut](/artikel/alltag-armut/#kapitel-4) und über alles Weitere erzählt [die lange Fassung](/artikel/alltag-armut/).“
- **Status:** offen

### Urteil

Stimmig mit der langen Fassung; nur der Schlusssatz ist zu reparieren.

### Entscheidungen für Elmar

keine

## Überarbeitung 1 (2026-12-29)

Schwere und mittlere Befunde dieser Prüfung wurden eingearbeitet (Status: behoben, noch nicht nachgeprüft).

## Prüfung 2

Geprüft am 2026-12-29, Stand 59a4ef5 mit ungespeicherten Änderungen. B01 bestätigt. Die neuen Anker `#kapitel-4` und `#kapitel-8` stimmen mit der erweiterten langen Fassung. Keine neuen Befunde; keine Abweichung in Tatsachen. Die `FEHLER` von `pruefe.py` (fragen, stationen, Quellenzahl) betreffen Vorgaben der langen Fassung. Kein Build.

