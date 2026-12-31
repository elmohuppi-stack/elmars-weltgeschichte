# Prüfprotokoll: Der Chip und die Werkbank

- **Datei:** `content/querschnitt/macht/12-chip-und-werkbank.md`
- **Adresse:** `/artikel/macht-chip-und-werkbank/`
- **Fassung:** lang
- **Leitfrage:** Die Fabriken ziehen nach Asien. Zieht die Macht mit?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-31 | 913 | 1 | 3 | 2 | 20 | 2 |
| Überarbeitung 1 | 2026-12-31 | 3512 | 0 | 0 | 0 | | |
| Prüfung 2 | offen | | | | | | |

**Abnahme:** offen (Folgeprüfung in frischem Kontext und Build stehen aus)

## Prüfung 1

Geprüft am 2026-12-31, Stand `fee5ac0` mit ungespeicherten Änderungen. Websuche: ja, häufig nur Suchauszüge (in der Liste als solche gekennzeichnet). Ganz gelesen: ja. Prüfung und Überarbeitung liefen im selben Kontext; der Entwurf stammte aus einer anderen Sitzung. Die Behauptungsliste verbindet Angaben des Entwurfs und, weil der Text stark ausgebaut wurde, die für den Ausbau recherchierten.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 913 |
| Kapitel (`##`) | 7 |
| mittlere Satzlänge | 14,1 |
| Listen | 0 |
| `FEHLER` von pruefe.py | 1 (Quellenverzeichnis unter 5 Einträgen) |

### Gliederungsprobe (Entwurf)

Sieben Kurzkapitel; nur „Die Kiste“ und der Einstieg mit Anker.

### Behauptungen

| Nr. | Behauptung | Quelle | Ergebnis |
|---|---|---|---|
| A01 | Shenzhen um 1979: 20.000 bis 30.000 Einwohner | Suchergebnisse, abweichende Werte (Suchauszug) | bestätigt |
| A02 | Yuan Geng, Losung; Deng 1984 | en.wikipedia.org/wiki/Time_is_Money,_Efficiency_is_Life, sz.gov.cn (Suchauszug) | bestätigt |
| A03 | Brand in der Fabrik Zhili, 87 Tote | en.wikipedia.org/wiki/1993_Zhili_toy_factory_fire | bestätigt |
| A04 | Fast 800 Millionen aus extremer Armut | worldbank.org Pressemitteilung 2022 (Suchauszug) | bestätigt |
| A05 | Ideal X, 58 Behälter, 26. April 1956; 5,83 Dollar gegen 16 Cent | Wikipedia, transportgeography.org (Suchauszug) | bestätigt |
| A06 | Apollo-Rechner: rund 200.000 Schaltungen | computerhistory.org/siliconengine | bestätigt |
| A07 | Japan 1988 rund die Hälfte der Chipverkäufe | en.wikipedia.org/wiki/Semiconductor_industry_in_Japan (Suchauszug) | bestätigt |
| A08 | Toshiba-Radio 1987 | upi.com (Abruf gesperrt) (Suchauszug) | bestätigt |
| A09 | Nikkei-Höchststand Ende 1989 | mehrere Nachrichtenseiten (Suchauszug) | bestätigt |
| A10 | TSMC 1987, Anteile Staat und Philips | computerhistory.org u. a.; Prozente abweichend (Suchauszug) | bestätigt |
| A11 | US-Anteil rund ein Viertel 2000 (Link CEPR) | cepr.org 403; Visual Capitalist nach UNIDO: 25 Prozent (Suchauszug) | bestätigt |
| A12 | China 2000 „einige Prozent“, Japan deutlich darüber | UNIDO-Zweitquellen: China rund 6 Prozent; Japan nicht belegt (Suchauszug) | ungenau |
| A13 | Industriebeschäftigung USA, Höchststand 19,6 Millionen im Juni 1979 | bls.gov PDF, Text extrahiert | bestätigt |
| A14 | Treuhand: rund 8.500 Betriebe, 3.718 geschlossen | bpb.de (Suchauszug) | bestätigt |
| A15 | iPod: Marge 36 Prozent, wenig Wert in China | usitc.gov (Abruf gesperrt) (Suchauszug) | bestätigt |
| A16 | Samsung: 1983 Einstieg, 1992 größter DRAM-Hersteller | asiae.co.kr (Suchauszug) | bestätigt |
| A17 | Südkorea 1997: rund 58 Mrd. Dollar, 227 Tonnen Gold | en.wikipedia.org, koreaherald.com (Suchauszug) | bestätigt |
| A18 | Pierce/Schott zu PNTR | federalreserve.gov (Suchauszug) | bestätigt |
| A19 | WTO-Beitritt 11. Dezember 2001 | wto.org (Suchauszug) | bestätigt |
| A20 | „Britannien verlor, was es nicht mehr selbst baute“ | Widerspricht Teil 6 (Rückstand in neuen Branchen, die es dort kaum aufgebaut hatte) | falsch |

