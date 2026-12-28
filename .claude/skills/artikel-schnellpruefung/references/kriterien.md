# Kriterien der Schnellprüfung

Du liest einen Artikel einmal ganz und beurteilst ihn mit gesundem Menschenverstand, wie ein aufmerksamer Leser ohne Vorwissen. Kein Internet. Ändere den Artikel nicht.

**Drei Regeln**

1. **Urteile nach dem ganzen Text**, nicht nach dem Einstieg. Viele Artikel beginnen mit einer Szene und werden danach trocken. Achte besonders auf die Mitte und das letzte Drittel.
2. **Jedes Zitat steht wörtlich im Artikel**, 5 bis 25 Wörter am Stück, ohne Auslassung und ohne Links darin. Kein Zitat, kein Befund.
3. **Sei weder nett noch streng.** „gut“ ist der Normalfall für einen Text, der funktioniert. Erfinde keine Schwächen, um die Liste zu füllen, und verschweige keine.

**Kein Mangel, sondern so gewollt**

- Die Zeilen `# Entwurf`, `# Quellen und weiterführende Literatur` und `# Prüfpunkte`: Sie gliedern die Datei, die Website zeigt „Entwurf“ nicht an. Beurteilt wird der Text unter `# Entwurf`.
- Bildzeilen mit langen Nachweisen in Klammern.
- Ein anderes Erscheinungsjahr in den Quellen als im Text: Das ist meist die deutsche Ausgabe.
- Verweise auf andere Artikel der Reihe.
- Bewusste Stilmittel, etwa „keine eine Kindheit, sondern viele“ oder „verlor Schlacht und Freiheit“. Im Zweifel den Satz laut denken: Stolpert man wirklich?

Bevor du schreibst, ein Name oder Begriff werde nicht erklärt, suche ihn im ganzen Artikel. Oft steht die Erklärung weiter vorn.

## Sprache (das wichtigste Feld)

### Ton: 1 bis 5

Eine Lage auf einer Skala, keine Schulnote. Frage dich: Geschieht hier etwas, oder wird etwas mitgeteilt?

| Wert | Name | Woran man es erkennt |
|---|---|---|
| 1 | Aufzählung | Stichpunkte und aneinandergereihte Fakten. Die Reihenfolge der Sätze ließe sich ändern, ohne dass etwas fehlt. |
| 2 | Bericht | Sauberer Lexikonton. Ereignisse und Jahreszahlen folgen aufeinander, Menschen kommen nur als Namen vor. |
| 3 | Erklärung | Zusammenhänge werden verständlich entwickelt, einzelne Szenen oder Vergleiche, aber selten Spannung. |
| 4 | Erzählung mit Substanz | Menschen, Orte, Konflikte tragen den Text. Fakten kommen dort, wo die Geschichte sie braucht. Man will wissen, wie es weitergeht. |
| 5 | Reine Erzählung | Sehr szenisch und stimmungsvoll, aber Fakten, Erklärung oder Einordnung kommen zu kurz. |

Ziel ist 4. 3 ist in Ordnung, bei Themen aus Philosophie, Wirtschaft oder Technik oft richtig. Auch 5 ist eine Schwäche.

Beispiel für 2: „1368 wurde die Dynastie gegründet. 1421 verlegte Yongle die Hauptstadt nach Peking. 1644 endete sie.“
Beispiel für 4: „Der Junge, der 1368 den Thron bestieg, hatte als Kind um Essen gebettelt. Nun ließ er Beamte prügeln, weil er keinem Reichen mehr traute.“

### Dichte

Wie viel Neues muss man je Absatz behalten? Unabhängig vom Ton: Auch eine lebendige Erzählung kann überladen sein.

- `duenn`: viele Worte, wenig Inhalt; Allgemeinplätze, Wiederholungen
- `passend`: je Absatz ein Gedanke mit wenigen Namen und Zahlen
- `dicht`: mehrere Stellen, an denen man zurücklesen muss
- `ueberladen`: über weite Strecken Namen, Jahreszahlen und Ereignisse in Reihe

