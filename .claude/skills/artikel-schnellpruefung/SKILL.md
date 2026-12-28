---
name: artikel-schnellpruefung
description: Sichtet Artikel von Elmars Weltgeschichte schnell und ohne Internet, etwa eine Minute je Artikel, geeignet für das günstige Haiku-Modell. Beurteilt vor allem Ton (trockener Bericht oder lebendige Erzählung), Dichte und Verständlichkeit, dazu Stimmigkeit, Deutung, Aufbau und Form, und baut eine Übersicht über alle Artikel mit Ampel. Immer verwenden, wenn viele oder alle Artikel geprüft werden sollen oder ein Gesamtblick gefragt ist, auch bei kurzen Aufträgen wie „Schnellprüfung“, „schau alle Artikel durch“, „welche Artikel sind schwach“, „welche sind zu trocken“ oder „Überblick über die Qualität“. Ändert keine Artikel und prüft keine Fakten an Quellen; dafür ist artikel-pruefen da.
---

# Schnellprüfung

Eine Sichtung, keine Abnahme. Sie beantwortet: Welche Artikel lesen sich gut, welche sind zu trocken oder zu dicht, und welche brauchen eine gründliche Prüfung? Sie **ändert nichts** an Artikeln und **behebt nichts**. Behoben wird erst, wenn Elmar aus der Übersicht ausgewählt hat.

Was sie nicht kann: Tatsachen prüfen. Ein Artikel mit grüner Ampel kann falsche Zahlen enthalten. Das gehört in jeden Bericht.

## Ablauf

Das Skript liegt unter `.claude/skills/artikel-schnellpruefung/scripts/schnell.py` und läuft aus dem Wurzelverzeichnis.

1. **Offene Artikel auflisten:** `python3 <skript> offen [--fassung lang|kurz]`. Ausgegeben wird, was noch kein Ergebnis hat oder seit der letzten Sichtung geändert wurde. Ein abgebrochener Lauf lässt sich so fortsetzen.
2. **Je Artikel ein Subagent mit dem Modell `haiku`**, höchstens zehn gleichzeitig, nie zwei Artikel in einem Kontext: Sonst vergleicht das Modell die Texte miteinander statt mit den Kriterien. Auftrag wörtlich:

   > Arbeitsverzeichnis: `<absoluter Pfad>`. Lies `.claude/skills/artikel-schnellpruefung/references/kriterien.md` und danach den ganzen Artikel `<pfad>` (bei langen Dateien in mehreren Teilen, bis zum Ende). Beurteile ihn nach den Kriterien und schreibe das Ergebnis nach `protokolle/schnell/<dateiname ohne .md>.json`. Führe dann `python3 .claude/skills/artikel-schnellpruefung/scripts/schnell.py pruefe <pfad>` aus und berichtige, was es bemängelt. Kein Internet. Ändere keine andere Datei. Antworte nur mit „fertig“.

3. **Übersicht bauen:** `python3 <skript> uebersicht`. Sie steht danach in `protokolle/schnellpruefung.md`. Die Ergebnisse der langen Fassungen erscheinen beim nächsten Build auch auf der Website unter `/qualitaet/`.
4. **Stichprobe:** Fünf Ergebnisse, darunter zwei rote und zwei grüne, selbst am Artikel nachsehen. Tragen die Zitate das Urteil? Wenn nicht, das im Bericht sagen.

Die Ampel vergibt das Skript nach festen Regeln, nicht das Modell. Das Skript prüft auch, ob jedes Zitat wörtlich im Artikel steht.

## Bericht für Elmar

Verteilung der Ampel und des Tons, die auffälligsten Muster über alle Artikel hinweg, die zehn Artikel mit dem größten Bedarf und eine Empfehlung, welche in die gründliche Prüfung (`artikel-pruefen`) gehen. Dazu der Satz, dass keine Tatsachen geprüft wurden.

## Wie genau das Ergebnis ist

In der Erprobung wurden vier Artikel zweimal gesichtet. Der Ton schwankte bei zweien um eine Stufe (zwischen 3 und 4), einzelne Felder zwischen `gut` und `teils`; Ampel und Hauptbefund können deshalb an der Grenze kippen. Einzelne Befunde sind falsch. Daraus folgt:

- Die Übersicht taugt für Reihenfolge und Muster, nicht als Note für einen einzelnen Artikel.
- Ein Unterschied zwischen Ton 3 und 4 allein ist kein Grund für eine Überarbeitung.
- Vor jeder Änderung den Befund am Text nachprüfen.
