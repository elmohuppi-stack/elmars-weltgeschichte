# Prüfprotokoll: Talleyrand: Der Bischof, der jede Herrschaft überlebte

- **Datei:** `content/epochen/neuzeit/talleyrand-kurz.md`
- **Adresse:** `/artikel/talleyrand-kurz/`
- **Fassung:** kurz, zu `content/epochen/neuzeit/talleyrand.md`
- **Leitfrage:** Wem hat dieser Mann gedient, der fast jede Herrschaft überlebte? (aus dem Text)

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-29 | 1156 | 0 | 6 | 6 | 14 | 5 |

**Abnahme:** offen

## Prüfung 1

Geprüft am 2026-12-29, Stand 67d6ac8 mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja; gehört: nein, nur den Text der Sprechprobe gelesen.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | 1156 (lange Fassung 14408) |
| Kapitel (`##`) | 4 und Schluss, dazu der Einstieg ohne Zwischenüberschrift; Kapitel 145 bis 234 Wörter |
| mittlere Satzlänge | 11,8 Wörter |
| Listen | 0 |
| `FEHLER` von pruefe.py | 2: `fragen` und `stationen` fehlen; bei Kurzfassungen so gewollt |
| Hinweise von pruefe.py | 3: Vorgaben für lange Artikel (Wörter, Kapitelzahl, kurze Kapitel); pruefe_kurz.py meldet keine Fehler und nur eine wörtliche Übernahme im Bildtext |
| Vorlesedauer | etwa 8 Minuten |
| Klammern mit Jahreszahlen | 0 |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen der Sprechprobe | Herrschernummer: 1 (»Ludwig XVI.«) |
| Aufnahme | keine |

Der Build (`npm run build` in `site/`) läuft durch. Die Kapitellinks 10, 15 und 16 führen zu den gemeinten Kapiteln.

### Gliederungsprobe

| Kapitel | Wörter | Frage, die es beantwortet | Anker (Szene, Mensch, Gegenstand) | Was hängen bleibt | Übergang ins nächste |
|---|---|---|---|---|---|
| Einstieg | 124 | Wann unterschreibt der Sterbende? | Sterbezimmer, Großnichte | Er bestimmt selbst den Zeitpunkt | gut, führt zur Leitfrage |
| Ein Bischof nimmt der Kirche den Besitz | 234 | Wie wurde der Bischof zum Gegner Roms? | Rednerpult 1789 | Er gab die Güter der Kirche frei | Flucht wird nur behauptet (B02) |
| Ein ungeheures Vermögen | 195 | Wie wurde er reich? | Vorzimmer voller Gesandter, Nonnen | Ämter waren für ihn ein Geschäft | fehlt, führt ohne Brücke nach Erfurt |
| Der Rat an den Gegner | 169 | War sein Widerstand gegen Napoleon Verrat oder Friedenspolitik? | Salon in Erfurt, Wutausbruch | Beides: Frieden und Kasse | Zeitangabe 1814, klar |
| Wer sind hier die Verbündeten? | 189 | Was erreichte er für das besiegte Frankreich? | die Frage nach den Verbündeten | Frankreich kam zurück an den Tisch | Sprung 1815 bis 1830 unangesagt (B01) |
| Wem er gedient hat | 145 | Wem hat er gedient? | Sterbezimmer | Sich selbst, und Frankreich in der Niederlage | Weiterlesen |

Auffällig: Der Rahmen mit dem Sterbezimmer trägt und wird am Ende eingelöst. Das vierte Kapitel packt Wien, Julirevolution und Belgien zusammen; London hat mit der Überschrift nichts zu tun. An drei Stellen fehlt ein Zwischenschritt (Flucht, Sachsen, 1830).

### Behauptungen

