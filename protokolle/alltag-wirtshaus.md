# Prüfprotokoll: Im Wirtshaus: Was man trank, wo und mit wem

- **Datei:** `content/querschnitt/alltag/wirtshaus.md`
- **Adresse:** `/artikel/alltag-wirtshaus/`
- **Fassung:** lang
- **Leitfrage:** Was taten Menschen, wenn sie das Haus verließen, um zu trinken und zu reden?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | nicht gemessen | 2 | 3 | 4 | 14 | 7 |

**Abnahme:** offen

## Prüfung 1

Sparprüfung auf Auftrag: Websuche ja, ganz gelesen, keine Skripte, kein Build, keine Gliederungsprobe. Die Kürze ist gewollt. Stand: uncommittete Dateien.

### Behauptungen

| Nr. | Behauptung | Quelle (geöffnet, sonst vermerkt) | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Hammurabi regelt Schankwirtinnen (§§ 108-111) | https://avalon.law.yale.edu/ancient/hamcode.asp | bestätigt | – |
| A02 | Bier in Mesopotamien und Ägypten, aus Brot | https://de.wikipedia.org/wiki/Bier | bestätigt | – |
| A03 | Hopfenbier verdrängt Kräuterbier 13.-16. Jh. „in Europa“ | ebd. („in Mitteleuropa“) | ungenau | B06 |
| A04 | Rum-Seldschuken, 13. Jh., 30-40 km | https://de.wikipedia.org/wiki/Karawanserei | bestätigt | B08 |
| A05 | Chinesische Teehäuser: Gespräche, Nachrichten, Unterhaltung | https://de.wikipedia.org/wiki/Teehaus (nur Geselligkeit) | nicht prüfbar | B05 |
| A06 | Belgrad 1522 | https://de.wikipedia.org/wiki/Kaffeehaus, https://en.wikipedia.org/wiki/Kafana (1521 bzw. „according to some“ nach 1738), https://en.wikipedia.org/wiki/History_of_coffee (Kaffee 1554 in Istanbul) | umstritten | B02 |
| A07 | Venedig 1647 | de.wikipedia Kaffeehaus (1647), en.wikipedia History of coffee (1645); Suchauszug auch 1681/83 | umstritten | B03 |
| A08 | Oxford 1650, London 1652, Wien 1685 | https://de.wikipedia.org/wiki/Kaffeehaus | bestätigt | – |
| A09 | Lloyd's: 1688 entsteht daraus das Versicherungszentrum | https://en.wikipedia.org/wiki/Lloyd%27s_Coffee_House (Eröffnung 1686) | ungenau | B04 |
| A10 | Verbote auch im Osmanischen Reich | https://en.wikipedia.org/wiki/History_of_coffee (Beschränkungen 1567, 1583, Verbot vor 1524) | bestätigt | – |
| A11 | USA 1920 bis 1933 | https://en.wikipedia.org/wiki/Prohibition_in_the_United_States (Herstellung, Transport, Verkauf, Import) | bestätigt | – |
| A12 | Bild Ostade, „Männer“ | Met-Sammlungs-API 396326 (Schlagworte auch „Women“) | ungenau | B07 |
| A13 | Bild Teynard, Assiut, 1851-52, CC0 | Met-Sammlungs-API 261815 | bestätigt | – |
| A14 | Verweis /artikel/alltag-unterwegs/ | Suche in content/: kein solcher slug | falsch | B01 |

Die Objektseiten des Met antworteten auf den Abruf mit 429 und wurden nicht weiter aufgerufen.

### Stärken

Der Einstieg mit dem Fremden in der Stube und der Schlusssatz.

### Befunde

**B01 · schwer · Fehler · offen** — „Die Herberge am Weg“: Link auf `/artikel/alltag-unterwegs/`, den Artikel gibt es nicht (toter Link). `related` nennt außerdem `alltag-nachrichten` und `alltag-freie-zeit`, die es ebenfalls nicht gibt. Vorschlag: „ Von den Wegen erzählt [der Artikel über das Unterwegssein](/artikel/alltag-unterwegs/).“ → streichen; `related: ["alltag-nachrichten", "alltag-freie-zeit", "alltag-mahlzeiten"]` → `related: ["alltag-mahlzeiten"]` (außer die Artikel gehen gleichzeitig live).

**B02 · schwer · Fehler (umstritten) · offen** — Belgrad 1522 steht als gesichert in Text und `stationen`; die Belege schwanken, und nach Peçevi kam der Kaffee erst 1554 nach Istanbul. Vorschlag Text: „1522 entstand in Belgrad ein frühes Kaffeehaus.“ → „In Istanbul öffneten 1554 zwei Händler aus Aleppo und Damaskus ein Kaffeehaus.“ Station: `1522`/„Kaffeehaus in Belgrad“/„Ein erstes dokumentiertes Kaffeehaus Südosteuropas entsteht.“ → `1554`/„Kaffeehaus in Istanbul“/„Zwei Händler aus Aleppo und Damaskus eröffnen ein Kaffeehaus.“

**B03 · mittel · umstritten · offen** — Venedig 1647 als sicher (Text, Station). Vorschlag: „Venedig bekam 1647 eines“ → „Venedig soll 1647 eines bekommen haben“; Station „Unter den Arkaden am Markusplatz öffnet ein Café.“ → „Am Markusplatz soll ein erstes Café geöffnet haben.“

**B04 · mittel · Fehler (ungenau) · offen** — „In London trafen sich Kaufleute bei Lloyd's, woraus 1688 ein Zentrum für Schiffsversicherungen entstand.“ 1688 ist eine Frühzeit des Lokals, die Versicherungsbörse wuchs erst danach. Vorschlag → „In London trafen sich seit den 1680er Jahren Kaufleute und Reeder in Lloyd's Kaffeehaus; nach und nach wurde daraus ein Zentrum für Schiffsversicherungen.“ Station „In Londons Kaffeehaus entsteht ein Treffpunkt für Schiffsversicherer.“ → „Lloyd's Kaffeehaus ist belegt; hier treffen sich bald Schiffsversicherer.“

**B05 · mittel · Mangel · offen** — Die als Quelle genannte Teehaus-Seite stützt nur die Geselligkeit. Vorschlag: „mit Gesprächen, Nachrichten und oft auch Unterhaltung“ → „wo man zusammensaß und redete“.

**B06 · leicht** — „In Europa verdrängte Hopfenbier“ → „In Mitteleuropa verdrängte Hopfenbier“.

**B07 · leicht** — Bildtext „Männer“: rechts sitzt vermutlich eine Frau. „Männer in einer dunklen Schankstube“ → „Gäste in einer dunklen Schankstube“; Unterschrift „Raucher in der Schenke“ passt.

**B08 · leicht** — Die zwei Seldschuken-Sätze folgen fast wörtlich der Wikipedia; umformulieren.

**B09 · leicht** — Prohibition: „den Handel mit Alkohol“ → „Herstellung und Verkauf von Alkohol“.

### Urteil

Lesbar und in sich stimmig. Vor der Freigabe müssen der tote Link und das Belgrader Datum weg.

## Überarbeitung 1 (2026-12-29)

Schwere und mittlere Befunde dieser Prüfung wurden eingearbeitet (Status: behoben, noch nicht nachgeprüft).
