# Prüfprotokoll: Die Träger (Kurzfassung)

- **Datei:** `content/querschnitt/domestizierung-pferd-esel-kamel-kurz.md`
- **Adresse:** `/artikel/domestizierung-pferd-esel-kamel-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Was geschieht mit Menschen, die sich plötzlich weiter bewegen können, als ihre Beine tragen, und wer bezahlt dafür?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | 835 | 0 | 4 | 4 | 10 | 1 |
| Überarbeitung 1 | 2026-12-29 | 864 | 0 | 0 | 0 | | |
| Prüfung 2 | | | | | | | |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2026-12-29, Stand c036c00, Artikel noch nicht in git. Websuche: ja. Ganz gelesen: ja, mit der langen Fassung verglichen. Build nicht ausgeführt.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 835 (lang: 5147) |
| Kapitel (`##`) | 4 |
| mittlere Satzlänge | 11,5 Wörter |
| Listen | 0 |
| `FEHLER` von pruefe_kurz.py | 0 (pruefe.py vermisst `fragen` und `stationen`, die eine Kurzfassung nicht hat) |
| Hinweise von pruefe_kurz.py | 1 (viel wörtlich übernommen) |
| Vorlesedauer | etwa 6 Minuten |
| weitere Meldungen der Sprechprobe | keine |

### Gliederungsprobe

| Kapitel | Frage, die es beantwortet | Anker | Was hängen bleibt | Übergang |
|---|---|---|---|---|
| Einstieg | Worum geht es? | Pferch in Botai | Unsere Pferde kommen von anderswo | gut |
| Zuerst kam der Esel | Was leistete der Esel? | Abydos, Assur | Der frühe Träger | gut |
| Ein Pferd verdrängt alle anderen | Woher kommt das Hauspferd, was bewirkte es? | Genome, Wagen | Neue Linie, Macht | gut |
| Das Kamel schafft das Rad ab | Was änderte das Kamel? | Taghaza | Träger statt Wagen | Lama und Amerika nur angehängt |
| Wer trägt wen | Wer zahlt? | Kriegspferde, Esel | Andere zahlen | Schluss und offene Fäden |

### Behauptungen

