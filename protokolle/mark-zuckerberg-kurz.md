# Prüfprotokoll: Zuckerberg: Der Mann, den niemand abwählen kann

- **Datei:** `content/epochen/neuzeit/mark-zuckerberg-kurz.md`
- **Adresse:** `/artikel/mark-zuckerberg/`
- **Fassung:** kurz
- **Leitfrage:** Wie kam es, dass ein einzelner Mann darüber bestimmen kann, was Milliarden Menschen voneinander sehen? Und wer kann ihn dabei noch aufhalten?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-31 | 901 | 1 | 3 | 3 | 12 | 6 |
| Überarbeitung 1 | 2026-12-31 | 937 | 0 | 0 | 1 | – | – |
| Prüfung 2 | 2026-12-31 | 937 | 0 | 0 | 0 | 4 | 0 |

**Abnahme:** ja (Build steht aus)

## Prüfung 1

Geprüft am 2026-12-31, Stand c1d8d13 mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja. Gehört: nein, nur maschinelle Sprechprobe.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 901 (rund ein Zehntel von 9231) |
| Kapitel (##) | 5 und Einstieg |
| mittlere Satzlänge | 10,7 |
| Listen | 0 |
| FEHLER von pruefe.py | fragen/stationen fehlen, weniger als fünf Quellen: bei Kurzfassungen gewollt |
| Hinweise von pruefe_kurz.py | viel wörtlich übernommen (nur Bildtext); Verweise kapitel-10 und kapitel-6 stimmen |
| Vorlesedauer | rund 6 Minuten |
| Klammern mit Jahreszahlen | 0 |
| Sätze über 35 Wörter | keine |
| weitere Meldungen der Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter | Frage, die es beantwortet | Anker | Was hängen bleibt | Übergang ins nächste |
|---|---|---|---|---|---|
| Einstieg | rund 80 | Worum geht es? | Senat 2018 | ihm passiert wenig | gut |
| Ein Verzeichnis für Harvard | rund 180 | Wie begann es? | Facemash | Mehrheit gesichert | gut |
| Kaufen, was gefährlich wird | rund 180 | Wie wuchs er? | News Feed, Instagram | gekauft | gut |
| Wo die Rechnung ankommt | rund 180 | Wer zahlt? | Myanmar, Motaung | Folgen | gut |
| Die Regeln eines Einzelnen | rund 150 | Wer entscheidet? | Sperre, C-Aktien | eine Stelle | gut |
| Wer kann ihn aufhalten? | rund 120 | Antwort | Stimmen | niemand hat ihn gewählt | Ende |

Auffällig: Eigenständig lesbar, Leitfrage wird beantwortet.

### Behauptungen

| Nr. | Kapitel | Behauptung im Artikel | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einstieg | Anhörung 10.4.2018, Entschuldigung | govinfo | bestätigt | |
| A02 | Einstieg | Aktie abends höher | nur Suche | nicht prüfbar | B05 |
| A03 | Harvard | Fotos ungefragt, Disziplinarausschuss | Crimson | bestätigt | |
| A04 | Harvard | Streit endet im Vergleich | nbcnews | bestätigt | |
| A05 | Kaufen | 2008: kaufen besser als konkurrieren | nur Suche | nicht prüfbar | |
| A06 | Kaufen | Klage 2025 abgewiesen, Berufung | nur Suche | nicht prüfbar | |
| A07 | Rechnung | UN: maßgebliche Rolle; Facebook: nicht genug getan | time.com; about.fb.com | bestätigt | |
| A08 | Rechnung | Motaung, Meta bestreitet Arbeitgeberschaft | time.com/6147458 | bestätigt | |
| A09 | Regeln | 60,6 / 13,4 Prozent | SEC DEF 14C | bestätigt | |
| A10 | Regeln | „Im November beschließen seine Gesellschaften“ | SEC DEF 14C (Beschluss 20.10.) | falsch | B02 |
| A11 | Regeln | C-Aktien werden eingeführt | SEC 8-K November 2026 (ausgesetzt) | falsch | B01 |
| A12 | Schluss | „Ende 2026“ 3,64 Milliarden täglich | SEC Ex. 99.1 (September) | ungenau | B03 |

### Stärken

- Dichte, eigenständige Erzählung, die neugierig macht.
- Vergleich „ohne Schuld einzuräumen“ und Meta-Gegenpositionen zu Haugen und Motaung genannt.

### Befunde

**B01** · Fehler · schwer · Inhalt
- **Stelle:** Die Regeln eines Einzelnen: „neue Aktien ohne jedes Stimmrecht einzuführen. So kann er Geld beschaffen“
- **Problem:** Die Ausgabe ist während des Verfahrens in Delaware ausgesetzt (wie B03 der langen Fassung).
- **Beleg:** SEC 8-K, https://www.sec.gov/Archives/edgar/data/0001326801/000162828026075541/meta-20261118.htm
- **Vorschlag:** „Nach einer Klage von Aktionären gibt Meta sie vorerst nicht aus; verhandelt wird ab April 2027.“
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B02** · Fehler · mittel · Inhalt
- **Stelle:** „Im November beschließen seine Gesellschaften allein“
- **Problem:** Beschlossen wurde am 20. Oktober 2026; im November wurden die Aktionäre unterrichtet.
- **Beleg:** SEC DEF 14C, meta-20261102.
- **Vorschlag:** „Im Oktober“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B03** · Fehler · mittel · Inhalt
- **Stelle:** „Ende 2026 nutzen 3,64 Milliarden Menschen täglich“
- **Problem:** Durchschnitt für September 2026 (wie B07 lang).
- **Beleg:** SEC Ex. 99.1.
- **Vorschlag:** „Im September 2026“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B04** · Mangel · mittel · Inhalt
- **Stelle:** „2026 sehen zwei Jurys und ein Richter den Konzern in der Haftung.“
- **Problem:** Dass die Urteile nicht rechtskräftig sind (Berufung eingelegt oder angekündigt), fehlt; die lange Fassung sagt es.
- **Beleg:** lange Fassung, Die Eltern mit den Fotos.
- **Vorschlag:** „Meta geht dagegen vor.“ anfügen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B05** · Schwäche · leicht · Deutung
- **Stelle:** Einstieg: „Die Anleger haben verstanden, dass ihm wenig passieren wird.“
- **Problem:** Deutung des Kurses als Tatsache.
- **Beleg:** nur der Kursanstieg ist berichtet.
- **Vorschlag:** „Die Anleger erwarten offenbar ...“.
- **Status:** offen → Ü1 behoben

**B06** · Schwäche · leicht · Inhalt
- **Stelle:** Wo die Rechnung ankommt, Myanmar
- **Problem:** Das Urteil des Internationalen Gerichtshofs gegen den Staat vom 19.11.2026 fehlt; ohne es bleibt offen, wer die Gewalt verübte (nur „Militär“).
- **Beleg:** lange Fassung; HRW.
- **Vorschlag:** ein Satz.
- **Status:** offen → Ü1 behoben

**B07** · Mangel · leicht · Form
- **Stelle:** Quellen und Ausstattung
- **Problem:** Die Meldung an die SEC vom November 2026 fehlt; keine Vertonung.
- **Beleg:** Quellenverzeichnis; Dateisuche.
- **Vorschlag:** Quelle ergänzen (höchstens fünf), Vertonung nachholen.
- **Status:** offen → Ü1 Quelle behoben; Vertonung ungeklärt

### Urteil

Die Kurzfassung liest sich gut und trägt die Leitfrage. Beim jüngsten Stand zu den C-Aktien führt sie in die Irre, dazu kommen zwei falsche Zeitangaben und der fehlende Hinweis auf die Rechtsmittel. Nach diesen vier Korrekturen ist sie in gutem Zustand.

Die wichtigsten Maßnahmen, höchstens fünf:

1. Aussetzung der C-Aktien nachtragen (B01).
2. Beschlussdatum und Nutzerzahl datieren (B02, B03).
3. Rechtsmittel nennen (B04).

### Entscheidungen für Elmar

- keine

## Überarbeitung 1

Bearbeitet am 2026-12-31. Kein Build, keine Vertonung, nichts committet.

| Befund | Was getan wurde | Status |
|---|---|---|
| B01 | Aussetzung der C-Aktien und Prozess ab April 2027 nachgetragen | behoben |
| B02 | „Im Oktober“ | behoben |
| B03 | „Im September 2026“ | behoben |
| B04 | „Meta geht dagegen vor.“ | behoben |
| B05 | „Die Anleger erwarten offenbar ...“ | behoben |
| B06 | Ein Satz zum Urteil des Internationalen Gerichtshofs | behoben |
| B07 | 8-K als fünfte Quelle; Vertonung laut Auftrag nicht erstellt | Quelle behoben; Vertonung ungeklärt |

Messwerte danach: 937 Wörter, 5 Kapitel, Satzlänge 10,7; pruefe_kurz.py nur Hinweis zum Bildtext, Verweise stimmen; pruefe.py meldet fragen/stationen (bei Kurzfassungen gewollt); Sprechprobe etwa 6 Minuten.

Offen: Vertonung. Prüfung 2 steht aus.

## Prüfung 2

Nachprüfung in frischem Kontext am 2026-12-31. B01 bis B04 sind bestätigt, gegengeprüft an SEC 8-K (keine C-Aktien während des Verfahrens, Prozess ab 19. April 2027), Schedule 14C (Beschluss vom 20. Oktober) und Ex. 99.1 (Durchschnitt September 2026). Keine neuen Fehler, kein Widerspruch zur langen Fassung. Das Skript meldet nur die bei Kurzfassungen gewollt fehlenden Felder fragen und stationen. Kein Build, keine Vertonung.

**Ergebnis:** abgenommen; der Build steht aus.
