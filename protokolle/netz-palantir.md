# Prüfprotokoll: Palantir: Wenn aus verstreuten Akten ein Bild wird

- **Datei:** `content/querschnitt/netz/04-palantir.md`, dazu `04-palantir-kurz.md`
- **Adresse:** `/artikel/netz-palantir/`
- **Fassung:** lang und kurz (ein gemeinsames Protokoll auf Auftrag)
- **Leitfrage:** Was geschieht, wenn ein Staat alles, was er über Menschen gespeichert hat, auf einmal durchsuchen kann, und wer setzt ihm dabei Grenzen?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2027-01-02 | 2910 / 534 | 3 | 7 | 6 | 30 | 11 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2027-01-02, Stand e40561b mit ungespeicherten Änderungen. Websuche: ja, gezielt und stichprobenartig. Ganz gelesen: ja. Während der Prüfung wurden die Artikel verändert (Bilder, Kapitelanker der Kurzfassung); die Anker `#kapitel-1` und `#kapitel-7` sind jetzt richtig. Build nicht ausgeführt.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 2910 (kurz 534) |
| Kapitel (`##`) | 14 (kurz 4) |
| mittlere Satzlänge | 13,3 (kurz 11,6) |
| Listen | 0 |
| `FEHLER` von pruefe.py | lang 0; kurz 3 (fragen, stationen, Quellenzahl; bei Kurzfassungen üblich bzw. ohne Gewicht) |
| Hinweise von pruefe.py | unter Längenvorgabe, kurze Kapitel |
| Vorlesedauer | 23 Minuten (kurz 4) |
| Aufnahme | keine geprüft |

### Gliederungsprobe

Jedes der 14 Kapitel hat eine erkennbare Frage; Anker fehlen vor allem in „Vom Geheimdienst zur Weltfirma“, „Deutschland sucht den Ausweg“ und „Was man sagen kann“ (dort nur Zahlen bzw. Bilanz). Keine Doppelkapitel. Der Schluss beantwortet die Leitfrage.

### Behauptungen

