# Prüfprotokoll: Sechs Briefe ohne Antwort: Die Legion

- **Datei:** `content/querschnitt/soldaten/02-legion-kurz.md`
- **Adresse:** `/artikel/soldat-legion-kurz/`
- **Fassung:** kurz
- **Leitfrage:** Wurde der Krieg zum Beruf?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 2026-12-31 | 865 | 0 | 2 | 3 | 10 | 10 |
| Überarbeitung 1 |  |  |  |  |  |  |  |
| Prüfung 2 |  |  |  |  |  |  |  |

**Abnahme:** nicht abgenommen (B01, B02 offen)

## Prüfung 1

Geprüft am 2026-12-31, Stand fee5ac0 mit ungespeicherten Änderungen. Websuche und Seitenaufrufe: ja. Ganz gelesen: ja; nicht gehört (keine Aufnahme, nur Sprechprobe).

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter | 865 |
| Kapitel (`##`) | 4 |
| mittlere Satzlänge | 11,8 |
| Vorlesedauer | rund 6 Minuten |
| pruefe_kurz.py --kapitel | kein FEHLER; Hinweis „viel wörtlich übernommen“ (betrifft nur Alt-Text und Bildunterschrift) |
| pruefe.py | FEHLER zu `fragen`, `stationen` und weniger als fünf Quellen: Vorgaben der Langfassung, hier nicht gewertet; dazu ein echter FEHLER (B02) |
| Sprechprobe | keine Meldungen |
| Build | nicht ausgeführt (Vorgabe der Sitzung) |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Frage | Was hängen bleibt |
|---|---|---|
| (Einstieg) | Wer spricht? | Sechs Briefe |
| Vom Aufgebot zum Arbeitsplatz | Wie kam man hinein? | Apion, Terentianus |
| Furcht, Ehre und das Zelt | Was hielt? | Stock und Kranz |
| Der Preis der langen Jahre | Was kostete es? | zahnlose Kiefer |
| Ein Beruf mit offenem Posten | Antwort | Dauer als Dienstzeit |

### Behauptungen

Geprüft gegen die Langfassung und die für sie geöffneten Quellen.

| Nr. | Behauptung | Quelle | Ergebnis | Befund |
|---|---|---|---|---|
| A01 | Polion: sechs Briefe, Urlaub | attalus p112A | bestätigt | B05 |
| A02 | Augustus: zwanzig, später meist fünfundzwanzig Jahre | Wikipedia | bestätigt |  |
| A03 | Vindolanda 752, 296, 31 | Tab. Vindol. 154 | bestätigt |  |
| A04 | Sendung mit Socken, Sandalen, Unterhosen | Tab. Vindol. 346 | bestätigt |  |
| A05 | Apion als Beispiel für den Einstieg in die Legion | attalus p112 | ungenau | B01 |
| A06 | Terentianus: erst Flotte, später Legion | Wikipedia | bestätigt |  |
| A07 | Neukarthago und Avaricum | Polybios 10.15, Caesar 7.28 | bestätigt |  |
| A08 | Versuchter Suizid: unehrenhafte Entlassung | Digesten 48.19.38.12 | bestätigt |  |
| A09 | Meuterei, zahnlose Kiefer | Tacitus, Annalen 1 | bestätigt |  |
| A10 | Etwa die Hälfte erlebte die Entlassung | Wikipedia Terentianus | bestätigt |  |

Bilder angesehen und Dateiseiten geprüft: Motive, Alt-Texte, Unterschriften und Lizenzen stimmen. Kapitelanker zur Langfassung stimmen.

### Stärken

Polion als Rahmen trägt vom ersten bis zum letzten Satz; klare Antwort.

### Befunde

**B01** · Fehler · mittel · Inhalt
- **Stelle:** Vom Aufgebot zum Arbeitsplatz: Apion und „Nicht jedem gelang der Einstieg so glatt … landete … zunächst bei der Flotte.“
- **Problem:** Apion ging zur Flotte; der Text lässt ihn als gelungenen Einstieg in die Legion erscheinen. Die Langfassung sagt ausdrücklich das Gegenteil.
- **Vorschlag:** „Ein junger Ägypter namens Apion ging zur Flotte, nicht zur Legion. Stolz meldet er seinem Vater, er habe Reisegeld bekommen, hoffe auf Beförderung und heiße jetzt Antonius Maximus. Der Dienst gab ihm Geld, Aussichten und sogar einen neuen Namen.“ Und: „Anderen war die Flotte zu wenig. Claudius Terentianus, Sohn eines Veteranen in Ägypten, wollte in die Legion und landete ohne passende Empfehlung zunächst nur bei der Flotte.“
- **Status:** offen

**B02** · Fehler · mittel · Form
- **Stelle:** Quellen: Vindolanda-Link auf die Startseite
- **Problem:** pruefe.py meldet Scheinbeleg.
- **Vorschlag:** „- Vindolanda-Täfelchen [154, Stärkebericht](https://romaninscriptionsofbritain.org/inscriptions/TabVindol154), und [346, Kleidersendung](https://romaninscriptionsofbritain.org/inscriptions/TabVindol346), Roman Inscriptions of Britain.“
- **Status:** offen

**B03** · Fehler · leicht · Form
- **Stelle:** Quellen: Polion und Apion mit einem Link
- **Problem:** Die Seite p112A enthält nur Polion.
- **Vorschlag:** „- Briefe des [Aurelius Polion](https://www.attalus.org/docs/select1/p112A.html) und des [Apion](https://www.attalus.org/docs/select1/p112.html), englisch bei attalus.org.“
- **Status:** offen

**B04** · Feinschliff · leicht · Form
- **Stelle:** Quellen: Polybios und Tacitus ohne Link
- **Problem:** Nicht nachschlagbar.
- **Vorschlag:** „- [Polybios, Historien, Buch 6](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6*.html), zu Disziplin und Lager.“ und „- [Tacitus, Annalen, Buch 1](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/1B*.html), zur Meuterei.“
- **Status:** offen

**B05** · Schwäche · leicht · Inhalt
- **Stelle:** Einstieg: „Polion diente in einer römischen Legion.“
- **Problem:** Der Brief stammt aus dem dritten Jahrhundert, außerhalb der angegebenen Zeit bis 200; die Langfassung sagt das.
- **Vorschlag:** „Polion diente in einer römischen Legion, wohl erst im dritten Jahrhundert.“
- **Status:** offen

### Urteil

Nicht abgenommen: B01 gibt ein falsches Bild, B02 ist ein FEHLER des Skripts.

### Entscheidungen für Elmar

Keine.

## Nacharbeit nach Prüfung 2

Die offenen Befunde wurden mit dem Wortlaut der Prüfung eingearbeitet. Nicht erneut geprüft.
