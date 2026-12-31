# Prüfprotokoll: Sam Altman: Die Zukunft auf Kredit

- **Datei:** `content/epochen/neuzeit/sam-altman-kurz.md`
- **Adresse:** `/artikel/sam-altman-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Wie kann ein Chef mächtiger sein als die Leute, die ihn entlassen dürfen? Und gibt es heute jemanden, der ihn noch bremst?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-31 | 859 | 0 | 0 | 4 | 11 | 2 |
| Überarbeitung 1 | 2026-12-31 | 864 | 0 | 0 | 0 | | |
| Prüfung 2 | 2026-12-31 | 864 | 0 | 0 | 0 | 0 | 0 |

**Abnahme:** ja, vorbehaltlich Build (in diesem Auftrag nicht ausgeführt)

## Prüfung 1

Geprüft am 31.12.2026, Stand c1d8d13 mit ungespeicherten Änderungen (Artikel noch nicht versioniert). Websuche: ja. Ganz gelesen: ja; nicht gehört.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 859 |
| Kapitel (`##`) | 4 |
| mittlere Satzlänge | 13,1 Wörter |
| Listen | 0 |
| `FEHLER` von pruefe.py | keine echten (pruefe.py vermisst `fragen` und `stationen`, die Kurzfassungen nicht brauchen); pruefe_kurz.py: 0 |
| Hinweise | 1 (Bildtext wörtlich aus der langen Fassung, unschädlich) |
| Vorlesedauer | rund 6 Minuten |
| Klammern mit Jahreszahlen | keine Meldung |
| Sätze über 35 Wörter | keine Meldung |
| weitere Meldungen der Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter (etwa) | Frage | Anker | Was hängen bleibt | Übergang |
|---|---|---|---|---|---|
| Der Mann, der Gründer aussuchte | 145 | Woher kommt er? | Loopt, Graham | Talent, Geld, Zuversicht | gut |
| Ein Verein braucht Geld | 193 | Wie wird OpenAI mächtig? | ChatGPT, November 2023 | Vorstand unterliegt | gut |
| Was das alles kostet | 225 | Wer zahlt? | Stargate, Michigan | Kosten und Verfahren | gut |
| Wer darf widersprechen? | 168 | Leitfrage | Rückgriff auf 2023 | schwache Kontrollen | Ende |