| Nr. | Behauptung | Quelle (geöffnet) | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Frankfurt 1979: 18.000 Barzahler, zwei Falschnamen, Heißler | de.wikipedia.org/wiki/Rasterfahndung | bestätigt | – |
| A02 | 8,3 Millionen Datensätze, ein Verfahren, eingestellt | ebenda (dort ohne Fußnote) | bestätigt | – |
| A03 | Kläger 1978, Schwelle konkrete Gefahr, Kriterien, Sondervotum | bundesverfassungsgericht.de, PM 40/2006 | bestätigt | – |
| A04 | Gründung Mai 2003, Gründer, Name durch Thiel | en.wikipedia.org/wiki/Palantir | bestätigt | – |
| A05 | In-Q-Tel 2 Mio., 30 Mio. von Thiel und Fonds | ebenda | bestätigt | – |
| A06 | Prototyp 2004 von „einem früheren PayPal-Ingenieur“ | ebenda (Gettings mit Lonsdale und Cohen) | ungenau | B13 |
| A07 | 70 Prozent Staat, Karp-Zitat | TechCrunch 2010 | bestätigt | – |
| A08 | Gotham, 125 Kunden, Umsatz 2019, Verlust, kein Datenhandel | S-1/A, sec.gov | bestätigt | – |
| A09 | Karp: gewählte Regierungen entscheiden | Wiedergabe des Briefs, aletteraday.substack.com | nicht prüfbar (gewählte Regierungen dort nicht genannt) | B08 |
| A10 | Umsatz 2025 rund 4,5 Mrd. mit Gewinn | en.wikipedia; 10-K laut Suche | bestätigt | – |
| A11 | Hessen: nur ein Anbieter, Anschlag 2018, Risiko, Server, Quellcode | innen.hessen.de (2023, 2025) | bestätigt | – |
| A12 | Urteil 2023: Tenor, Frist, Auflagen, Hamburg ungenutzt | PM 18/2023 | bestätigt | – |
| A13 | Neues Wissen als eigener Eingriff | netzpolitik.org, PM 18/2023 | bestätigt | – |
| A14 | GFF 2024 gegen Hessen, 2025 gegen Bayern | Suchauszüge netzpolitik, beck-aktuell | nicht prüfbar (nur Auszug), plausibel | – |
| A15 | NRW: Celonis, Oktober 2027, 39 Mio. | digit.site36.net | bestätigt | – |
| A16 | „Datenschützer des Vereins Digitalcourage“ | digit.site36.net | falsch | B01 |
| A17 | BaWü: Vertrag, 113:22, Urabstimmung, Özdemir | european.cloud | bestätigt (Quelle KI-gestützt) | – |
| A18 | Bund: noch keine Beschaffung | Drucksache 21/4923 | bestätigt | – |
| A19 | Dobrindt hat sich dafür ausgesprochen | Drucksache 21/4923 | umstritten (Regierung bestreitet es) | B04 |
| A20 | ELITE: Quellen, US-Bürger, neue Beamte, DSFA | The Intercept | bestätigt | B14 |
| A21 | ImmigrationOS, April 2025, ohne Ausschreibung, 30 Mio. | Suchauszüge (Register, Axios) | nicht prüfbar (nur Auszug), plausibel | – |
| A22 | Maven 1,3 Mrd., festes Programm März 2026 | Suchauszüge (DefenseScoop, Reuters) | nicht prüfbar (nur Auszug), plausibel | – |
| A23 | „Der größte Auftraggeber ist das Militär“ | 10-K laut Suche (kein Beleg dafür) | nicht prüfbar | B07 |
| A24 | NHS 330 Mio. | en.wikipedia; BMA | ungenau (Stand November 2026 fehlt) | B09 |
| A25 | Palantir gegen Schweizer Magazin „gerichtlich vorgegangen“ | SRF, netzpolitik (Auszug) | ungenau (Urteil fehlt) | B02 |
| A26 | Polizeiabfragen, Verweis auf eigenen Artikel | content/querschnitt/wer-kontrolliert-die-kontrolleure.md | falsch | B03 |
| A27 | Predictive Policing: New Orleans, LASER, Santa Cruz, RAND | en.wikipedia | bestätigt | – |
| A28 | Bayern: Fraunhofer-Prüfung | Suchauszüge | nicht prüfbar (nur Auszug), plausibel | – |
| A29 | CLOUD Act | nicht an Quelle geprüft (Fachwissen) | nicht prüfbar | B10 |
| A30 | Dänemark POL-INTEL seit Auftrag 2016 | Suchauszug | bestätigt | – |

### Stärken

- Trennung von Beleg und Behauptung: „Diese Angaben stammen von dem Haus, das die Software eingeführt hat“.
- Gegen die Legende: „Das stimmt nicht“ (CIA-Gründung), „Ein einziges Gesamtregister ist nicht belegt“.
- Beide Seiten im Kapitel „Wer kontrolliert die Suche?“; Thiel ausdrücklich nicht als Ersatzargument.
- Einstieg Frankfurt 1979 und die Rückkehr dazu in der Kurzfassung.

### Befunde

**B01** · Fehler · schwer · Inhalt
- **Stelle:** Deutschland sucht den Ausweg: „Ein Datenschützer des Vereins Digitalcourage brachte es auf den Punkt: Das Problem sei …“
- **Problem:** Falsche Person und Organisation. Die zweite Satzhälfte „nicht die Herkunft der Firma“ steht so nicht im Zitat.
- **Beleg:** Die verlinkte Seite zitiert Tom Jennissen von der Digitalen Gesellschaft: „The core problem is automated data processing“. Digitalcourage kommt nicht vor.
- **Vorschlag:** „Tom Jennissen von der Digitalen Gesellschaft hält den Wechsel deshalb für keine Lösung: Das Kernproblem sei die automatisierte Datenverarbeitung.“
- **Status:** offen

