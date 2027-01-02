# Prüfprotokoll: Das Netz, das keiner beherrschen sollte

- **Datei:** `content/querschnitt/netz/01-freiheit.md` (dazu `01-freiheit-kurz.md`)
- **Adresse:** `/artikel/netz-freiheit/`
- **Fassung:** lang und kurz
- **Leitfrage:** Wie wurde aus einem Netz, das keiner beherrschen sollte, eines, in dem wenige sehr viel sehen?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2027-01-02 | 495 / kurz 137 | 0 | 2 | 4 | 7 | 1 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2027-01-02, Stand 8c887d1 mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja. Knappe Prüfung (Auftakt einer Reihe): ohne Gliederungsprobe und Sprechprobe.

### Messwerte

pruefe.py: 495 Wörter, 5 Kapitel, Satzlänge 14,4, 0 Listen; ein FEHLER (Quellenverzeichnis unter 5 Einträgen). pruefe_kurz.py: 137 Wörter, kein FEHLER; Kapitelanker 3 und 4 stimmen. pruefe.py auf der Kurzfassung meldet die für lange Texte üblichen Fehler.

### Behauptungen

| Nr. | Kapitel | Behauptung | Quelle | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einleitung | Baran, RAND, Netz gegen Angriffe, Anfang der sechziger Jahre, so nicht gebaut | https://en.wikipedia.org/wiki/Paul_Baran | bestätigt (das Bild "Fischernetz" steht dort nicht; es steht so auch im Artikel pc-netz-telefon) | – |
| A02 | Einleitung | Zerlegen in Stücke ging in die heutige Technik ein | https://en.wikipedia.org/wiki/Packet_switching | ungenau: Davies entwickelte es unabhängig, fehlt | B04 |
| A03 | Netz ohne Mitte | ARPANET verband 1969 Rechner an US-Forschungsorten | https://en.wikipedia.org/wiki/ARPANET | bestätigt (29. Oktober 1969) | – |
| A04 | Versprechen | CERN 1993, ohne Gebühren frei | https://w3.org/blog/2023/30th-anniversary-of-licensing-the-web-for-general-use-and-at-no-cost | bestätigt | – |
| A05 | 2013 | Juni 2013, Snowden, US-Dienste | https://www.history.com/this-day-in-history/June-5/edward-snowden-discloses-u-s-government-operations | bestätigt (britischer Dienst dort nicht erwähnt, nur im Suchauszug) | – |
| A06 | 2013 | Das Sammeln sei seither zu Werbefirmen und Händlern "gewandert" | content/querschnitt/netz/02-ware.md (Anzeigen ab 2000, DoubleClick 2007) | falsch als Abfolge | B01 |
| A07 | Reihe | Elf Folgeteile, Verweise und Themen | content/querschnitt/netz/02 bis 12 | bestätigt: alle Adressen vorhanden und veroeffentlicht | – |

### Befunde

**B01** · Fehler · mittel · Deutung
- **Stelle:** Der Schock von 2013: "Zugleich ist das Sammeln nicht weniger geworden, sondern an andere Stellen gewandert"
- **Problem:** Klingt, als hätten Firmen erst nach 2013 übernommen, was Dienste aufgaben. Das kommerzielle Sammeln ist älter, und die Dienste sammeln weiter.
- **Beleg:** A06
- **Vorschlag:** "Gesammelt wird weiter, von Diensten und, schon lange vor 2013, von Firmen: die mit Werbung verdienen, Standorte verkaufen oder verstreute Akten verbinden."
- **Status:** offen

**B02** · Mangel · mittel · Form
- **Stelle:** Quellen und weiterführende Literatur
- **Problem:** Nur Baran und Packet switching; ARPANET, CERN 1993, Snowden und China haben keinen Beleg.
- **Beleg:** Quellenverzeichnis
- **Vorschlag:** Ergänzen: https://en.wikipedia.org/wiki/ARPANET, https://w3.org/blog/2023/30th-anniversary-of-licensing-the-web-for-general-use-and-at-no-cost, die History.com-Seite aus A05 und einen geprüften Beleg zu Chinas Netz. Bei der Kurzfassung mindestens CERN und Snowden.
- **Status:** offen

**B03** · Fehler · leicht · Form
- **Stelle:** `fragen`, "Wo sitzen heute die Engstellen?": "Leitungen"
- **Problem:** Der genannte Abschnitt spricht nicht von Leitungen (die Kurzfassung tut es).
- **Vorschlag:** Im Kapitel "Die Engstellen" Leitungen nennen oder aus `fragen` streichen.
- **Status:** offen

**B04** · Mangel · leicht · Inhalt
- **Stelle:** Einleitung: "sein Gedanke, Nachrichten in Stücke zu zerlegen"
- **Problem:** Donald Davies fehlt.
- **Beleg:** A02
- **Vorschlag:** "Sein Gedanke, den unabhängig auch der Brite Donald Davies hatte, ..."
- **Status:** offen

**B05** · Feinschliff · leicht · Inhalt
- **Stelle:** Das große Versprechen: "Damit konnte jeder eine Seite ins Netz stellen."
- **Vorschlag:** "Damit durfte jeder die Technik nutzen, um Seiten ins Netz zu stellen."
- **Status:** offen

**B06** · Schwäche · leicht · Aufbau
- **Stelle:** ganzer Artikel (495 Wörter)
- **Problem:** Weit unter der üblichen Länge; Kurzfassung entsprechend knapp.
- **Vorschlag:** Nur ausbauen, wenn Elmar es möchte.
- **Status:** offen

### Urteil

Die Tatsachen halten, der Überblick über die Reihe stimmt, alle Verweise führen auf vorhandene Teile. Offen sind eine schiefe Abfolge beim Sammeln nach 2013 und ein dünnes Quellenverzeichnis.

### Entscheidungen für Elmar

keine

## Bearbeitung (2027-01-02)

Die mittleren Befunde sind eingearbeitet. Keine zweite Prüfung.