Auffällig: Eigenständig lesbar und geschlossen erzählt. Die Kapitelsprünge (#kapitel-11, #kapitel-17) stimmen; sie müssen nach einem Umbau der langen Fassung neu geprüft werden.

### Behauptungen

| Nr. | Kapitel | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | 1 | Menschen mit Willenskraft bekommen, was sie wollen | paulgraham.com/5founders.html | bestätigt | – |
| A02 | 1 | 1 Mrd. zugesagt, etwa 130 Mio. geflossen | openai.com/index/introducing-openai, /openai-elon-musk | bestätigt | – |
| A03 | 2 | ChatGPT: eine Million Nutzer in fünf Tagen | allgemein berichtet, hier nicht geöffnet | nicht prüfbar | – |
| A04 | 2 | Untersuchung: Vertrauensbruch, keine zwingende Entlassung | openai.com/index/review-completed-... | bestätigt | – |
| A05 | 2 | frühere Vorstände bestreiten das | nur Suchauszug | nicht prüfbar | B03 |
| A06 | 3 | Umbau Oktober 2025, Stiftung etwa ein Viertel | fortune.com/2025/10/28/openai-for-profit-restructuring-microsoft-stake | bestätigt | B01 |
| A07 | 3 | 122 Mrd. Zusagen | Suchtreffer (Bloomberg u. a.) | bestätigt | B04 |
| A08 | 3 | Michigan: abgelehnt, verklagt, nachgegeben | finance.yahoo.com zu Saline Township | bestätigt | B04 |
| A09 | 3 | LG München gab der GEMA recht | Suchtreffer | bestätigt | B04 |
| A10 | 3 | Familienklagen: keine Urteile | Wikipedia zum Fall Raine; vertiefte Suche | bestätigt | B02 |
| A11 | 3 | Musk verlor wegen Verspätung, will in Berufung | Suchtreffer mehrerer Medien | bestätigt | B04 |

### Stärken

- Einstieg mit der Szene in Las Vegas und zwei klaren Fragen, die das Schlusskapitel beantwortet.
- Vorsichtige Zurechnung bei den Familienklagen: „Die Firma bestreitet das, Urteile gibt es noch nicht.“

### Befunde

**B01** · Fehler · leicht · Sprache
- **Stelle:** Was das alles kostet: „eine gewöhnliche Aktiengesellschaft mit Gemeinwohlzweck“; Zwischentitel „Ein Verein braucht Geld“
- **Problem:** Eine Gesellschaft mit Gemeinwohlzweck ist gerade keine gewöhnliche Aktiengesellschaft. OpenAI war auch kein Verein.
- **Beleg:** A06.
- **Vorschlag:** „eine Aktiengesellschaft, die auch einem öffentlichen Zweck dienen soll“; „gemeinnützige Organisation“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B02** · Mangel · leicht · Inhalt
- **Stelle:** Was das alles kostet: „Urteile gibt es noch nicht.“
- **Problem:** Die lange Fassung behauptet, ein Gericht habe den Großteil der Ansprüche zugelassen (dort B02, schwer). Die Kurzfassung ist nach heutigem Stand richtig, die beiden Fassungen passen aber nicht zusammen.
- **Beleg:** A10.
- **Vorschlag:** Hier so lassen, die lange Fassung berichtigen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B03** · Mangel · leicht · Inhalt
- **Stelle:** Ein Verein braucht Geld: „Frühere Vorstände bestreiten diese Darstellung.“
- **Problem:** Weder hier noch in der langen Fassung steht dafür eine Quelle; die lange Fassung erwähnt die Gegenrede gar nicht.
- **Beleg:** A05.
- **Vorschlag:** In der langen Fassung mit geöffneter Quelle belegen, sonst hier streichen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B04** · Mangel · leicht · Form
- **Stelle:** Quellenverzeichnis
- **Problem:** Für Michigan, GEMA, die 122 Milliarden und das Musk-Urteil steht keine Quelle in der Kurzfassung.
- **Beleg:** A07 bis A11.
- **Vorschlag:** Die wichtigsten aus der langen Fassung übernehmen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

### Urteil

Die Kurzfassung ist eigenständig, gut gebaut und in den geprüften Tatsachen zuverlässig. Offen sind nur Kleinigkeiten bei Begriffen, Quellen und dem Abgleich mit der langen Fassung.

Die wichtigsten Maßnahmen:

1. Begriffe „Verein“ und „gewöhnliche Aktiengesellschaft“ berichtigen (B01)
2. Nach der Überarbeitung der langen Fassung beide abgleichen (B02, B03)

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Am 31.12.2026.

- **B01** (behoben): „Aktiengesellschaft, die auch einem öffentlichen Zweck dienen soll“; „Verein“ in Zusammenfassung, Zwischentitel und Text ersetzt.
- **B02** (behoben): Kurzfassung unverändert; die lange Fassung ist berichtigt (dort B02).
- **B03** (behoben): Gegenrede steht jetzt mit Quelle in der langen Fassung; Quelle auch in der Kurzfassung (BGR, Mai 2024).
- **B04** (behoben): Quellen zu 122 Milliarden, Saline Township, GEMA und Musk-Urteil ergänzt. Kapitelsprung von #kapitel-17 auf #kapitel-16 angepasst.

Messwerte danach: 864 Wörter, 4 Kapitel, mittlere Satzlänge 13,2, pruefe_kurz.py 0 FEHLER und 1 Hinweis (Bildtext), rund 6 Minuten. Sprungmarken geprüft (#kapitel-11, #kapitel-16).

## Prüfung 2

Geprüft am 31.12.2026. Ganz gelesen: ja; nicht gehört. 864 Wörter (vorher 859), mittlere Satzlänge 13,2, pruefe_kurz.py 0 `FEHLER` und 1 Hinweis (Bildtext). Sprungmarken #kapitel-11 und #kapitel-16 stimmen.

B01 bis B04 bestätigt. Keine neuen Befunde. Die Angabe über Baustopps in Michigan steht nur in der langen Fassung.

**Urteil:** Kein schwerer oder mittlerer Befund offen, Skript ohne `FEHLER`, nichts verloren. Abgenommen, vorbehaltlich Build.