| Nr. | Kapitel | Behauptung im Artikel | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | Einstieg, Schluss | Am Abend fragt die Großnichte; er unterschreibt am 17. Mai um sechs Uhr, »keine Stunde früher als angekündigt«, und stirbt am Nachmittag | https://fr.wikisource.org/wiki/La_mort_de_Talleyrand (angekündigt: zwischen fünf und sechs; Tod 15.35 Uhr) | ungenau (nur die Wendung zur Ankündigung) | B09 |
| A02 | 1 | Sturz von der Kommode, Weg in die Kirche nach eigener Darstellung | https://www.gutenberg.org/cache/epub/25756/pg25756.txt | bestätigt | – |
| A03 | 1 | Schon früh Einkünfte aus einer Abtei | https://www.gutenberg.org/files/46660/46660-0.txt (1775, 18.000 Livres) | bestätigt | – |
| A04 | 1 | Weiht neue Bischöfe, als einer von wenigen Eidleistenden | https://www.universalis.fr/encyclopedie/clerge-constitutionnel/ (Weihe am 24. Februar 1791); Zahl sieben nur in Suchauszügen gesehen, deckt sich mit der langen Fassung | bestätigt | – |
| A05 | 1 | Der Papst verbietet ihm jede bischöfliche Handlung | https://www.vatican.va/content/pius-vi/it/documents/breve-charitas-quae-13-aprile-1791.html | bestätigt | – |
| A06 | 1 | »Wenig später« Flüchtling in England, dann Amerika | https://en.wikipedia.org/wiki/Charles_Maurice_de_Talleyrand-P%C3%A9rigord (Flucht September 1792, Ankunft in Amerika 1794); lange Fassung, Kapitel »Verbannt« | ungenau | B02 |
| A07 | 2 | »Ein Freund hat überliefert«: ungeheures Vermögen | https://www.amis-talleyrand.org/pdf/b4/chap1/20170808111635.pdf (Benjamin Constant) | ungenau | B07 |
| A08 | 2 | Mittelsmänner verlangen »Geld für die Regierung und den Staat« | https://history.state.gov/milestones/1784-1800/xyz (Anleihe und Bestechungsgeld) | ungenau | B04 |
| A09 | 2 | Nonnen: »wir haben keine Heimath, wir haben kein Obdach mehr.« | Stauffert-PDF auf wasserburg.de (Schreiben von 1807) | bestätigt | B05 (Zusammenhang) |
| A10 | 3 | Rat an Alexander, die Sätze gegen Österreich zu streichen | https://www.gutenberg.org/cache/epub/25756/pg25756.txt | bestätigt | B11 (Hören) |
| A11 | 3 | Angebot an den österreichischen Botschafter, einige Hunderttausend Francs | https://www.amis-talleyrand.org/pdf/b4/chap1/20180807070703.pdf | bestätigt | – |
| A12 | 4 | Geheimes Bündnis mit Österreich und Großbritannien | https://en.wikipedia.org/wiki/Secret_Treaty_of_Vienna (3. Januar 1815) | bestätigt | – |
| A13 | 4 | Rund 855.000 Menschen werden preußisch | https://shb.publia.org/shb/article/download/31/93/94 (855.305) | bestätigt | – |
| A14 | 4 | 1830 hilft er »dem nächsten König auf den Thron« | https://en.wikipedia.org/wiki/Charles_Maurice_de_Talleyrand-P%C3%A9rigord (Louis-Philippe nach der Julirevolution) | falsch: Auf Ludwig XVIII. folgte Karl X. | B01 |

### Stärken

- Der Rahmen: Einstieg mit der wörtlichen Frage »Wann denn«, am Ende »Und das Zimmer in Paris?«.
- Die Einschränkungen sind mitgenommen: »Nach seiner Erzählung«, »andere halten«, »Ob er das so gesagt hat, weiß niemand«, »So erzählt er es selbst«, »soll sich«, »bleibt offen«.
- »Der Rat an den Gegner« stellt Staatskunst und Käuflichkeit nebeneinander und lässt den Leser urteilen.
- »Wer das denn sei, fragt er, der Krieg sei doch vorbei?« macht Wien in zwei Sätzen anschaulich.
- Der Schluss beantwortet die Frage »Wem er gedient hat« klar und ohne Freispruch oder Verdammung.
- Kurze Sätze, gut vorzulesen.

### Befunde

**B01** · Fehler · mittel · Inhalt
- **Stelle:** Wer sind hier die Verbündeten?: »1830, Talleyrand ist sechsundsiebzig, hilft er dem nächsten König auf den Thron«
- **Problem:** Der nächste König nach dem von 1814 war Karl X., nicht Louis-Philippe. Karl X., die Julirevolution und Talleyrands Rücktritt 1815 fehlen; wer das liest, hält ihn bis 1830 für den Außenminister. Fünfzehn Jahre werden ohne Ansage übersprungen.
- **Beleg:** A14
- **Vorschlag:** Neuer Absatz, etwa: »Noch 1815 verliert er sein Amt. Fünfzehn Jahre später, er ist sechsundsiebzig, stürzt eine Revolution den König. Talleyrand hilft dem Nachfolger Louis-Philippe auf den Thron und geht für ihn als Botschafter nach London.«
- **Status:** offen

