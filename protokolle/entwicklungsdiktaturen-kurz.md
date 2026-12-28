# Prüfprotokoll: Erst reich, dann frei? Die Wette auf die harte Hand

- **Datei:** `content/querschnitt/entwicklungsdiktaturen-kurz.md`
- **Adresse:** `/artikel/entwicklungsdiktaturen-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Braucht Aufstieg eine harte Hand?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-28 | 802 | 1 | 3 | 2 | 11 | 4 |
| Überarbeitung 1 | | | | | | | |
| Prüfung 2 | 2026-12-28 | 801 | 1 | 2 | 2 | 1 | 0 |

**Abnahme:** nein (B01, B03, B04 offen)

## Prüfung 1

Geprüft am 2026-12-28, Stand f744f61, mit ungespeicherten Änderungen (Artikel noch nicht eingecheckt). Websuche: ja. Ganz gelesen: ja; gehört: Sprechprobe als Text.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 802 |
| Kapitel (`##`) | 4 |
| mittlere Satzlänge | 12,6 |
| Listen | 0 |
| `FEHLER` von pruefe.py | 2 (`fragen`, `stationen`; erscheinen auch bei veröffentlichten Kurzfassungen) |
| Hinweise von pruefe.py | Wortzahl, Kapitelzahl, kurze Kapitel (bei Kurzfassungen erwartbar) |
| Vorlesedauer | rund 6 Minuten |
| Klammern mit Jahreszahlen | 0 |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen der Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter | Frage, die es beantwortet | Anker (Szene, Mensch, Gegenstand) | Was hängen bleibt | Übergang ins nächste |
|---|---|---|---|---|---|
| Wohnungen und Gefängnisse | 168 | Was leistet Lee, was kostet es? | Brand, Minister | Leistung und Härte | gut |
| Stahl und ein Schneider | 184 | Park und Folgen | Stahlwerk, Jeon | Freiheit erzwungen | gut |
| Kupfer, Kredite, Paläste | 127 | Warum Zaire scheitert | Gbadolite | Geldquelle entscheidet | gut |
| Was die harte Hand erklärt | 178 | Antwort | fehlt | Möglich, nicht nötig | Links |

Auffällig: Eigenständig und gut gebaut. Zwei Stellen verrutschen in der Zeit (B01, B03).

### Behauptungen

| Nr. | Kapitel | Behauptung im Artikel | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einstieg | Lee weint am 9. August 1965 im Fernsehen | BiblioAsia | bestätigt | – |
| A02 | Einstieg | Kongo 1960 je Einwohner über Südkorea | Weltbank-Reihen | bestätigt | – |
| A03 | Wohnungen | Arbeitslosigkeit von rund 14 auf unter 4 Prozent | sg101.gov.sg | ungenau | B02 |
| A04 | Wohnungen | Über 31.000 Wohnungen in gut drei Jahren | gov.sg und roots.gov.sg | bestätigt | – |
| A05 | Wohnungen | Chia Thye Poh als Gefangener im Zusammenhang mit 1963 | Text der langen Fassung: Haft ab 1966 | ungenau | B03 |
| A06 | Stahl | Erstes Roheisen 1973, zu großen Teilen japanisches Geld | koreatimes.co.kr | bestätigt | – |
| A07 | Stahl | »Drei Jahre zuvor« zündet sich Jeon an (nach Parks Tod genannt) | Wikipedia: 13. November 1970 | falsch | B01 |
| A08 | Stahl | 1987 Wasserfolter, 29. Juni Direktwahl | Wikipedia | bestätigt | – |
| A09 | Kupfer | Lager leer verkauft; Flucht 1997 | globalsecurity.org | bestätigt | – |
| A10 | Harte Hand | Herrscher verändern das Wachstum in beide Richtungen | Jones/Olken, PDF | ungenau | B04 |
| A11 | Harte Hand | Mit Übergang zur Demokratie im Durchschnitt mehr | MIT News zu Acemoglu u. a. | bestätigt | – |

### Stärken

- Klare Wette als roter Faden.
- Schluss: „Aufstieg ist unter einer harten Hand möglich. Dass er sie braucht, ist nicht belegt.“
- Kapitelverweise in die lange Fassung stimmen.

### Befunde