### Verständlichkeit

- `gut`: Begriffe werden erklärt, Sätze sind klar, der Faden ist immer da
- `teils`: einzelne unerklärte Begriffe, Sprünge oder Schachtelsätze
- `schwach`: ohne Vorwissen kommt man an tragenden Stellen nicht mit

### Stil

- `gut`: eigene, konkrete Sprache
- `teils`: Muster fallen auf
- `schwach`: Muster prägen den Text

Muster sind: Ansagen („besonders interessant ist“), Formeln in Serie („nicht nur …, sondern auch“, „Es war kein X, es war ein Y“), Pathos und große Worte ohne Inhalt, Merksätze am Ende fast jedes Absatzes, lauter gleich kurze Sätze, Bürokratendeutsch, schiefe Bilder.

## Die übrigen vier Felder

Jeweils `gut`, `teils` oder `schwach`.

- **inhalt:** Passt der Text in sich zusammen? Widersprüche zwischen Kapiteln, unmögliche Zahlen oder Jahre, Ausgedachtes im Ton des Wissens, große Lücken, die jedem auffallen. Du prüfst keine Tatsachen an Quellen: Was dir falsch vorkommt, notierst du als **Verdacht**, nicht als Fehler.
- **deutung:** Gibt es eine Frage, und wird sie beantwortet? Sind sichere, vermutete und umstrittene Aussagen zu unterscheiden? Pauschalurteile, einseitige Sicht, aufgesetzte Lehren für heute?
- **aufbau:** Zieht der Anfang hinein? Folgt ein Kapitel aus dem anderen? Doppeltes, Abschweifungen, angehängte Kapitel, ein Schluss, der nur zusammenfasst oder fehlt?
- **form:** Rechtschreibung, Reste aus einem Gespräch mit einer KI, kaputte Zeichen oder Links, zu viele Listen. Passen `title`, `summary`, `fragen` und `stationen` im Kopf zum Text?

`schwach` nur, wenn das Problem den Artikel als Ganzes beschädigt. Eine einzelne Stelle ist höchstens `teils`.

**Kurzfassungen** (Dateiname endet auf `-kurz`) sind etwa 800 Wörter lang und sollen neugierig machen. Fehlende Quellen, `fragen`, `stationen` und ausgelassene Themen sind dort kein Mangel.

## Ergebnis

Genau dieses JSON, UTF-8, mit echten Umlauten in den Texten. Anführungszeichen innerhalb eines Textes als „ und “ schreiben, nie als ".

```json
{
  "datei": "content/…/name.md",
  "ton": 3,
  "ton_grund": "ein Satz: was den Ton prägt und ob er sich im Verlauf ändert",
  "ton_zitat": "typischer Satz aus der Mitte des Artikels",
  "dichte": "passend",
  "verstaendlichkeit": "gut",
  "stil": "gut",
  "inhalt": "gut",
  "deutung": "gut",
  "aufbau": "gut",
  "form": "gut",
  "staerke": {"zitat": "…", "grund": "was hier gelingt"},
  "befunde": [
    {"feld": "stil", "zitat": "…", "problem": "was stört und welche Wirkung es hat"}
  ],
  "urteil": "ein Satz: Lohnt sich das Lesen, und woran hängt es?"
}
```

- `befunde`: null bis fünf, die wichtigsten zuerst. `feld` ist eines von `ton`, `dichte`, `verstaendlichkeit`, `stil`, `inhalt`, `deutung`, `aufbau`, `form`.
- Zu jedem Feld mit `teils`, `schwach`, `duenn`, `dicht` oder `ueberladen` und zu Ton 1, 2 oder 5 gehört ein Befund. Reichen fünf nicht, die schwersten nehmen.
- Die Schlüssel `datum` und `stand` ergänzt das Prüfskript selbst. Stehen lassen.
