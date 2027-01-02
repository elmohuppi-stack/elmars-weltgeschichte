# Prüfprotokoll: Dein Gesicht ist der Ausweis

- **Datei:** `content/querschnitt/netz/05-gesicht.md` (dazu die Kurzfassung `-kurz.md`, mitgeprüft)
- **Adresse:** `/artikel/netz-gesicht/`
- **Fassung:** lang und kurz
- **Leitfrage:** Was ändert sich, wenn jedes Foto eines Fremden einen Namen liefern kann?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2027-01-02 | 748 / 212 | 2 | 3 | 1 | 10 | 5 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2027-01-02, Stand 00e1cd9 mit ungespeicherten Änderungen (Artikel noch nicht committet). Websuche: ja. Ganz gelesen: ja, lang und kurz. Build nicht ausgeführt.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 748 / 212 |
| Kapitel (`##`) | 7 / 3 |
| mittlere Satzlänge | 14,7 / 9,7 |
| Listen | 0 |
| `FEHLER` von pruefe.py | lang 1 (weniger als 5 Quellen); kurz 3 (fragen, stationen, Quellen) |
| Vorlesedauer | 6 / 2 Minuten |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Frage, Anker, was hängen bleibt |
|---|---|
| Milliarden Bilder | Was ist Clearview? |
| Wer sucht | Wer nutzt es? NYPD, Ukraine, ICE |
| Fehler mit Folgen | Wie zuverlässig? |
| Die Strafen | Was sagen Behörden? |
| Berlin will suchen lassen | Was plant Deutschland? |
| Die Straße ohne Namen | Was geht verloren? |
| Was man sagen kann | Belegt und offen |

### Behauptungen

| Nr. | Behauptung im Artikel | Quelle | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Frau aus Tennessee: Treffer, Alibi zu spät beachtet | https://en.wikipedia.org/wiki/Clearview_AI; https://www.mprnews.org/story/2026/03/24/fargo-police-chief-apologizes-for-mistakes-in-aiaided-arrest | ungenau | B02 |
| A02 | Gründung 2017, Thiel, mehr als 70 Mrd. Bilder | https://en.wikipedia.org/wiki/Clearview_AI | bestätigt | – |
| A03 | ACLU: in den USA nur noch an staatliche Stellen | https://en.wikipedia.org/wiki/Clearview_AI | ungenau | B05 |
| A04 | NYPD 11.000 Suchen, Ukraine März 2022, ICE 9,2 Mio. | https://en.wikipedia.org/wiki/Clearview_AI | bestätigt | – |
| A05 | Beim Suchen in großer Menge hatte die Firma nicht teilgenommen | https://idtechwire.com/clearview-does-well-another-nist-test-112904/ | falsch | B01 |
| A06 | Niederlande 30,5 Mio. Euro | https://en.wikipedia.org/wiki/Clearview_AI | bestätigt | – |
| A07 | Großbritannien: Streit, ob Recht greift | https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/uk-upper-tribunal-hands-down-judgment-on-clearview-ai-inc (Suchauszug); https://en.wikipedia.org/wiki/Clearview_AI | ungenau | B03 |
| A08 | Kabinett April 2026, drei Behörden, Richter, Hubig | https://www.heise.de/en/news/Digital-dragnet-Search-Government-votes-for-biometric-matching-and-AI-analysis-11277058.html | bestätigt | – |
| A09 | 14 Organisationen: ohne Datenbank kaum möglich, Auslandsdienste umgehen EU-Recht | https://www.heise.de/en/news/Digital-dragnet-Search-Government-votes-for-biometric-matching-and-AI-analysis-11277058.html | falsch | B04 |
| A10 | Aktivisten 2026 erfasst (nach Berichten) | https://en.wikipedia.org/wiki/Clearview_AI | bestätigt | – |

### Stärken

- Einstieg über einen Fall, Frage „Alibi“
- „Die Straße ohne Namen“: die Last verschiebt sich
- Abwägung: Nutzen bei Straftaten wird genannt

### Befunde

**B01** · Fehler · schwer · Inhalt
- **Stelle:** Fehler mit Folgen: „Beim Suchen in einer riesigen Menge, dem eigentlichen Alltag, hatte die Firma nicht teilgenommen, und die Werbezahlen von fast hundert Prozent stammen aus eigenen Tests.“
- **Problem:** Falsch. Clearview nahm im Oktober 2021 zunächst nur am 1:1-Test teil, reichte aber im November 2021 auch zum 1:N-Suchtest ein und lag dort weltweit unter den ersten zehn. Eine Firma wird sachlich falsch belastet.
- **Beleg:** https://idtechwire.com/clearview-does-well-another-nist-test-112904/ (29.11.2021). Wikipedia nennt nur den früheren Stand.
- **Vorschlag:** „Ein amerikanisches Institut, NIST, sah Clearview 2021 beim Vergleich zweier Bilder und später auch beim Suchen in großen Bildbeständen unter den besten. Gemessen wurde an Testbeständen, die viel kleiner sind als die Datenbank der Firma; Laborwerte sagen wenig über unscharfe Kamerabilder.“ Den zweiten Satz vorher am NIST-Bericht prüfen oder weglassen.
- **Status:** offen