**B02** · Fehler · mittel · Inhalt
- **Stelle:** Ein Bischof nimmt der Kirche den Besitz: »Wenig später ist er kein Held der Revolution mehr, sondern ein Flüchtling«
- **Problem:** Das Verbot des Papstes stammt vom April 1791, die Flucht vom September 1792. Dazwischen liegen eine Mission in London und der Sturz der Monarchie. Es klingt, als habe der Bruch mit Rom ihn zum Flüchtling gemacht.
- **Beleg:** A06; lange Fassung, Kapitel »Verbannt«
- **Vorschlag:** »Im August 1792 stürzt die Monarchie, das Morden beginnt. Talleyrand verschafft sich einen Pass und geht nach England, später nach Amerika. In Frankreich steht er nun auf der Liste der Emigranten.«
- **Status:** offen

**B03** · Fehler · mittel · Inhalt
- **Stelle:** Wem er gedient hat, Weiterlesen: »Wer trat in jener Nacht als ›das Laster, auf den Arm des Verbrechens gestützt‹, beim König ein?«
- **Problem:** »Jene Nacht« hat keinen Bezug. Zuletzt genannt ist Enghien, also liest man die Nacht seiner Erschießung 1804. Gemeint ist ein Abend im Sommer 1815, von dem die Kurzfassung nichts erzählt. Außerdem ist »das Laster« Talleyrand selbst, die Frage »Wer trat ein« geht deshalb schief.
- **Beleg:** lange Fassung, Kapitel »Das Laster und das Verbrechen«
- **Vorschlag:** »Und wen meinte Chateaubriand, als er 1815 ›das Laster, auf den Arm des Verbrechens gestützt‹, beim König eintreten sah?«
- **Status:** offen

**B04** · Fehler · mittel · Inhalt
- **Stelle:** Ein ungeheures Vermögen: »verlangen Mittelsmänner vorab Geld für die Regierung und den Staat«
- **Problem:** »Regierung« und »Staat« sind für den Leser dasselbe. Verloren geht, dass ein Teil als Bestechung an die Männer in der Regierung gehen sollte, allen voran an den Minister. Damit belegt das Beispiel den Satz »Dass er danach handelt, ist gut belegt« nicht mehr.
- **Beleg:** A08; lange Fassung, Kapitel »Ein großes Vermögen«
- **Vorschlag:** »verlangen seine Mittelsmänner vorab eine Anleihe für Frankreich und dazu Geld für die Herren in der Regierung.« Ob »seine« stehen soll, an der langen Fassung ausrichten; Talleyrand bestritt den Auftrag.
- **Status:** offen

**B05** · Mangel · mittel · Deutung
- **Stelle:** Ein ungeheures Vermögen, letzter Absatz; Schluss: »Bezahlt haben oft andere: Nonnen ohne Obdach«
- **Problem:** Die lange Fassung sagt ausdrücklich, dass Talleyrand das Kloster nie gesehen und nicht über sein Schicksal entschieden hat. Ohne diesen Satz wirkt es, als habe er die Nonnen vertrieben. Die Kurzfassung ist damit sicherer als die lange.
- **Beleg:** lange Fassung, Kapitel »Der Preis der Länder«
- **Vorschlag:** Nach dem Zitat: »Über ihr Kloster hat Talleyrand nicht entschieden. Aber an dem großen Länderhandel, zu dem es gehörte, hat er verdient.« Den zweiten Satz an der langen Fassung prüfen und nur so stark fassen wie dort.
- **Status:** offen

**B06** · Schwäche · mittel · Aufbau
- **Stelle:** Wer sind hier die Verbündeten?: »Den Preis zahlt Sachsen.«
- **Problem:** Von Sachsen war vorher keine Rede. Man erfährt nicht, dass Preußen das ganze Land wollte, dass Talleyrand den König verteidigte und dass die Teilung der Kompromiss war. Wofür Sachsen den Preis zahlt, bleibt offen, auch der Satz im Schluss hängt daran.
- **Vorschlag:** Vor dem Bündnis ein Satz: »Preußen will das ganze Königreich Sachsen schlucken, Talleyrand verteidigt dessen König.« Dann: »Am Ende wird geteilt.«
- **Status:** offen

