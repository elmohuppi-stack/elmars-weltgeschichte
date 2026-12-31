# Prüfprotokoll: Page und Brin: Zwei Studenten und die Reihenfolge der Welt

- Datei: `content/epochen/neuzeit/larry-page-und-sergey-brin-kurz.md`
- Adresse: `/artikel/larry-page-und-sergey-brin-kurz/`
- Fassung: kurz
- Leitfrage: Wie gerieten zwei, die die Gefahr der Werbung so genau sahen, mitten hinein, und wer kann ihre Ordnung prüfen?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Prüfung 1 | 2026-12-31 | 865 | 0 | 2 | 1 | 10 | 2 |
| Überarbeitung 1 | 2026-12-31 | 866 | 0 | 0 | 0 | | |
| Prüfung 2 | 2026-12-31 | 866 | 0 | 0 | 1 (B24) | 0 | 0 |

**Abnahme:** abgenommen (Build noch nicht gelaufen)

## Prüfung 1

Geprüft am 2026-12-31, Stand c1d8d13 mit ungespeicherten Änderungen (Dateien noch nicht versioniert). Websuche: ja. Ganz gelesen: ja; gehört: nein (nur Sprechprobe).

### Messwerte

| Wert | Ergebnis |
| --- | --- |
| Wörter im Lesetext | 865 |
| Kapitel | 4 |
| mittlere Satzlänge | 12,0 |
| Listen | 0 |
| FEHLER (pruefe.py) | nur `fragen`/`stationen`, bei Kurzfassungen üblich |
| Hinweise | kurz, 4 Kapitel |
| Vorlesedauer | rund 6 Minuten |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen der Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter | Frage | Anker | Was hängen bleibt | Übergang |
| --- | --- | --- | --- | --- | --- |
| Zwei Wege nach Stanford | 172 | Woher kamen sie? | Ausreise, Streit | PageRank wiegt Stimmen | gut |
| Das Geld und die Stimmen | 159 | Wer bezahlt, wer bestimmt? | Börsengang | zehn Stimmen | gut |
| Wer auf Seite vier landet | 180 | Was, wenn Google mitbietet? | Raffs | Strafe, Monopol | etwas dicht |
| Wer prüft die Ordnung? | 168 | Antwort | Anhang 1998 | zwei Personen | Schluss trägt |

Auffällig: Eigenständig erzählt und neugierig machend. Die Sprungmarken zu den Kapiteln 9, 17 und 19 der langen Fassung stimmen mit der Kapitelfolge überein.

### Behauptungen

| Nr | Kapitel | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
| --- | --- | --- | --- | --- | --- |
| K-A01 | Einstieg | Warnung 1998, Beispiel Mobiltelefon | Aufsatz Brin/Page | bestätigt | |
| K-A02 | Zwei Wege | Ausreise, Stellenverlust, Ankunft 1979 | momentmag.com | bestätigt | |
| K-A03 | Zwei Wege | Scheck über 100.000 Dollar vor Gründung | Suchtreffer und Aufzeichnungen wie im Dossier | bestätigt | |
| K-A04 | Geld | April 2026 etwa 52,7 % der Stimmen | sec.gov | bestätigt | |
| K-A05 | Geld | „niemand kann hineinreden“ | sec.gov („most matters“) | ungenau | K01 |
| K-A06 | Seite vier | Google setzte 2006 „zugleich“ den eigenen Preisvergleich nach oben | EU-Fall: Verhalten ab 2008, so auch die lange Fassung | falsch | K02 |
| K-A07 | Seite vier | 2,42 Mrd. Euro, 2024 bestätigt | beuc.eu | bestätigt | |
| K-A08 | Seite vier | Monopolurteil August 2024, Vorinstallation darf bezahlt werden | cov.com; NPR-Seite nicht abrufbar, Suchtreffer | bestätigt | |
| K-A09 | Seite vier | Berufung beider Seiten | Suchtreffer (3.2.2026) | bestätigt | |
| K-A10 | Seite vier | Brin kehrte in die Entwicklung zurück | fortune.com 2025 | bestätigt | |

### Stärken