**B02** · Mangel · schwer · Deutung
- **Stelle:** Einstieg lang und kurz: „Eine Frau aus Tennessee wird festgenommen ... in dem sie nach eigener Darstellung nicht war ... ihr Alibi wurde zu spät beachtet.“
- **Problem:** Es fehlt, dass sie monatelang in Haft saß, dass die Anklage im Dezember 2025 fallen gelassen wurde, nachdem Bankunterlagen sie in Tennessee zeigten, und dass der Polizeichef Fehler einräumte. Im Präsens und nur mit „eigener Darstellung“ bleibt sie verdächtig. Fair ist auch: Laut Polizei stützte man sich nicht allein auf die Software; die Stadt bestreitet in der laufenden Klage ein Fehlverhalten.
- **Beleg:** https://www.mprnews.org/story/2026/03/24/fargo-police-chief-apologizes-for-mistakes-in-aiaided-arrest; https://mprnews.org/story/2026/09/16/angela-lipps-sues-fargo-over-ai-aided-arrest ; Datum 24.12.2025 laut Klage (Suchauszug)
- **Vorschlag:** „2025 saß eine Frau aus Tennessee monatelang in Haft, wegen eines Betrugs in North Dakota, wo sie nach eigenen Angaben nie gewesen war. Der Verdacht ging auf einen Treffer einer Gesichtssoftware zurück. Erst als Bankunterlagen zeigten, dass sie zur Tatzeit in Tennessee war, wurde die Anklage im Dezember 2025 fallen gelassen. Der Polizeichef räumte Fehler ein; die Stadt, die sie verklagt hat, weist eine Rechtsverletzung zurück.“ Kurzfassung entsprechend.
- **Status:** offen

**B03** · Mangel · mittel · Inhalt
- **Stelle:** Die Strafen: „In Großbritannien stritt man jahrelang, ob das britische Recht überhaupt greift.“
- **Problem:** Der Ausgang fehlt: Das Upper Tribunal entschied im Oktober 2025, dass es greift; Clearview darf in die nächste Instanz, das Bußgeld (rund 7,5 Mio. Pfund) ist noch nicht endgültig.
- **Beleg:** https://en.wikipedia.org/wiki/Clearview_AI; ICO-Mitteilung 10/2025 und https://www.ashfords.co.uk/insights/articles/the-extra-territorial-reach-of-the-uk-gdpr-clearview-ai-is-permitted-to-appeal (Suchauszüge)
- **Vorschlag:** „In Großbritannien entschied ein Berufungsgericht 2025, dass das britische Datenschutzrecht greift; Clearview geht dagegen weiter vor.“
- **Status:** offen

**B04** · Fehler · mittel · Inhalt
- **Stelle:** Berlin will suchen lassen: „Vierzehn Organisationen ... widersprechen: Ohne eine aufbereitete Datenbank ... und eine Beauftragung privater Dienste im Ausland umgehe europäisches Recht.“
- **Problem:** Falsche Zuschreibung. Laut heise warnen die 14 Organisationen vor Massenüberwachung und dem Ende der Anonymität und kritisieren Dienste wie Clearview und PimEyes (Kontrolle über Daten). Das Datenbank-Argument stammt von Fachleuten, der Umgehungsvorwurf vom Grünen Konstantin von Notz und betrifft „europäische Bürgerrechte“.
- **Beleg:** https://www.heise.de/en/news/Digital-dragnet-Search-Government-votes-for-biometric-matching-and-AI-analysis-11277058.html
- **Vorschlag:** „Vierzehn Organisationen ... warnen vor Massenüberwachung und dem Ende der Anonymität. Fachleute halten einen solchen Abgleich ohne aufbereitete Datenbank für technisch kaum möglich; der Grünen-Politiker Konstantin von Notz sieht in der Auslagerung ins Ausland den Versuch, europäische Bürgerrechte zu umgehen.“
- **Status:** offen

**B05** · Feinschliff · leicht · Inhalt
- **Stelle:** Milliarden Bilder: „verkauft die Firma in den USA nur noch an staatliche Stellen“
- **Problem:** Der Vergleich untersagt den Verkauf an die meisten Privaten.
- **Beleg:** https://en.wikipedia.org/wiki/Clearview_AI
- **Vorschlag:** „an Private in der Regel nicht mehr“
- **Status:** offen

**B06** · Mangel · mittel · Form
- **Stelle:** Quellen
- **Problem:** Nur zwei Quellen (pruefe.py FEHLER); der Fall Tennessee hat nur Wikipedia.
- **Beleg:** pruefe.py
- **Vorschlag:** MPR News und NIST-Beleg ergänzen.
- **Status:** offen

### Urteil

Verständlich und anschaulich. Zwei Stellen tragen nicht: die Aussage zum NIST-Test ist falsch, und der Fall der Frau ist ohne seinen Ausgang erzählt.

Die wichtigsten Maßnahmen:

1. NIST-Satz berichtigen (B01)
2. Fall Tennessee mit Ausgang und Gegenposition erzählen, auch kurz (B02)
3. Kritik richtig zuordnen (B04)
4. Britisches Urteil nachtragen (B03)

### Entscheidungen für Elmar

keine

## Bearbeitung (2027-01-02)

Die schweren und mittleren Befunde sind eingearbeitet. Neu eingefügte Angaben aus Suchauszügen des Prüfers wurden nicht geöffnet; keine zweite Prüfung.