**B07** · Fehler · leicht · Inhalt
- **Stelle:** Ein ungeheures Vermögen: »Ein Freund hat überliefert«
- **Problem:** Es war Benjamin Constant, in der langen Fassung »der junge Freund der Frau de Staël«, nicht als Talleyrands Freund vorgestellt.
- **Beleg:** A07
- **Vorschlag:** »Der Schriftsteller Benjamin Constant hat überliefert«
- **Status:** offen

**B08** · Schwäche · leicht · Inhalt
- **Stelle:** Der Rat an den Gegner: »ihn erbost das Gerede über seine Nachfolge«
- **Problem:** Dass Talleyrand mit Fouché über die Nachfolge des Kaisers gesprochen und den Krieg in Spanien getadelt hatte, wurde nicht erzählt. »Seine« kann man beim Hören auf Talleyrand beziehen.
- **Beleg:** lange Fassung, Kapitel »Erfurt« und »Warten«
- **Vorschlag:** »ihn erbost, dass Talleyrand den Krieg in Spanien tadelt und schon überlegt, wer auf den Kaiser folgen könnte.«
- **Status:** offen

**B09** · Schwäche · leicht · Sprache
- **Stelle:** Wem er gedient hat: »um sechs Uhr unterschreibt er, keine Stunde früher als angekündigt«
- **Problem:** Angekündigt war »zwischen fünf und sechs«. Eine Stunde früher wäre also angekündigt gewesen; die Wendung ergibt keinen Sinn.
- **Beleg:** A01
- **Vorschlag:** »Am 17. Mai unterschreibt er, erst gegen sechs Uhr, zum spätesten Zeitpunkt, den er genannt hatte.«
- **Status:** offen

**B10** · Feinschliff · leicht · Sprache
- **Stelle:** Ein ungeheures Vermögen: »nun müsse man in dieser Stelle ein ungeheures Vermögen machen«
- **Problem:** »In dieser Stelle« ist heute ungebräuchlich und stolpert beim Hören.
- **Vorschlag:** »nun habe man das Amt, nun müsse man darin ein ungeheures Vermögen machen«
- **Status:** offen

**B11** · Feinschliff · leicht · Hören
- **Stelle:** Der Rat an den Gegner: »die Sätze gegen Österreich aus dem Vertragsentwurf zu streichen«
- **Problem:** Weder ein Vertrag noch Sätze darin wurden vorher erwähnt.
- **Vorschlag:** »Napoleon hat einen Vertrag vorbereiten lassen, der Russland gegen Österreich binden soll.« vor den Rat stellen, Wortlaut an der langen Fassung ausrichten (dort stammt der erste Entwurf von Talleyrand selbst).
- **Status:** offen

**B12** · Schwäche · leicht · Deutung
- **Stelle:** Wer sind hier die Verbündeten?: »Erobern allein gibt kein Recht auf ein Land.«
- **Problem:** Die Bedingung der langen Fassung, »solange der Herrscher nicht darauf verzichtet hat«, fehlt. Sie erklärt zugleich, warum Sachsens König wichtig ist.
- **Vorschlag:** Den Halbsatz ergänzen, am besten zusammen mit B06.
- **Status:** offen

### Urteil

Die Kurzfassung ist eigenständig erzählt, hat einen starken Rahmen und behält die meisten Einschränkungen der langen Fassung. Sie hängt an den Stellen, an denen beim Kürzen ein Zwischenschritt weggefallen ist: Flucht 1792, Sachsen, die Jahre von 1815 bis 1830. Dort wird sie ungenau oder falsch. Die Abweichungen betreffen nur die Kurzfassung.

Die wichtigsten Maßnahmen, höchstens fünf:

1. Den Sprung 1815 bis 1830 richtig erzählen (B01).
2. Die Flucht an den Sturz der Monarchie binden (B02).
3. Die Frage im Weiterlesen neu stellen (B03).
4. Die XYZ-Forderung als Bestechung kenntlich machen (B04).
5. Bei Nonnen und Sachsen den Zusammenhang nachtragen (B05, B06).

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Am 2026-12-29: B01 bis B12 an der Kurzfassung umgesetzt. Keine zweite Prüfung.
