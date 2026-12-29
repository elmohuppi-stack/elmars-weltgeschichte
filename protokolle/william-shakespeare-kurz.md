# Prüfprotokoll: Shakespeare: Viel Geld in den Akten, wenig vom Herzen

- **Datei:** `content/epochen/neuzeit/william-shakespeare-kurz.md`
- **Adresse:** `/artikel/william-shakespeare-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Wie wurde aus diesem Mann ein Autor, den die Welt noch immer spielt? Und weshalb kennen wir seine Verträge genau, seine Gefühle aber kaum?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | 1176 | 0 | 7 | 5 | 12 | 3 |

**Abnahme:** offen (alle Befunde am 2026-12-29 behoben, noch nicht erneut geprüft)

## Prüfung 1

Geprüft am 2026-12-29, Stand 67d6ac8, Artikel noch nicht in Git erfasst. Websuche: ja. Ganz gelesen: ja, mit der langen Fassung verglichen; gehört: ganzer Text in der Sprechprobe. Kein Build.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 1176 (lang: 8649) |
| Kapitel (`##`) | 5 |
| mittlere Satzlänge | 11,0 (pruefe_kurz.py: 10,8) |
| Listen | 0 |
| `FEHLER` von pruefe.py | 2: `fragen`, `stationen` fehlen (bei Kurzfassungen so gewollt) |
| Hinweise von pruefe_kurz.py | Länge über einem Zehntel (im erlaubten Rahmen); wörtlich übernommen (Bildzeilen) |
| Vorlesedauer | etwa 7 Minuten |
| Aufnahme | keine gemeldet |

Die Kapitellinks (13, 19, 20) zeigen auf die richtigen Kapitel.

### Gliederungsprobe

| Kapitel | Frage | Anker | Was hängen bleibt | Übergang |
|---|---|---|---|---|
| Ein Haus, das herunterkommt | Woher kommt er? | Vater, Streitschrift | Abstieg, dann Erfolg in London | gut |
| Teilhaber statt Lieferant | Wie verdiente er? | Stehplatz, Globe | Teilhaber | gut („Wohin ging das Geld?“) |
| Malz im Speicher | Was tat er mit dem Geld? | Malz, Hamnet | Besitz in Stratford | schwach |
| Was die Stücke verschweigen | Verraten die Werke ihn? | Testament | Ton unbekannt | schwach |
| Bürger mit Feder | Antwort | Quiney | Konstruktion, Überlieferung | Weiterlesen |

### Behauptungen

| Nr. | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Quiney-Brief: 30 Pfund, Steuer, einziger Brief an Shakespeare | https://www.shakespeare.org.uk/explore-shakespeare/blogs/quiney-letter-25th-october-1598/ | bestätigt | – |
| A02 | Lateinschule kostenlos | https://en.wikipedia.org/wiki/Life_of_William_Shakespeare | bestätigt | – |
| A03 | Niedergang des Vaters ab etwa 1576, Ursache unklar | wie A02 | bestätigt | – |
| A04 | New Place 1597, eines der größten Häuser | wie A02 | bestätigt | – |
| A05 | Zehn Quarter Malz, Deutung umstritten | wie A02 | bestätigt | – |
| A06 | Acht Teilhaber, Schutzherr | https://en.wikipedia.org/wiki/Lord_Chamberlain%27s_Men | bestätigt | – |
| A07 | „ließ die Truppe ein altes Theater nachts abbauen“ | https://en.wikipedia.org/wiki/Globe_Theatre | ungenau | B05 |
| A08 | Shakespeare gehörte ein Teil des Globe | wie A07 | bestätigt | – |
| A09 | „zweitbestes Bett“, nachgetragen | https://en.wikipedia.org/wiki/Shakespeare%27s_will | bestätigt | B06, B07 |
| A10 | Bezahlte Aufführung am Vorabend des Aufstands | https://en.wikipedia.org/wiki/Essex%27s_Rebellion | bestätigt | – |
| A11 | „Die Stücke“ sammelten zwei Kollegen in einem Band | https://en.wikipedia.org/wiki/First_Folio (36 Stücke, einige fehlen) | ungenau | B11 |
| A12 | Dichter sahen nach dem Verkauf nichts von den Einnahmen | keine tragfähige Seite gefunden (nur Suchtreffer) | nicht prüfbar | B12 |

### Stärken

- Anfang mit dem Gasthof und Rückkehr zu Quiney im Schluss.
- Offenes bleibt offen: Absturz des Vaters, verlorene Jahre, Malz, Hamlet, Ton des Testaments.
- Der Absatz zur Überlieferung („Wer kaufte oder klagte, brauchte Schreiber“) beantwortet die zweite Frage klar.

### Befunde

**B01** · Fehler · mittel · Form
- **Stelle:** `summary`: „Sein Vater konnte sich wegen Schulden kaum auf die Straße trauen.“
- **Problem:** Als Tatsache gesetzt. Es ist der 1592 notierte Grund für das Fernbleiben vom Gottesdienst; der Text selbst sagt „später hieß es“, manche deuten das Fernbleiben religiös.
- **Beleg:** lange Fassung, „Ein Vater rutscht ab“
- **Vorschlag:** „Sein Vater verschuldete sich und verschwand aus dem Stadtrat.“
- **Status:** behoben

**B02** · Schwäche · mittel · Deutung
- **Stelle:** Anfang: „Wie wurde aus diesem Mann ein Autor, den die Welt noch immer spielt?“
- **Problem:** Der Schluss erklärt Aufstieg und Wohlstand, nicht, warum man ihn heute spielt. Die lange Fassung stellt eine andere Frage.
- **Vorschlag:** „Wie wurde aus dem Sohn eines verschuldeten Handschuhmachers der erfolgreichste Theaterdichter seiner Zeit?“
- **Status:** behoben

