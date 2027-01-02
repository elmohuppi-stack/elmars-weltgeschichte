# Prüfprotokoll: Wie viel bleibt privat?

- **Datei:** `content/querschnitt/netz/12-privat.md` (dazu `12-privat-kurz.md`)
- **Adresse:** `/artikel/netz-privat/`
- **Fassung:** lang und kurz
- **Leitfrage:** Was bleibt einem Menschen, wenn so viele Spuren von ihm gespeichert werden, und was kann er ändern?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2027-01-02 | 460 / kurz 139 | 0 | 5 | 2 | 8 | 4 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2027-01-02, Stand 8c887d1 mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja, dazu der Lesetext der Teile 2 bis 11. Knappe Prüfung: ohne Gliederungsprobe und Sprechprobe.

### Messwerte

pruefe.py: 460 Wörter, 5 Kapitel, Satzlänge 11,7, 0 Listen; ein FEHLER (Quellenverzeichnis unter 5 Einträgen). pruefe_kurz.py: 139 Wörter, kein FEHLER; Kapitelanker 2 und 3 stimmen.

### Behauptungen

| Nr. | Kapitel | Behauptung | Quelle | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | 1983 | Urteil 1983, informationelle Selbstbestimmung | https://de.wikipedia.org/wiki/Volksz%C3%A4hlungsurteil | bestätigt (15. Dezember 1983) | – |
| A02 | Einleitung | Wiedergabe der Passage zu Versammlungen | ebenda | bestätigt | – |
| A03 | Einleitung | Gericht gab den Bürgern "in einem Punkt" recht | ebenda; Tenor nur als Suchauszug: https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/1983/12/rs19831215_1bvr020983.html | ungenau | B02 |
| A04 | 1983 | DSGVO gilt seit 2018; Auskunft, Berichtigung, Löschung | https://de.wikipedia.org/wiki/Datenschutz-Grundverordnung | bestätigt (25. Mai 2018) | – |
| A05 | 1983 | Rechte gelten ohne Einschränkung auf den Bereich | https://gdpr-info.eu/art-2-gdpr/ | ungenau: Strafverfolgung, Gefahrenabwehr und Tätigkeiten außerhalb des Unionsrechts sind ausgenommen | B01 |
| A06 | Schluss | Zählung verschoben, 1987 verändert durchgeführt | https://de.wikipedia.org/wiki/Volksz%C3%A4hlung_in_der_Bundesrepublik_Deutschland_1987 | bestätigt | – |
| A07 | Reihe | Zusammenfassung der Reihe | content/querschnitt/netz/02 bis 11 | ungenau: Teile 10 und 11 fehlen | B03 |
| A08 | Reihe | "Regierungen klagen gegeneinander" | content/querschnitt/netz/09-geflecht.md | falsch: dort klagen Bundesstaaten gegen die Bundesregierung, zwischen Staaten gibt es Einreiseverbote | B04 |

### Befunde

**B01** · Mangel · mittel · Inhalt
- **Stelle:** Ein Recht aus dem Jahr 1983: "Sie gibt jedem Anspruch auf Auskunft ... Auf dem Papier ist der Bürger stark."
- **Problem:** Gerade für Polizei und Geheimdienste, um die es in der Reihe geht, gilt die DSGVO nicht. Der Leser glaubt, er habe dort dieselben Rechte.
- **Beleg:** A05
- **Vorschlag:** Nach dem Satz zur Auskunft: "Für Polizei und Strafjustiz gilt sie allerdings nicht; dort greifen eigene Gesetze mit engeren Auskunftsrechten, und Geheimdienste unterliegen wieder anderen Regeln." In "Was man selbst tun kann" passt "bei Firmen Auskunft verlangen" dann.
- **Status:** offen

**B02** · Fehler · mittel · Inhalt
- **Stelle:** Einleitung: "gab ihnen in einem Punkt recht"
- **Problem:** Das Urteil erklärte Vorschriften zur Weitergabe der Daten (§ 9 Abs. 1 bis 3) für nichtig, verlangte Schutzvorkehrungen und begründete ein Grundrecht. "Ein Punkt" verkleinert das; das Erhebungsprogramm selbst hielt es für zulässig.
- **Beleg:** A03
- **Vorschlag:** "gab ihnen zum Teil recht: Zählen durfte der Staat, aber nicht ohne strenge Schutzregeln."
- **Status:** offen

**B03** · Mangel · mittel · Aufbau
- **Stelle:** Was die Reihe gezeigt hat (ebenso Kurzfassung)
- **Problem:** Empfehlungsprogramme (Teil 10) und erfundene Stimmen (Teil 11) kommen nicht vor. "In der Pandemie haben Staaten und Plattformen unter Druck gehandelt" gibt Teil 8 kaum wieder.
- **Beleg:** A07
- **Vorschlag:** Ergänzen: "Programme bestimmen, was sichtbar wird; wie stark das Haltungen verändert, ist offen. Erfundene Konten und nachgeahmte Zeitungen täuschen Mehrheiten vor." Pandemie: "In der Pandemie sprachen Regierungen mit Plattformen, diese entfernten massenhaft Beiträge; eine angeordnete Löschung durch die Bundesregierung ist nicht belegt."
- **Status:** offen

**B04** · Fehler · mittel · Inhalt
- **Stelle:** Was die Reihe gezeigt hat: "Regierungen klagen gegeneinander"
- **Problem:** Keiner der Teile berichtet das.
- **Beleg:** A08
- **Vorschlag:** "Gerichte stoppen Behörden, Bundesstaaten klagen gegen ihre Bundesregierung, Regierungen streiten miteinander, Firmen widersprechen einander."
- **Status:** offen

**B05** · Mangel · mittel · Form
- **Stelle:** Quellen und weiterführende Literatur; `# Prüfpunkte`
- **Problem:** Nur zwei Wikipedia-Seiten; "Die Teile dieser Reihe mit ihren Quellen" ist kein Verweis, und der Rückblick verlinkt keinen Teil.
- **Vorschlag:** Im Kapitel "Was die Reihe gezeigt hat" jede Aussage auf ihren Teil verlinken; die Seiten aus A05 und A06 ins Verzeichnis. Der Prüfpunkt kann entfallen: Beide Links wurden geöffnet.
- **Status:** offen

**B06** · Fehler · leicht · Sprache
- **Stelle:** `fragen`: "Ist alles Überwachung eine Verschwörung?"
- **Vorschlag:** "Steckt hinter der Überwachung eine Verschwörung?" Die Antwort passt dann mit "Nein."
- **Status:** offen

**B07** · Schwäche · leicht · Inhalt
- **Stelle:** 1983: "Der Gedanke ist in die europäische Datenschutz-Grundverordnung eingegangen"
- **Problem:** Die Verordnung baut vor allem auf der Richtlinie von 1995 und der Grundrechtecharta auf; der Satz verkürzt die Herkunft (nicht an einer Quelle geprüft).
- **Vorschlag:** "Verwandte Gedanken prägen die europäische Datenschutz-Grundverordnung."
- **Status:** offen

### Urteil

Daten und Links halten. Der Rückblick lässt zwei Teile aus, enthält eine Aussage ohne Grundlage in der Reihe und verschweigt die Grenze der DSGVO.

### Entscheidungen für Elmar

keine

## Bearbeitung (2027-01-02)

Die mittleren Befunde sind eingearbeitet. Keine zweite Prüfung.
