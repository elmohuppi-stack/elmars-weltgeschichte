# Prüfprotokoll: Der Spion in der Hosentasche

- **Datei:** `content/querschnitt/netz/06-spion.md` (dazu die Kurzfassung `-kurz.md`, mitgeprüft)
- **Adresse:** `/artikel/netz-spion/`
- **Fassung:** lang und kurz
- **Leitfrage:** Wenn Nachrichten verschlüsselt sind, wie kommen Staaten dann an ihren Inhalt, und was kostet das alle anderen?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2027-01-02 | 744 / 214 | 1 | 2 | 2 | 9 | 2 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2027-01-02, Stand 00e1cd9 mit ungespeicherten Änderungen (Artikel noch nicht committet). Websuche: ja. Ganz gelesen: ja, lang und kurz. Build nicht ausgeführt.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 744 / 214 |
| Kapitel (`##`) | 7 / 3 |
| mittlere Satzlänge | 12,6 / 10,1 |
| Listen | 0 |
| `FEHLER` von pruefe.py | lang 1 (weniger als 5 Quellen); kurz 3 (fragen, stationen, Quellen) |
| Vorlesedauer | 6 / 2 Minuten |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Frage, Anker, was hängen bleibt |
|---|---|
| Die Lücke | Warum reicht Verschlüsselung nicht? |
| Ein Anruf genügt | Was kann Pegasus? 50.000 Nummern |
| Wer haftet | Wird NSO belangt? Urteile |
| Der Staatstrojaner | Darf Deutschland? BGH, BVerfG |
| Vor dem Verschlüsseln | Was ist die Chatkontrolle? |
| Das Muster | Einzelne oder alle |
| Was man sagen kann | Belegt und offen |

### Behauptungen

| Nr. | Behauptung im Artikel | Quelle | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Mansoor 2016, drei Schwachstellen, Patch binnen Tagen | https://en.wikipedia.org/wiki/Pegasus_(spyware) | bestätigt | – |
| A02 | Israel genehmigt Ausfuhren; Polen 578 | https://en.wikipedia.org/wiki/Pegasus_(spyware) | bestätigt | – |
| A03 | NSO hält die Liste für unzuverlässig | https://en.wikipedia.org/wiki/Pegasus_(spyware) | ungenau | B04 |
| A04 | Dez. 2024 Haftung, 1.400 Nutzer; 2025 Jury, Kürzung, Unterlassung; Sperrliste 2021 | https://en.wikipedia.org/wiki/Pegasus_(spyware) | bestätigt | – |
| A05 | 2026 Klage salvadorianischer Journalisten mangels Zuständigkeit abgewiesen | https://therecord.media/judge-dismisses-spyware-case-brought-by-salvadoran-journalists | bestätigt | – |
| A06 | BGH 2007 | https://de.wikipedia.org/wiki/Online-Durchsuchung | bestätigt | – |
| A07 | BVerfG 2025: Zitiergebot, gilt fort | https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2025/bvg25-069.html | bestätigt | – |
| A08 | EU-Vorschlag Mai 2022, EDSA/EDSB, Kinderschutzbund, TU Darmstadt, bis April 2028 | https://de.wikipedia.org/wiki/Chatkontrolle | bestätigt | – |
| A09 | Behörden könnten ... anweisen; keine Einigung (ohne Stand von Rat und Parlament) | https://eucrim.eu/news/csa-regulation-council-position-reached/ (Suchauszug) | ungenau | B01 |

### Stärken

- Erklärung „Die Lücke“ in wenigen Sätzen
- Beide Seiten zum Staatstrojaner und zur Chatkontrolle ernst genommen
- Unterschied Richterbeschluss gegen Prüfung aller

### Befunde