**B02** · Mangel · schwer · Inhalt
- **Stelle:** Wem gehört der Schlüssel?: „Palantir bestreitet die Darstellung des Magazins … und ist gerichtlich dagegen vorgegangen.“
- **Problem:** Der Ausgang fehlt. Der Leser hält den Streit für offen und die Darstellung für zweifelhaft. Das ist ungerecht gegenüber dem Magazin.
- **Beleg:** Das Zürcher Handelsgericht wies im Juni 2026 die Forderung nach Gegendarstellung weitgehend ab (22 von 23 Punkten); Palantir erklärte, das Urteil nicht anzufechten (https://www.srf.ch/news/schweiz/justiz-und-medienrecht-palantir-akzeptiert-urteil-im-streit-mit-der-republik; https://netzpolitik.org/2026/schweiz-die-republik-setzt-sich-gegen-palantir-durch/).
- **Vorschlag:** „Palantir bestritt die Darstellung und verlangte vor Gericht eine Gegendarstellung. Das Zürcher Handelsgericht wies das im Juni 2026 bis auf einen Punkt ab; Palantir nahm das Urteil hin.“ Magazin „Republik“ nennen, Link setzen.
- **Status:** offen

**B03** · Fehler · schwer · Inhalt
- **Stelle:** Wer kontrolliert die Suche?: „Dass es bei der Polizei in Deutschland [unberechtigte Datenabfragen](/artikel/wer-kontrolliert-die-kontrolleure/) gegeben hat, ist aus anderen Zusammenhängen bekannt.“
- **Problem:** Scheinbeleg. Der verlinkte Artikel behandelt Polizeiabfragen nicht.
- **Beleg:** Volltextsuche in der Datei nach Abfrage, NSU, Datenbank, Polizeicomputer: kein Treffer.
- **Vorschlag:** Externen, geöffneten Beleg verlinken (etwa Bericht eines Landesdatenschutzbeauftragten) oder den Satz samt Link streichen.
- **Status:** offen

**B04** · Fehler · mittel · Inhalt
- **Stelle:** Deutschland sucht den Ausweg: „Innenminister Alexander Dobrindt hat sich dafür ausgesprochen, viele Länder sind dagegen.“
- **Problem:** Die im selben Absatz verlinkte Drucksache sagt ausdrücklich, die Annahme, das Ministerium habe sich für eine bestimmte Software ausgesprochen, treffe nicht zu. „viele Länder sind dagegen“ ist ohne Beleg.
- **Beleg:** Drucksache 21/4923, Vorbemerkung und Antwort zu Frage 1.
- **Vorschlag:** „Innenminister Alexander Dobrindt hat die Software öffentlich verteidigt (Interview im Stern, August 2025, vorher öffnen); sein Ministerium erklärte dem Bundestag aber, es habe sich für kein bestimmtes Produkt ausgesprochen.“ Länderhaltung belegen oder streichen.
- **Status:** offen

**B05** · Fehler · mittel · Sprache (beide Fassungen)
- **Stelle:** erster Absatz: „Mitglieder der Rote Armee Fraktion“
- **Problem:** Grammatikfehler im zweiten Satz, sichtbar und hörbar.
- **Vorschlag:** „Mitglieder der Roten Armee Fraktion“.
- **Status:** offen

**B06** · Schwäche · mittel · Deutung
- **Stelle:** Im Krieg: „Was im Krieg Ziele findet, findet in der Heimat Verdächtige.“
- **Problem:** Unbelegte Zuspitzung über die Firma im Ton des Wissens; Maven und Polizeiplattformen sind verschiedene Produkte mit verschiedenen Regeln. Auch „Vom Feind zum Nachbarn“ trägt nur so weit wie B06 belegt ist.
- **Vorschlag:** „Die Grundidee ist verwandt: Daten zusammenführen und Auffälliges vorschlagen. Für Polizisten gelten freilich andere Regeln als für Soldaten.“
- **Status:** offen

**B07** · Mangel · mittel · Inhalt
- **Stelle:** Im Krieg: „Der größte Auftraggeber ist das Militär.“
- **Problem:** Superlativ ohne Beleg. Der Jahresbericht trennt nur Staat (rund 54 Prozent 2025) und Wirtschaft.
- **Beleg:** https://www.sec.gov/Archives/edgar/data/0001321655/000132165526000011/pltr-20251231.htm (nur Suchauszug).
- **Vorschlag:** „Zu den größten Auftraggebern gehört das amerikanische Militär.“
- **Status:** offen

**B08** · Schwäche · mittel · Inhalt
- **Stelle:** Vom Geheimdienst zur Weltfirma: „Über den Einsatz, so das Argument, befinden die gewählten Regierungen. Wer das glaubt …“
- **Problem:** Karp wird ein Argument zugeschrieben, das sich nicht belegen ließ, und der Text greift es dann an. Der Brief stellt die Frage, wer entscheiden soll, und spricht die Ingenieure dafür nicht als zuständig an; auch, dass die Technik der politischen Kontrolle davongelaufen sei.
- **Beleg:** A09.
- **Vorschlag:** Wortlaut im S-1 nachsehen. Sonst: „Wer dann entscheiden soll, wenn nicht die Ingenieure, liegt nahe: Parlamente und Gerichte. Das setzt voraus, dass sie hinschauen.“ als eigene Folgerung kennzeichnen.
- **Status:** offen

**B09** · Mangel · mittel · Inhalt
- **Stelle:** Im Krieg: NHS, „der bis zu 330 Millionen Pfund umfassen kann. Patientenverbände und Abgeordnete kritisieren das“
- **Problem:** Überholt: Die Regierung entschied im November 2026, die Ausstiegsklausel nicht zu ziehen und den Vertrag 2029 enden zu lassen.
- **Beleg:** https://www.bma.org.uk/our-campaigns/all-doctors/patient-data/no-place-for-palantir-end-the-nhs-contract-now
- **Vorschlag:** Einen Satz ergänzen und verlinken.
- **Status:** offen

**B10** · Schwäche · mittel · Deutung
- **Stelle:** Wem gehört der Schlüssel?: CLOUD Act verpflichte solche Firmen zur Herausgabe, „auch wenn sie im Ausland liegen“
- **Problem:** Es fehlt, dass die Pflicht Daten betrifft, die die Firma selbst in Besitz oder Verfügung hat. Ob das bei Rechnern der Polizei zutrifft, ist gerade der Streit.
- **Vorschlag:** „… Daten herauszugeben, über die sie selbst verfügen. Ob das für Rechner gilt, die bei der Polizei stehen, ist der Streitpunkt.“
- **Status:** offen

**B11** · Feinschliff · leicht · Sprache: „Es wurde 2019 eingestellt, laut der Darstellung, weil …“ (welche Darstellung?). Vorschlag: „unter anderem, weil …“. Status: offen
**B12** · Feinschliff · leicht · Inhalt: „Die Länder, die jetzt wechseln wollen, brauchen dafür Jahre“ passt nicht zu NRW (Oktober 2027). „Der neue Anbieter soll in einer Rechenumgebung laufen“: gemeint ist die Software. „Vier Jahre nach dem Urteil“ sind knapp vier. Status: offen
**B13** · Feinschliff · leicht · Inhalt: Prototyp bauten Gettings, Lonsdale und Cohen, nicht ein Ingenieur allein. Status: offen
**B14** · Feinschliff · leicht · Inhalt: Der „confidence score“ bei ELITE bewertet, wie verlässlich die Angabe (etwa die Adresse) ist. Vorschlag: „zeigt, wo eine gesuchte Person vermutlich wohnt und wie sicher die Angabe ist“. Palantirs und des Ministeriums Schweigen gegenüber dem Magazin steht richtig da. Status: offen
**B15** · Mangel · leicht · Form: Ohne Link im Text bleiben ImmigrationOS, Maven, NHS, Dänemark, Schweiz, Bayern, Verfassungsschutz und Klagen der GFF. Das Quellenverzeichnis hat eine Leerzeile mitten in der ersten Liste. Status: offen
**B16** · Feinschliff · leicht · Form: 2910 Wörter gegen Vorgabe 10.000; Stationen 2006 steht vor 2003. Status: offen

### Urteil

Der Artikel ist in Gericht, Firmenzahlen und Hessen solide und im Ton gegenüber Palantir weitgehend fair. Er sollte nicht ohne die Korrektur von B01 bis B03 live gehen: eine falsche Zuschreibung, ein verschwiegenes Gerichtsurteil und ein Scheinbeleg.

Die wichtigsten Maßnahmen:

1. Jennissen statt Digitalcourage (B01)
2. Urteil im Schweizer Fall nachtragen (B02)
3. Scheinbeleg ersetzen (B03)
4. Dobrindt richtig darstellen (B04)
5. Grammatik „Roten Armee Fraktion“ (B05)

### Entscheidungen für Elmar

Keine.

## Bearbeitung (2027-01-02)

B01 bis B07, B09 bis B14 und die Reihenfolge der Stationen sind behoben. B08: Satz als eigene Folgerung umformuliert. B15 (fehlende Links im Text) und B16 (Länge) bleiben offen. Eine erneute Prüfung fand nicht statt.
