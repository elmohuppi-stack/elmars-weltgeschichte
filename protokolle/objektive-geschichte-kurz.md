# Prüfprotokoll: Zwei Länder in denselben Akten

- **Datei:** `content/querschnitt/objektive-geschichte-kurz.md`
- **Adresse:** `/artikel/objektive-geschichte-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Ist Objektivität in der Geschichtsschreibung ein Ziel, ein Verfahren oder eine Täuschung?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | 497 | 0 | 3 | 3 | 10 | 3 |
| Überarbeitung 1 | 2026-12-29 | 852 | 0 | 0 | 0 | – | – |
| Prüfung 2 | 2026-12-29 | 852 | 0 | 0 | 1 | 3 | 1 |

**Abnahme:** abgenommen (Prüfung 2), Build noch offen

## Prüfung 1

Geprüft am 2026-12-29, Stand 341782f, mit ungespeicherten Änderungen (Artikel noch nicht eingecheckt). Websuche: ja. Ganz gelesen: ja; gehört: keine Aufnahme vorhanden, nur Sprechprobe.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 497 |
| Kapitel (`##`) | 4 (pruefe.py zählt 2) |
| mittlere Satzlänge | 12,1 |
| Listen | 0 |
| `FEHLER` von pruefe.py | 3: `fragen` fehlt, `stationen` fehlt, weniger als 5 Quellen. Alle drei sind laut Skill artikel-kurzfassung so vorgesehen (keine fragen und stationen, drei bis fünf Quellen) und kein Befund; das Skript kennt die Kurzfassung hier nicht |
| Hinweise von pruefe.py | keine weiteren festgehalten |
| Vorlesedauer | rund 6 Minuten |
| Klammern mit Jahreszahlen | 0 |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen der Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter | Frage, die es beantwortet | Anker (Szene, Mensch, Gegenstand) | Was hängen bleibt | Übergang ins nächste |
|---|---|---|---|---|---|
| (Einstieg) | 111 | Warum die Frage? | abgesagte Reise | zwei Länder | gut |
| Ein Papier, das alle kannten und niemand | 215 | Worum ging der Streit? | Septemberprogramm | verschiedene Fragen | gut |
| Vier Zweifel | 160 | Was spricht gegen Objektivität? | Fische | Standpunkt schreibt mit | gut |
| Wo die Quellen Nein sagen | 139 | Wo ist die Grenze? | Vetorecht, Tagebuch | widerlegen ja | gut |
| Ein Ziel, das man prüfen kann | 178 | Antwort | Reise | Verfahren | Ende, Verweise |

Auffällig: „Vier Zweifel“ drängt vier Namen auf 160 Wörter. Die Überschrift zählt vier, der Text ist eher Aufzählung als Erzählung.

### Behauptungen

| Nr. | Kapitel | Behauptung im Artikel | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einstieg | Frühjahr 1964: Reise gestrichen, Geld war zugesagt, Ritter beim Außenminister | https://de.wikipedia.org/wiki/Fischer-Kontroverse | bestätigt | – |
| A02 | Ein Papier | Septemberprogramm 1961 erstmals gedruckt, Inhalt | https://zeitgeschichte-digital.de/doks/files/295/docupedia_grosse_kracht_fischer_weltmacht_v1_de_2011.pdf | bestätigt | – |
| A03 | Ein Papier | Ein Historiker sah das Papier 1942 und schwieg | https://de.wikipedia.org/wiki/Fischer-Kontroverse | nicht prüfbar | – |
| A04 | Ein Papier | Deutsche Kritiker hielten Clark vor, Berlins Verantwortung zu verkleinern | https://en.wikipedia.org/wiki/The_Sleepwalkers:_How_Europe_Went_to_War_in_1914 | bestätigt | B06 |
| A05 | Vier Zweifel | Nietzsche 1874: wem Historie nützt, drei Arten | https://www.projekt-gutenberg.org/authors/friedrich-wilhelm-nietzsche/books/unzeitgemaesse-betrachtungen/chapter/3 | bestätigt | – |
| A06 | Vier Zweifel | Carr 1961: Fische beim Händler und im Meer | https://cooperative-individualism.org/carr-edward_historian-and-his-facts-1961.htm | bestätigt | – |
| A07 | Vier Zweifel | White: heitere Erzählung des Völkermords lasse sich an den Tatsachen zurückweisen | https://hrcak.srce.hr/file/1474 | ungenau | B02 |
| A08 | Quellen | Koselleck 1977, Vetorecht | https://zeitgeschichte-digital.de/doks/files/570/docupedia_jordan_vetorecht_quellen_v1_de_2010.pdf | bestätigt | – |
| A09 | Quellen | Juli-Seiten: über die Echtheit erbittert gestritten | https://badw.de/fileadmin/pub/akademieAktuell/2008/27/07_Afflerbach.pdf , https://de.wikipedia.org/wiki/Kurt_Riezler | ungenau | B03 |
| A10 | Ziel | US-Gelehrtenorganisation bezahlte die Fahrt | https://de.wikipedia.org/wiki/Fischer-Kontroverse | bestätigt | – |