**B01** · Mangel · schwer · Inhalt
- **Stelle:** Vor dem Verschlüsseln und Das Muster: „Behörden könnten Anbieter anweisen ...“, „die andere auf alle“; Kurzfassung: „Die EU-Kommission will seit 2022 Anbieter verpflichten dürfen“; fragen
- **Problem:** Es fehlt, dass der Rat der EU sich am 26.11.2025 auf eine Position ohne verpflichtende Aufdeckungsanordnungen geeinigt hat; das Parlament lehnt anlassloses Scannen seit 2023 ebenfalls ab. Der Leser glaubt, die Pflicht zum Scannen stehe unmittelbar zur Entscheidung.
- **Beleg:** https://eucrim.eu/news/csa-regulation-council-position-reached/ und Ratsdokument (Suchauszüge); https://de.wikipedia.org/wiki/Chatkontrolle (Parlament, Verlängerung)
- **Vorschlag:** „Das Parlament lehnte anlassloses Scannen 2023 ab, und auch die Mitgliedstaaten strichen im November 2025 die verpflichtenden Anordnungen aus ihrer Fassung. Freiwilliges Scannen soll bleiben, eine spätere Pflicht wird überprüft. Die Verhandlungen dauern an.“ In Kurzfassung und fragen angleichen; „Das Muster“ als Aussage über den Vorschlag von 2022 formulieren. Vor dem Einfügen das Ratsdokument öffnen.
- **Status:** offen

**B02** · Mangel · mittel · Inhalt
- **Stelle:** Der Staatstrojaner / Was man sagen kann: „Offen ist, wie oft Behörden es tatsächlich nutzen“
- **Problem:** Dass das Bundeskriminalamt selbst Pegasus beschafft (Ende 2019) und in wenigen Fällen eingesetzt hat, fehlt. Das ist der naheliegendste Bezug für deutsche Leser.
- **Beleg:** https://orf.at/stories/3227733/ (7.9.2021)
- **Vorschlag:** Ergänzen: „2021 wurde bekannt, dass auch das Bundeskriminalamt Pegasus beschafft und in wenigen Fällen eingesetzt hat, nach Berichten in einer eingeschränkten Fassung.“
- **Status:** offen

**B03** · Mangel · mittel · Form
- **Stelle:** Quellen und Prüfpunkte
- **Problem:** Weniger als fünf Quellen (pruefe.py FEHLER). Die Prüfpunkte sind überholt: BVerfG 2025 und The Record sind nun bestätigt.
- **Beleg:** https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2025/bvg25-069.html
- **Vorschlag:** Pressemitteilung Nr. 69/2025 und die Ratsposition ins Verzeichnis, Prüfpunkte anpassen.
- **Status:** offen

**B04** · Feinschliff · leicht · Inhalt
- **Stelle:** Ein Anruf genügt: „NSO hält die Liste für unzuverlässig.“
- **Problem:** NSO bestreitet mehr: Die Liste sei keine Zielliste und habe mit der Firma nichts zu tun.
- **Beleg:** https://www.occrp.org/en/project/the-pegasus-project/nso-group-responds (Suchauszug)
- **Vorschlag:** „NSO bestreitet, dass es sich um eine Liste von Zielen handelt oder dass sie von der Firma stammt.“
- **Status:** offen

**B05** · Feinschliff · leicht · Inhalt
- **Stelle:** Wer haftet / Chatkontrolle
- **Problem:** Kläger aus El Salvador wollen in Berufung gehen; freiwilliges Scannen nimmt nach Berichten Ende-zu-Ende-verschlüsselte Dienste aus (nicht amtlich geprüft).
- **Beleg:** therecord.media; Suchauszug
- **Vorschlag:** Je ein Halbsatz.
- **Status:** offen

### Urteil

Ein klarer, fairer Text. Die Rechtslage in Deutschland hält. Zur Chatkontrolle fehlt der entscheidende Stand seit Ende 2025.

Die wichtigsten Maßnahmen:

1. Rats- und Parlamentsposition nachtragen, auch in Kurzfassung und fragen (B01)
2. BKA und Pegasus nennen (B02)

### Entscheidungen für Elmar

keine

## Bearbeitung (2027-01-02)

Die schweren und mittleren Befunde sind eingearbeitet. Neu eingefügte Angaben aus Suchauszügen des Prüfers wurden nicht geöffnet; keine zweite Prüfung.
