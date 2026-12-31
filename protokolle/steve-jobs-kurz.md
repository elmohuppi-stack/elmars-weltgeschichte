# Prüfprotokoll: Steve Jobs: Alles offen, nur das Gehäuse nicht

- Datei: `content/epochen/neuzeit/steve-jobs-kurz.md`
- Adresse: `/artikel/steve-jobs-kurz/`
- Fassung: kurz
- Leitfrage: Warum durfte ausgerechnet dieser Computer keine Tür haben?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 31.12.2026 | 860 | 1 | 1 | 3 | 9 | 2 |
| Überarbeitung 1 | 31.12.2026 | 863 | 0 | 1 | 0 | | |
| Prüfung 2 | 31.12.2026 | 863 | 0 | 1 | 0 | 3 | 0 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 31.12.2026, Stand c1d8d13, mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja; gehört: kein Kapitel (keine Aufnahme), nur Sprechprobe.

### Messwerte

| Messung | Wert |
|---|---|
| Wörter im Lesetext | 860 |
| Kapitel (`##`) | 4 |
| mittlere Satzlänge | 12.5 |
| Listen | 0 |
| FEHLER von pruefe_kurz.py | 0 |
| Hinweise von pruefe_kurz.py | 1 (wörtliche Übernahme beim Bildtext) |
| Vorlesedauer | rund 6 Minuten |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen der Sprechprobe | 2-mal „Apple II“ als Herrschernummer |
| Aufnahme | keine |

### Gliederungsprobe

Vier Kapitel: Loch im Gehäuse, die beiden Freunde bis 1985, Rückkehr und App Store, Kehrseite und Tod. Jedes führt die Frage nach der Kontrolle weiter.

### Behauptungen

| Nr. | Kapitel | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| 1 | 1 | Smith, Diagnoseanschluss | folklore.org | bestätigt | – |
| 2 | 2 | Kästen als Jugendliche | en.wikipedia Steve_Wozniak | ungenau | B03 |
| 3 | 3 | Jobs wollte wenige Steckplätze, Wozniak acht | en.wikipedia Steve_Wozniak | bestätigt | – |
| 4 | 3 | Mac viel billiger als Xerox-Anlagen | en.wikipedia Xerox_Star | bestätigt | – |
| 5 | 3 | App Store 2008, 30 Prozent | apple.com 2008 | ungenau | B04 |
| 6 | 4 | Fiore bis zum Pulitzerpreis abgelehnt | macrumors.com | bestätigt | – |
| 7 | 4 | Tian Yu | truthout.org | bestätigt | – |
| 8 | 4 | 415 Millionen Dollar | Suchtreffer | bestätigt, Link falsch | B01 |
| 9 | Schluss | Ankerlinks Kapitel 5, 7, 11 | pruefe_kurz.py | bestätigt | – |

### Stärken

- Eigene Erzählung mit starkem Einstieg; die Anekdote ist als Erinnerung eines Kollegen gekennzeichnet.
- Kehrseite (Tian Yu, Abwerbeabsprache) hat Platz; die Ankerlinks stimmen.

### Befunde

**B01** · Fehler · schwer · Form
- **Stelle:** Quellenliste, Z. 66: TechCrunch
- **Problem:** Die Adresse liefert keine Seite und hat im Webarchiv laut Verfügbarkeitsabfrage keinen Stand; sie sieht erschlossen aus. Gleicher Befund wie B03 der langen Fassung. Die Summe von 415 Millionen stimmt.
- **Beleg:** https://techcrunch.com/2015/09/03/apple-google-other-silicon-valley-tech-giants-ordered-to-pay-415m-in-no-poaching-suit (Suchtreffer)
- **Vorschlag:** Adresse ersetzen und Seite öffnen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B02** · Mangel · mittel · Hören
- **Stelle:** ganzer Text
- **Problem:** Keine Vertonung.
- **Beleg:** site/public/audio ohne Treffer
- **Vorschlag:** `npm run vertonen`
- **Status:** offen (Ü1: nicht bearbeitet, Vertonung war ausgeschlossen) → P2 nicht behoben (keine Aufnahme)

**B03** · Fehler · leicht · Inhalt
- **Stelle:** Z. 30: „Als Jugendliche hatten sie schon gemeinsam Kästen vertrieben“
- **Problem:** Wozniak war damals etwa 21.
- **Beleg:** https://en.wikipedia.org/wiki/Steve_Wozniak
- **Vorschlag:** „Schon Jahre vorher ...“
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B04** · Fehler · leicht · Inhalt
- **Stelle:** Z. 42: „Von jedem Verkauf gingen damals 30 Prozent“
- **Problem:** Gilt nur für bezahlte Angebote; die Quellenliste belegt den Satz nicht sicher.
- **Beleg:** https://www.apple.com/newsroom/2008/07/10iPhone-3G-on-Sale-Tomorrow/ bzw. Apple-Mitteilung zum App Store
- **Vorschlag:** „Von jedem bezahlten Programm ...“
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B05** · Schwäche · leicht · Deutung
- **Stelle:** Z. 42: „ohne Angst vor Schadsoftware“
- **Problem:** Zu glatt (wie lange Fassung).
- **Beleg:** Einschätzung
- **Vorschlag:** abschwächen
- **Status:** offen → Ü1 behoben → P2 bestätigt

### Urteil

Liest sich gut und widerspricht der langen Fassung in keinem geprüften Punkt. Vor der Abnahme den Link ersetzen (B01) und vertonen (B02).

### Entscheidungen für Elmar

Keine über die der langen Fassung hinaus.

## Überarbeitung 1

Am 31.12.2026. Nicht gebaut, nicht vertont.

### Was aus den Befunden wurde

- **B01:** TechCrunch-Adresse ersetzt: https://techcrunch.com/2015/09/03/apple-google-other-silicon-valley-tech-giants-ordered-to-pay-415m-in-no-poaching-suit
- **B02:** Offen.
- **B03:** Alt: „Als Jugendliche hatten sie schon gemeinsam Kästen vertrieben“. Neu: „Schon Jahre vorher ...“. Quelle: https://en.wikipedia.org/wiki/Steve_Wozniak
- **B04:** Alt: „Von jedem Verkauf“. Neu: „Von jedem bezahlten Programm“. Quelle ergänzt: https://www.apple.com/newsroom/2008/03/12iPhone-SDK-Downloads-Top-100-000/
- **B05:** „mit deutlich weniger Angst vor Schadsoftware“.

### Messwerte danach

| Messung | Wert |
|---|---|
| Wörter im Lesetext | 863 |
| mittlere Satzlänge | 12.6 |
| FEHLER von pruefe_kurz.py | 0 |
| Hinweise | 1 (wörtliche Übernahme beim Bildtext) |

## Prüfung 2

Nachprüfung am 31.12.2026 in frischem Kontext. Websuche: ja. pruefe_kurz.py: 0 FEHLER, 1 Hinweis (Bildtext). Kein Build.

B01, B03, B04 und B05 sind am Text bestätigt (TechCrunch, Wikipedia zu Wozniak, Apple vom März 2008 geöffnet). Offen ist nur B02 (Vertonung). Keine neuen Befunde; kein Widerspruch zur langen Fassung gefunden. B18 bis B21 der langen Fassung betreffen die Kurzfassung nicht.

### Urteil

Inhaltlich in Ordnung, formal noch nicht abgenommen: B02 (mittel) ist offen, der Build wurde nicht geprüft.