| Nr. | Kapitel | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einstieg | Unsere Pferde stammen nicht von denen aus Botai ab | [Wikipedia](https://en.wikipedia.org/wiki/Botai_culture) | ungenau | B01 |
| A02 | Esel | Einmal domestiziert, Ostafrika, um 5000 v. Chr. | [EurekAlert](https://www.eurekalert.org/news-releases/963774) | bestätigt | |
| A03 | Esel | Abydos: zehn Esel beim König, Gelenkschäden | [Washington University](https://source.washu.edu/2008/03/domestication-of-the-donkey/) | bestätigt | |
| A04 | Esel | Assur: Esel, Zinn, rund tausend Kilometer, Silber zurück | [Wikipedia](https://en.wikipedia.org/wiki/Old_Assyrian_period) | bestätigt | |
| A05 | Esel | Kunga: Eselstute und wilder Halbesel, Kriegswagen, teuer, unfruchtbar | [CNRS](https://cnrs.fr/en/node/6421) | bestätigt | B05 (Reihenfolge) |
| A06 | Pferd | Nordkaukasus, ab etwa 2200 v. Chr., Atlantik bis Mongolei, Wesen und Rücken | [CNRS](https://www.cnrs.fr/en/press/origin-domestic-horses-finally-established) | bestätigt | |
| A07 | Pferd | Chinesischer Kaiser führte Krieg um Pferde | [Wikipedia](https://en.wikipedia.org/wiki/War_of_the_Heavenly_Horses) | bestätigt | |
| A08 | Kamel | Wagen verschwindet, Kamel billiger, enge Gassen mit Stufen | [Aramco World](https://archive.aramcoworld.com/issue/197303/why.they.lost.the.wheel.htm) | bestätigt | |
| A09 | Kamel | Ibn Battuta 1352 in Taghaza, Häuser aus Salz | [Wikipedia](https://en.wikipedia.org/wiki/Taghaza) | bestätigt | |
| A10 | Schluss | Schlachtung für Eselhaut, Verbot der Afrikanischen Union 2024 für 15 Jahre; „jährlich Millionen“ | [ISS](https://issafrica.org/iss-today/au-ban-on-gruesome-donkey-skin-trade-is-a-game-changer) | bestätigt (Zahl von der Donkey Sanctuary) | |

### Stärken

- Eigene Erzählung mit offenem Schluss, nicht bloß gekürzt: Einstieg am Pferch, Rückkehr nach Botai.
- Streit um Botai und um das Reiten bleibt als Streit erkennbar.
- Kurze Sätze, wenige Namen, gut hörbar.

### Befunde

**B01** · Fehler · mittel · Inhalt
- **Stelle:** Einstieg: „Sicher ist etwas anderes: Unsere Pferde stammen nicht von diesen ab. Nur ein winziger Rest ...“
- **Problem:** Der erste Satz widerspricht dem zweiten und ist härter als die lange Fassung („nicht die Stammeltern“).
- **Beleg:** A01
- **Vorschlag:** „Die Stammeltern unserer Pferde sind es nicht.“
- **Status:** offen → Ü1 behoben

**B02** · Fehler · mittel · Sprache
- **Stelle:** Ein Pferd verdrängt alle anderen: „Ihre Nachkommen breiteten sich ... aus, und wenige Jahrhunderte später hatte sie die Wildbestände ... verdrängt.“
- **Problem:** „hatte sie“ hat kein Bezugswort; der Satz klingt beim Vorlesen falsch.
- **Vorschlag:** „... hatten sie die anderen Bestände ... verdrängt.“
- **Status:** offen → Ü1 behoben

**B03** · Fehler · mittel · Deutung
- **Stelle:** Ein Pferd verdrängt alle anderen: „Unbestritten ist, was die neue Linie ermöglichte.“
- **Problem:** Sicherer als die lange Fassung, die zu Pferdelinie und Streitwagen sagt: „Was davon das andere gezogen hat, lässt sich nicht sicher sagen.“
- **Vorschlag:** „Klar ist, wozu Menschen Pferde bald brauchten.“
- **Status:** offen → Ü1 behoben

**B04** · Mangel · mittel · Aufbau
- **Stelle:** Schluss: „Ob je jemand ernsthaft versucht hat, Zebras zu züchten ... steht unter ...“
- **Problem:** Die lange Fassung beantwortet das nicht, sie lässt die Frage offen. Der Verweis verspricht zu viel.
- **Vorschlag:** „Warum das Zebra und der Elefant nie zu Haustieren wurden und was daran ungeklärt ist, steht unter ...“
- **Status:** offen → Ü1 behoben

**B05** · Schwäche · leicht · Deutung
- **Stelle:** Zuerst kam der Esel: „Um 1900 vor Christus ... Manchen Herren war der Esel nicht gut genug ... Dann kam aus der Steppe ein Konkurrent.“
- **Problem:** Ohne Jahreszahl wirken die Kunga jünger als der Handel von Assur; sie sind älter.
- **Vorschlag:** „Schon Jahrhunderte vorher ...“
- **Status:** offen → Ü1 behoben

**B06** · Schwäche · leicht · Sprache
- **Stelle:** „Die Forscher vermuten“; Schluss: „ausgerechnet als Verwandte der berühmten Wildpferde“
- **Problem:** Weder Forscher noch Wildpferde wurden vorher eingeführt.
- **Vorschlag:** „Genforscher vermuten“; „als Verwandte der Przewalski-Pferde, die lange als letzte Wildpferde galten“.
- **Status:** offen → Ü1 behoben

**B07** · Feinschliff · leicht · Deutung
- **Stelle:** Einstieg: „Um 3500 vor Christus steht ein Mann an einem Pferch.“
- **Problem:** Die ausgemalte Szene ist weniger deutlich als solche gekennzeichnet als in der langen Fassung.
- **Vorschlag:** „So ungefähr kann man es sich vorstellen“ einfügen.
- **Status:** offen → Ü1 behoben

**B08** · Feinschliff · leicht · Sprache
- **Stelle:** etwa „Züchter ließen die Stuten früh und oft gebären“, „Ehre und Verschleiß lagen dicht beieinander“
- **Problem:** Sätze wörtlich aus der langen Fassung; wer weiterliest, hört sie zweimal.
- **Vorschlag:** Umformulieren.
- **Status:** offen → Ü1 behoben

### Urteil

Die Kurzfassung trägt als eigene Erzählung und gibt die Fakten überwiegend richtig wieder. Nicht abgenommen: Vier mittlere Befunde sind offen (B01 bis B04).

Die wichtigsten Maßnahmen:

1. Botai-Satz angleichen (B01).
2. Grammatikfehler beheben (B02).
3. „Unbestritten“ abschwächen (B03).
4. Zebra-Verweis ehrlich formulieren (B04).

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Am 2026-12-29. Alle 8 Befunde behoben.

| Befund | Was daraus wurde |
|---|---|
| B01 | „Die Stammeltern unserer Pferde sind es jedenfalls nicht.“ |
| B02 | „Nach wenigen Jahrhunderten hatten sie zwischen Atlantik und Mongolei die anderen Bestände abgelöst.“ |
| B03 | „Klar ist, wozu Menschen Pferde bald brauchten.“ |
| B04 | „Warum Zebra und Elefant nie zu Haustieren wurden und was daran ungeklärt ist, steht unter ...“ |
| B05 | „Schon Jahrhunderte vorher war manchen Herren der Esel nicht gut genug gewesen.“ |
| B06 | „Genforscher vermuten“; Przewalski-Pferde eingeführt. |
| B07 | „So ungefähr kann man es sich vorstellen.“ |
| B08 | Wörtlich übernommene Sätze neu formuliert. |

864 Wörter, pruefe_kurz.py ohne FEHLER, Sprechprobe ohne Meldungen. Build nicht ausgeführt.