Die drei Sprungmarken (#kapitel-4, -8, -9) führen nach der Zählung in `site/src/lib/text.ts` zu den genannten Kapiteln. Die schweren Befunde der langen Fassung (Große Kracht, Erdmann) kommen in der Kurzfassung nicht vor.

### Stärken

- Einstieg mit der Reise und Rückkehr zu ihr am Schluss.
- Der Gegensatz Absichten gegen Wechselwirkungen in zwei Sätzen.
- Die Leseprobe mit drei Fragen am Ende und die drei gezielten Verweise.

### Befunde

**B01** · Fehler · mittel · Sprache
- **Stelle:** Zwischenüberschrift „Ein Papier, das alle kannten und niemand“
- **Problem:** Der Satz bricht hörbar ab und ist grammatisch schief („niemand“ braucht „kannte“).
- **Vorschlag:** Etwa „Ein Papier, das niemand beim Namen nannte“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B02** · Fehler · mittel · Inhalt
- **Stelle:** Vier Zweifel: „White hielt dagegen, eine heitere Erzählung davon lasse sich an den Tatsachen zurückweisen.“
- **Problem:** Whites Bedingung fehlt: nur wenn die komische oder idyllische Erzählung als wörtliche Darstellung auftritt. Ohne sie widerspricht der Satz der langen Fassung, die auch „Maus“ nennt.
- **Beleg:** A07, https://hrcak.srce.hr/file/1474
- **Vorschlag:** Bedingung ergänzen: „eine heitere Erzählung, die sich als wörtlich ausgibt“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B03** · Mangel · mittel · Deutung
- **Stelle:** Wo die Quellen Nein sagen: „Gerade die Seiten vom Juli 1914 liegen in einer Form vor, über deren Echtheit erbittert gestritten wurde.“
- **Problem:** Der Ausgang fehlt. Der Hörer hält die Quelle für zweifelhaft; laut Ullrich 1997, den die lange Fassung zitiert, haben sich die Zweifel im Wesentlichen nicht bestätigt.
- **Beleg:** A09, https://de.wikipedia.org/wiki/Kurt_Riezler
- **Vorschlag:** Halbsatz zum Ausgang anfügen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B04** · Mangel · leicht · Hören
- **Stelle:** Vier Zweifel: „Beliebig wird sie dadurch nicht, denn ...“ (eigener Absatz)
- **Problem:** Nach dem Absatzwechsel ist unklar, was „sie“ ist.
- **Vorschlag:** An den vorigen Absatz anschließen und „Die Geschichte“ sagen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B05** · Schwäche · leicht · Sprache
- **Stelle:** Ein Ziel: „Wer das eine als das andere ausgibt, streitet am Gegenüber vorbei.“
- **Problem:** „Das eine“ und „das andere“ haben nach drei genannten Ebenen keinen klaren Bezug.
- **Vorschlag:** „Wer ein Urteil als Tatsache ausgibt, redet am Gegenüber vorbei.“
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B06** · Feinschliff · leicht · Inhalt
- **Stelle:** Ein Papier: „Deutsche Kritiker hielten ihm vor“
- **Problem:** Von den in der langen Fassung genannten Kritikern arbeitet Annika Mombauer in Großbritannien.
- **Vorschlag:** „Vor allem in Deutschland hielten Kritiker ihm vor“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

### Urteil

Die Kurzfassung erzählt eigenständig, bleibt nah an der langen und macht neugierig. Tatsachenfehler von Gewicht fanden sich nicht. Zwei Verkürzungen (White, Echtheit der Julinotizen) verschieben aber das Bild, und eine Überschrift ist missglückt.

Die wichtigsten Maßnahmen, höchstens fünf:

1. Überschrift neu fassen (B01).
2. Whites Bedingung ergänzen (B02).
3. Ausgang des Echtheitsstreits nennen (B03).

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Überarbeitet am 2026-12-29. Geändert: Ein Papier, Vier Zweifel, Wo die Quellen Nein sagen, Ziel. Wörter vorher und nachher: 827 und 852 (pruefe_kurz.py).

| Befund | Was getan wurde | Status |
|---|---|---|
| B01 | Überschrift: „Ein Papier, das bald jeder kannte“ | behoben |
| B02 | Bedingung ergänzt: nur wenn als wörtliche Darstellung ausgegeben (https://hrcak.srce.hr/file/1474) | behoben |
| B03 | Ausgang des Echtheitsstreits nach Volker Ullrich 1997 ergänzt (https://badw.de/fileadmin/pub/akademieAktuell/2008/27/07_Afflerbach.pdf) | behoben |
| B04 | Croce-Satz an den vorigen Absatz angeschlossen, „die Geschichte“ statt „sie“ | behoben |
| B05 | „Wer ein Urteil als Tatsache ausgibt, redet am Gegenüber vorbei.“ | behoben |
| B06 | „Vor allem in Deutschland hielten Kritiker ihm vor“ | behoben |

Neu hinzugekommene Tatsachen, jede mit Quelle (sie gehören in der nächsten Prüfung auf die Behauptungsliste):

- Ullrichs Urteil von 1997 zur Echtheit: https://badw.de/fileadmin/pub/akademieAktuell/2008/27/07_Afflerbach.pdf
- Herzfeld-Satz wie in der langen Fassung auf „soll“ zurückgenommen (ohne eigenen Befund)

Messwerte danach: 852 Wörter, mittlere Satzlänge 12,0, Vorlesedauer etwa 6 Minuten, pruefe_kurz.py und Sprechprobe ohne Meldungen.

## Prüfung 2

Geprüft am 2026-12-29. Websuche: ja. Ganz gelesen: ja. Kein Diff möglich (noch nicht eingecheckt).

### Messwerte

pruefe_kurz.py: 852 Wörter, Satzlänge 12,0, keine `FEHLER`, die drei Sprungmarken treffen die genannten Kapitel. Die drei Meldungen von pruefe.py (`fragen`, `stationen`, Quellenzahl) sind für Kurzfassungen kein Befund. Sprechprobe ohne Meldungen, etwa 6 Minuten. Build nicht gelaufen (Auftrag).

### Befunde B01 bis B06

Alle am Text nachgesehen und `bestätigt`. Stärken erhalten.

### Neue und geänderte Behauptungen

| Nr. | Behauptung | Quelle (geöffnet) | Ergebnis | Befund |
|---|---|---|---|---|
| K01 | Ullrich 1997: Zweifel an der Echtheit im Wesentlichen nicht bestätigt | https://badw.de/fileadmin/pub/akademieAktuell/2008/27/07_Afflerbach.pdf | bestätigt | – |
| K02 | White: Zurückweisung, wenn als wörtliche Darstellung ausgegeben | https://hrcak.srce.hr/file/1474 | ungenau | B07 |
| K03 | Ein Historiker „soll“ das Papier 1942 gesehen haben | https://de.wikipedia.org/wiki/Fischer-Kontroverse | bestätigt (so wiedergegeben) | – |

### Neuer Befund

**B07** · Mangel · leicht · Inhalt
- **Stelle:** Vier Zweifel: „und das als wörtliche Darstellung ausgibt, den dürfe man mit den Tatsachen zurückweisen“
- **Problem:** Whites zweite Bedingung (die Erzählform wird als den Tatsachen innewohnend ausgegeben) fehlt, wie in der langen Fassung (dort B18).
- **Beleg:** https://hrcak.srce.hr/file/1474
- **Vorschlag:** Zusammen mit der langen Fassung in einem Halbsatz ergänzen.
- **Status:** behoben nach Prüfung 2, wie vorgeschlagen.

### Abnahme

1. Kein schwerer Befund offen: erfüllt.
2. Alle mittleren Befunde `bestätigt`: erfüllt.
3. Skripte ohne einschlägigen `FEHLER`: erfüllt. Build: nicht gelaufen, noch nachzuholen.
4. Nichts Erkennbares verloren (ohne Diff), neue Behauptungen geprüft: erfüllt.

**Urteil: abgenommen, unter dem Vorbehalt, dass der Build fehlerfrei läuft.**

**Nachtrag 2026-12-29:** Build mit allen Fassungen fehlerfrei, interne Verweise geprüft. Damit abgenommen.