**B01** · Fehler · schwer · Inhalt
- **Stelle:** Stahl: „Als Park starb, … Drei Jahre zuvor hatte sich in Seoul … Jeon Tae-il angezündet“
- **Problem:** Park starb 1979, Jeon 1970. Der Leser datiert den Tod auf 1976.
- **Beleg:** A07
- **Vorschlag:** „1970 hatte sich …“.
- **Status:** offen → P2 nicht behoben

**B02** · Fehler · mittel · Inhalt
- **Stelle:** Wohnungen: „Die Arbeitslosigkeit fiel von rund 14 Prozent auf unter 4 Prozent.“
- **Problem:** Ohne Jahresangabe liest man den Wert als Stand der Sechziger und frühen Siebziger; 1973 waren es noch rund 4,5 Prozent, unter 4 erst 1974.
- **Beleg:** A03, https://www.sg101.gov.sg/economy/growing-our-economy/1970/
- **Vorschlag:** Mit der langen Fassung angleichen.
- **Status:** offen → P2 bestätigt

**B03** · Schwäche · mittel · Inhalt
- **Stelle:** Wohnungen: „1963 kamen … in Haft. … Ein Gefangener, Chia Thye Poh, war erst 1998 wieder völlig frei.“
- **Problem:** Es klingt, als sei Chia 1963 verhaftet worden; er kam 1966 in Haft.
- **Beleg:** A05
- **Vorschlag:** Jahr 1966 nennen.
- **Status:** offen → P2 nicht behoben

**B04** · Mangel · mittel · Deutung
- **Stelle:** Harte Hand: „Für die eine Seite spricht, dass einzelne Herrscher das Wachstum messbar verändern“
- **Problem:** Es fehlt, dass dies vor allem in Autokratien gilt. So spricht der Satz für keine Seite.
- **Beleg:** A10
- **Vorschlag:** „in Diktaturen weit stärker als in Demokratien“.
- **Status:** offen → P2 nicht behoben

**B05** · Schwäche · leicht · Sprache
- **Stelle:** Wohnungen: „Vieles davon hätte … keine politischen Gefangenen … Ob der Wohlstand die Härte brauchte, ist damit gerade nicht bewiesen.“
- **Problem:** Drei Sätze sagen fast dasselbe, der letzte ist verdreht.
- **Vorschlag:** Auf zwei Sätze kürzen.
- **Status:** offen → P2 nicht behoben

**B06** · Schwäche · leicht · Deutung
- **Stelle:** Schluss: „klärt der Streit der Ökonomen“
- **Problem:** Der Streit klärt die Frage gerade nicht.
- **Vorschlag:** „davon handelt der Streit der Ökonomen“.
- **Status:** offen → P2 nicht behoben

### Urteil

Die Kurzfassung erzählt den Vergleich spannend und zieht den Leser zur langen Fassung. Durch „Drei Jahre zuvor“ datiert sie Jeons Tod falsch, und die Arbeitslosenzahl ist ungenau. Beides ist schnell zu beheben.

Die wichtigsten Maßnahmen, höchstens fünf:

1. Jeons Todesjahr nennen (B01).
2. Arbeitslosenzahl angleichen (B02).
3. Chia datieren und Autokratien ergänzen (B03, B04).

### Entscheidungen für Elmar

keine

## Prüfung 2

Geprüft am 2026-12-28, ganz gelesen. Kein git, kein Build. Eine Überarbeitung der Kurzfassung ist oben nicht eingetragen; am Text ist nur die Arbeitslosenzahl (B02) geändert.

### Messwerte

801 Wörter (vorher 802), 4 Kapitel, Satzlänge 12,6. `FEHLER` wie zuvor: `fragen`, `stationen`.

### Behauptungen

»Rund viereinhalb Prozent« an sg101.gov.sg (1970) bestätigt.

### Urteil

Nicht abgenommen: Die Datierung von Jeons Tod (»Drei Jahre zuvor«, B01) ist weiter falsch, Chia ist nicht auf 1966 datiert (B03), der Zusatz zu den Autokratien fehlt (B04). Keine neuen Befunde.

## Nachtrag 2026-12-28

B01, B03, B04, B05 und B06 behoben; von der Hauptsitzung geändert, nicht erneut in frischem Kontext geprüft.