- Der Einstieg stellt den Widerspruch in wenigen Sätzen her und hält ihn bis zum letzten Satz.
- Klare, kurze Sätze, gut vorzulesen.
- Die Antwort auf die Leitfrage ist knapp und abgewogen.

### Befunde

**K01** · Fehler · mittel · Inhalt
- Stelle: „Das Geld und die Stimmen“, „sorgten die Gründer dafür, dass ihnen niemand hineinreden kann.“
- Problem: Zu absolut; die Mehrheit entscheidet die meisten, nicht alle Fragen (wie B04 der langen Fassung).
- Beleg: SEC 424B5.
- Vorschlag: „dass sie bei Abstimmungen den Ausschlag geben“.
- Status: offen → Ü1 behoben → P2 bestätigt

**K02** · Fehler · mittel · Inhalt
- Stelle: „2006 verschwand er bei Google fast aus den Treffern. Zugleich setzte Google seinen eigenen Preisvergleich groß nach oben.“
- Problem: Die hervorgehobene Darstellung des eigenen Dienstes, um die es im EU-Fall geht, setzte erst später ein (ab 2008). Die lange Fassung sagt richtig „inzwischen“.
- Beleg: Lange Fassung („Zustand von 2008 bis 2017“), Beschluss der Kommission im Fall AT.39740.
- Vorschlag: „Später setzte Google seinen eigenen Preisvergleich groß nach oben.“
- Status: offen → Ü1 behoben → P2 bestätigt

**K03** · Schwäche · leicht · Sprache
- Stelle: „Bald stellte Google das Telefon, in dem man fragte, beantwortete die Frage und verkaufte die Anzeige daneben.“
- Problem: „Das Telefon, in dem man fragte“ ist schief, und Google lieferte vor allem das Betriebssystem (wie B17).
- Beleg: Text.
- Vorschlag: „Bald lief auf den Telefonen Googles System, Google beantwortete die Frage und verkaufte die Anzeige daneben.“
- Status: offen → Ü1 behoben → P2 bestätigt

### Urteil

Eine gelungene Kurzfassung mit eigenem Zug. Vor der Abnahme sind die zeitliche Verkürzung bei Foundem (K02) und die überzogene Aussage zur Stimmenmacht (K01) zu ändern. Die schweren Befunde der langen Fassung (Foundem-Vergleich, Scheinbeleg) betreffen die Kurzfassung nicht.

### Entscheidungen für Elmar

- Keine eigenen.

## Überarbeitung 1

Am 2026-12-31.

| Befund | Was getan wurde | Status |
| --- | --- | --- |
| K01 | „dass sie bei Abstimmungen den Ausschlag geben“ | behoben |
| K02 | „Später setzte Google …“ statt „Zugleich“ | behoben |
| K03 | Satz zu Telefonen und System neu gefasst | behoben |

Außerdem im Schlussabsatz „102 Millionen Dollar gegen eine Steuer“ zu „viel Geld gegen eine Steuer“ geändert, weil das Geld nach Fortune auch anderen Vorlagen diente.

Messwerte danach: 866 Wörter, 4 Kapitel, Satzlänge 12,0, rund 6 Minuten, Sprungmarken 9, 17, 19 stimmen. Build nicht gelaufen (Vorgabe). Folgeprüfung steht aus.

## Prüfung 2 (Nachprüfung)

Am 2026-12-31, in frischem Kontext. K01 bis K03 am Text nachgesehen und bestätigt; „viel Geld gegen eine Steuer“ passt zur langen Fassung und zu Fortune (2.11.2026). Keine neue Tatsache in der Kurzfassung, keine Widersprüche zur langen; Sprungmarken 9, 17, 19 passen. Skript: nur die bei Kurzfassungen üblichen Meldungen.

**B24** (auch im Protokoll der langen Fassung) · Feinschliff · leicht · Sprache
- Stelle: „das Betriebssystem Android“ und zwei Sätze später „Googles System“.
- Problem: Doppelung durch die Änderung zu K03.
- Vorschlag: „Bald beantwortete Google die Frage, meist auf einem Telefon mit seinem eigenen System, und verkaufte die Anzeige daneben.“
- Status: behoben

Urteil: abgenommen. Kein schwerer oder mittlerer Befund offen; der Build ist nicht gelaufen (Vorgabe).