**B03** · Schwäche · mittel · Sprache
- **Stelle:** Anfang: „Der Empfänger soll William Shakespeare heißen.“
- **Problem:** Klingt wie „angeblich heißt er so“ und sät Zweifel, wo keiner ist.
- **Vorschlag:** „Gerichtet ist der Brief an William Shakespeare.“
- **Status:** behoben

**B04** · Fehler · mittel · Inhalt
- **Stelle:** Was die Stücke verschweigen: „Um diese Zeit entstanden die großen Tragödien.“
- **Problem:** Davor steht Hamnets Tod 1596. Die gemeinten Tragödien entstanden 1599 bis 1608.
- **Beleg:** lange Fassung, „Der Blick nach innen“
- **Vorschlag:** „Zwischen 1599 und 1608 entstanden die großen Tragödien.“
- **Status:** behoben

**B05** · Fehler · mittel · Inhalt
- **Stelle:** Teilhaber statt Lieferant: „Ende 1598 ließ die Truppe ein altes Theater nachts abbauen“
- **Problem:** Das Theater gehörte der Familie Burbage; sie ließ es abbauen, weil sie das Holz als ihr Eigentum ansah. Nicht die Truppe.
- **Beleg:** A07; lange Fassung, „Holz über die Themse“
- **Vorschlag:** „Ende 1598 ließen die Söhne Burbage ihr altes Theater nachts abbauen …“
- **Status:** behoben

**B06** · Mangel · mittel · Inhalt
- **Stelle:** Was die Stücke verschweigen: „das „zweitbeste Bett“. Kränkung oder das vertraute Ehebett?“
- **Problem:** Beim Kürzen ging verloren, dass der Witwe womöglich ohnehin ein Drittel zustand (für Stratford nicht sicher). Ohne das liest man, Anne habe nur ein Bett bekommen. So auch in `fragen` der langen Fassung.
- **Beleg:** lange Fassung, „Das zweitbeste Bett“
- **Vorschlag:** Anfügen: „Vielleicht stand der Witwe ohnehin ein Anteil zu; sicher ist das nicht.“
- **Status:** behoben

**B07** · Fehler · mittel · Aufbau
- **Stelle:** Weiterlesen: „Was spricht beim zweitbesten Bett für Liebe und was für Bosheit?“
- **Problem:** Das Kapitel nennt ein Argument für das Ehebett, keines für Bosheit; die Frage verspricht mehr, als dort steht.
- **Vorschlag:** „Warum kann ausgerechnet das zweitbeste Bett ein Zeichen der Nähe sein?“
- **Status:** behoben

**B08** · Schwäche · leicht · Sprache
- **Stelle:** „Theaterdichter lebten damals gefährlich.“
- **Problem:** Gemeint ist unsicher, nicht gefährlich.
- **Vorschlag:** „Vom Schreiben allein ließ sich schlecht leben.“
- **Status:** behoben

**B09** · Schwäche · leicht · Aufbau
- **Stelle:** Malz im Speicher: „Sein einziger Sohn erlebte den Wohlstand kaum.“
- **Problem:** Hamnet starb 1596, vor Wappen und Hauskauf; die Reihenfolge im Absatz verwischt das.
- **Vorschlag:** „Den Einzug ins große Haus erlebte sein einziger Sohn nicht.“
- **Status:** behoben

**B10** · Schwäche · leicht · Inhalt
- **Stelle:** „Zuletzt kehrte er ganz nach Stratford zurück.“
- **Problem:** Zeitpunkt und Vollständigkeit sind unsicherer (Kauf in London 1613, Rowe nur vom Hörensagen).
- **Vorschlag:** „Irgendwann nach 1611 zog er sich nach Stratford zurück.“
- **Status:** behoben

**B11** · Fehler · leicht · Inhalt
- **Stelle:** Bürger mit Feder: „Die Stücke überstanden die Zeit auf anderem Weg: Zwei Kollegen sammelten sie“
- **Problem:** Der Band hat 36 Stücke, nicht alle; manche waren schon einzeln gedruckt.
- **Beleg:** A11
- **Vorschlag:** „Zwei Kollegen sammelten nach seinem Tod 36 Stücke in einem dicken Band.“
- **Status:** behoben

**B12** · Mangel · leicht · Inhalt
- **Stelle:** „sahen von den Einnahmen nichts mehr“ (ebenso in der langen Fassung)
- **Problem:** Nicht an einer Quelle belegt; Benefizvorstellungen für Autoren sind nach Kenntnis des Prüfers für die Zeit diskutiert, aber hier nicht nachgelesen.
- **Beleg:** A12
- **Vorschlag:** „bekamen meist nur einen festen Preis“ oder belegen.
- **Status:** behoben

### Urteil

Die Kurzfassung liest sich gut, hat einen klaren Bogen und lässt das Offene offen. Es hängt an einigen Stellen, an denen das Kürzen härter oder schiefer geworden ist: Zusammenfassung, Zeitbezug der Tragödien, Abriss des Theaters, Testament. Schwere Befunde gibt es nicht.

Die wichtigsten Maßnahmen:

1. Summary und Testament wieder einschränken (B01, B06).
2. Zeitbezug und Theaterabriss berichtigen (B04, B05).
3. Leitfrage und Empfängersatz neu fassen (B02, B03).
4. Offenen Faden zum Bett anpassen (B07).

### Entscheidungen für Elmar

keine