### Stärken

- Der Fall Japan als Warnung vor geraden Linien.
- Einstieg in Shenzhen.

### Befunde

**B01** · Fehler · mittel · Deutung
- **Stelle:** Der Einwand: „Britannien verlor, was es nicht mehr selbst baute“
- **Problem:** Unbelegte Pauschale, widerspricht Teil 6
- **Beleg:** A20
- **Vorschlag:** Streichen
- **Status:** offen → Ü1 behoben

**B02** · Fehler · leicht · Inhalt
- **Stelle:** Entwurf statt Fertigung: „China lag damals bei nur einigen Prozent, Japan deutlich darüber“
- **Problem:** Ungenau, Japan unbelegt
- **Beleg:** A12
- **Vorschlag:** Zahl nennen, Japan weglassen
- **Status:** offen → Ü1 behoben

**B03** · Mangel · leicht · Form
- **Stelle:** CEPR-Link
- **Problem:** Seite gesperrt, Angabe andernorts bestätigt
- **Beleg:** A11
- **Vorschlag:** Ohne Link nennen
- **Status:** offen → Ü1 behoben

**B04** · Mangel · mittel · Deutung
- **Stelle:** Die Bilanz
- **Problem:** Sechs Thesen in einem Absatz; die offene Frage des Plans nicht beantwortet
- **Beleg:** PLAN_WIRTSCHAFTSMACHT.md
- **Vorschlag:** Jede These mit Urteil und Grenze
- **Status:** offen → Ü1 behoben

**B05** · Mangel · schwer · Form
- **Stelle:** Quellenverzeichnis
- **Problem:** Vier Einträge, keine Links
- **Beleg:** pruefe.py
- **Vorschlag:** Ergänzen
- **Status:** offen → Ü1 behoben

**B06** · Schwäche · mittel · Aufbau
- **Stelle:** Ganzer Text
- **Problem:** 913 Wörter; Südkorea und Krise 1997 fehlen
- **Beleg:** Vorgabe
- **Vorschlag:** Ausbauen
- **Status:** offen → Ü1 behoben

### Urteil

Die Linie stimmt, der Entwurf war zu dünn für den Schluss einer Reihe.

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Überarbeitet am 2026-12-31 und dabei auftragsgemäß ausgebaut. Wörter vorher und nachher: 913 → 3512.

| Befund | Was getan wurde | Status |
|---|---|---|
| B01 | Durch den belegbaren Vergleich mit Aufholern ersetzt | behoben |
| B02 | Rund sechs Prozent, Japan gestrichen | behoben |
| B03 | Link entfernt | behoben |
| B04 | Bilanz neu geschrieben, mit Links zu den Teilen | behoben |
| B05 | Neu aufgebaut | behoben |
| B06 | Ausgebaut, zwei neue Kapitel | behoben |

Neu hinzugekommene Tatsachen (in der nächsten Prüfung prüfen):

- Xiaogang, Familienverantwortung, Naughtons Herauswachsen aus dem Plan, Internet und Plattformen, Asienkrise in Thailand: Überblickswissen oder Suchauszüge
- Baldwin, Levinson: Suchauszüge

Messwerte danach: pruefe.py ohne FEHLER (Hinweise nur zu Länge und Kapitelzahl der Langfassungs-Vorgabe).
