# Lesen und Hören

Jeder Artikel wird gelesen oder vorgelesen. Vorgelesen wird auf zwei Wegen: als Aufnahme mit der KI-Stimme (`site/src/lib/sprechtext.ts`, `zahlen.ts`, `aussprache.json`) oder, ohne Aufnahme, von der Stimme des Geräts (`site/src/komponenten/Vorlesen.astro`; sie schreibt Zahlen nicht um).

## Was die Stimme liest

| Element | Vorgelesen? |
|---|---|
| Titel, Überschriften samt Nummern, Absätze, Zitate, Listenpunkte | ja |
| Klammern, „(Quelle: …)“, Linktexte | ja |
| Tabellen, Bilder, Bildunterschriften, Fußnoten `[1]` | nein |
| Kapitel, deren `##`-Überschrift mit Quellen, Literatur, Anmerkungen oder Weiterführende **beginnt** | nein |

„## 19. Weiterführende Quellen“ beginnt mit „19.“ und wird deshalb mitgelesen. Das Quellenkapitel trägt keine Nummer.

## Regeln

**Jahre und Zahlen**
- Keine Schrägstrich-Jahre: „1911/12“ wird zu „neunzehnhundertelf/12“. Schreiben: „1911 und 1912“, „im Winter 1916 auf 1917“.
- Keine Häufung: höchstens zwei, drei Zahlen pro Satz. Beim Hören hilft ein Vergleich mehr als die dritte Ziffer.
- Zeitsprünge ansagen („Dreißig Jahre später“), nicht nur eine Jahreszahl wechseln.

**Klammern**
- Lebensdaten und Regierungszeiten in Klammern werden zu langen Zahlwortketten. Nur setzen, wo sie zum Verstehen nötig sind, sonst in den Satz holen oder weglassen.
- Keine Erklärungen, die man beim Hören als Teil des Satzes missversteht.

**Belege**
- Nie „(Quelle: seite.org)“ in den Text. Ein Link liegt auf Wörtern des Satzes: `laut der [Volkszählung von 2025](https://…)`.

**Listen**
- Jeder Punkt wird wie ein eigener Satz gelesen; aus „im Norden,“ wird „im Norden,.“. Darum: wenige Listen, und wenn, dann Punkte als vollständige Sätze mit Satzzeichen am Ende, ohne „und“ oder „sowie“ am Zeilenanfang.

**Überschriften**
- Werden gesprochen. Kurz, erzählend, ohne Unternummern wie „1.1“, ohne Zeitangaben-Ketten.
- Fette Zeilen als heimliche Zwischenüberschriften vermeiden: Beim Hören klingen sie wie verirrte Halbsätze.

**Sätze**
- Selten über 30 Wörter. Keine langen Einschübe zwischen Subjekt und Verb.
- Nach ein, zwei Sätzen den Namen wiederholen statt „dieser“, „jener“, „ersterer“.
- Neue fremde Namen mit einer kurzen Einordnung einführen („der Wesir Nizam al-Mulk“).

**Zeichen und Abkürzungen**
- Abkürzungen ausschreiben, außer denen in `aussprache.json` und geläufigen wie USA oder DNA.
- Keine Formeln, Pfeile, `=`, `/`, `&` im Fließtext.

**Tabellen und Bilder**
- Was man wissen muss, steht auch im Text.

**Herrschernamen** wie „Wilhelm II.“ bleiben so geschrieben. Ob die Stimme sie richtig spricht, ist am Skript nicht zu erkennen: beim Anhören prüfen und Fehler melden.
