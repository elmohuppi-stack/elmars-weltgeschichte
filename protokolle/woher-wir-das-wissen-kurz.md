# Prüfprotokoll: Der Fälscher, der zu viel wusste

- Datei: content/querschnitt/woher-wir-das-wissen-kurz.md
- Adresse: /artikel/woher-wir-das-wissen-kurz/
- Fassung: kurz
- Leitfrage: Wie kann man wissen, dass etwas nicht geschehen ist, wenn niemand es mehr sehen kann?

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | 29.12.2026 | 814 | 0 | 2 | 3 | 11 | 0 |
| Überarbeitung 1 | 29.12.2026 | 848 | 0 | 0 | 0 | | |
| Prüfung 2 | 29.12.2026 | 848 | 0 | 0 | 0 | 1 | 0 |

**Abnahme:** inhaltlich abgenommen (Prüfung 2, 29.12.2026); förmlich erst nach fehlerfreiem Build, der in dieser Runde nicht lief

## Prüfung 1

Geprüft am 29.12.2026, Stand 341782f mit ungespeicherten Änderungen. Websuche: ja. Ganz gelesen: ja; Sprechprobe nur nach Messwerten.

### Messwerte

| Messgröße | Wert |
|---|---|
| Wörter im Lesetext | 814 |
| Kapitel (##) | 4 |
| mittlere Satzlänge | 10,2 |
| Listen | 0 |
| FEHLER von pruefe.py | 2 (`fragen`, `stationen` fehlen; bei Kurzfassungen des Bestands ebenso, kein Befund) |
| Hinweise | Länge, Kapitelzahl, kurze Kapitel, Satzlänge (Maßstab der langen Fassung, kein Befund) |
| Vorlesedauer | etwa 6 Minuten |
| Klammern mit Jahreszahlen | 0 |
| Sätze über 35 Wörter | 0 |
| weitere Meldungen Sprechprobe | keine |
| Aufnahme | keine |

### Gliederungsprobe

| Kapitel | Wörter | Frage | Anker | Was hängen bleibt | Übergang |
|---|---|---|---|---|---|
| Einstieg | 125 | Wie widerlegt man ohne Zeugen? | kranker Kaiser | Urkunde gegen Valla | gut |
| Ein Wort aus Persien | 214 | Woran erkennt man die Fälschung? | Satrapen | Ein Text kennt nichts Späteres | gut |
| Was übrig bleibt | 171 | Was, wenn wenig da ist? | Familienbild | keine faire Stichprobe | gut |
| Jeder steht irgendwo | 160 | Warum erzählen Ehrliche verschieden? | drei Zuschauer | Auswahl ist nötig | am Ende Bruch (B02) |
| Schluss | 129 | Antwort | Rückkehr zum Kaiser | Das Nein ist am sichersten | gut |

Auffällig: Der Bogen vom kranken Kaiser und zurück trägt.

### Behauptungen

| Nr | Kapitel | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| 1 | Einstieg | Inhalt der Schenkung: Aussatz, Taufe, Westen | en.wikipedia.org/wiki/Donation_of_Constantine | bestätigt | |
| 2 | Persien | Fürstenfrage, Satrapen, Konstantinopel, Gedächtnis | gutenberg.org/cache/epub/70092 (Coleman) | bestätigt | |
| 3 | Persien | Entstehung im 8. oder 9. Jahrhundert | en.wikipedia.org/wiki/Donation_of_Constantine | bestätigt | |
| 4 | Übrig | Annalen 1 bis 6 in einer einzigen Handschrift | tertullian.org/rpearse/tacitus/ | bestätigt | |
| 5 | Übrig | Kölner Stadtarchiv 2009 eingestürzt | stadt-koeln.de, Archivseite | bestätigt | |
| 6 | Übrig | Funde in den Müllhügeln | oxyrhynchus.site.ox.ac.uk/introduction | bestätigt | |
| 7 | Übrig | Familienbild in Berlin, Caracalla und sein Bruder | smb.museum-digital.de/object/9185 | bestätigt | |
| 8 | Übrig | Häuserreste der Wikinger in Neufundland | en.wikipedia.org/wiki/L%27Anse_aux_Meadows | bestätigt | |
| 9 | Irgendwo | Chladenius 1742, drei Zuschauer, Sehepunkt | einladung-zur-literaturwissenschaft.de, Auszug | bestätigt | |
| 10 | Irgendwo | Buch über den 12. Mai 1937, mehr als 200 Beobachter | en.wikipedia.org/wiki/Mass-Observation | bestätigt | |
| 11 | Irgendwo | Ranke 1824, „wie es eigentlich gewesen“ | germanhistorydocs.org, ghdi:document-358 | bestätigt | |

Die in der langen Fassung beanstandeten Angaben (Diadem, Neapel, Sekretär, Zusätze zu Chladenius) kommen hier nicht vor.

### Stärken

- Der Einstieg mit dem kranken Kaiser und die Rückkehr zu ihm am Ende.
- Ein einziges Beweisstück (Satrapen) wird verständlich durchgeführt.
- „Ein Auftrag erklärt, warum jemand sucht. Ob er recht hat, entscheidet der Text.“
- Eigenständig erzählt, gut hörbar.

### Befunde

**B01** · Fehler · mittel · Form
- **Stelle:** Weiterlesen: „im Kapitel über Titan in der Tinte“ (Link `#kapitel-5`).
- **Problem:** Der Link führt an den Anfang von „Vom Verdacht zur Regel“, also zu Papebroch und Mabillon. Die Karte folgt erst als Unterabschnitt „Die Karte und das Mikroskop“; ein Kapitel „Titan in der Tinte“ gibt es nicht. Der angekündigte Inhalt ist nicht sofort zu finden.
- **Beleg:** site/src/lib/text.ts: `kapitel-N` zählt nur Überschriften der Ebene 2, Unterabschnitte erhalten `abschnitt-N`; die Karte ist nach jetzigem Aufbau `abschnitt-6`.
- **Vorschlag:** Auf `#abschnitt-6` verlinken (nach einer Umstellung neu prüfen) und als „Abschnitt über die Karte und das Mikroskop“ benennen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B02** · Schwäche · mittel · Aufbau
- **Stelle:** Jeder steht irgendwo: „Leopold Ranke verzichtete 1824 ausdrücklich darauf ... Auch er sah von seinem Platz aus.“
- **Problem:** Nach dem Buch von 1937 springt der Text ohne Brücke ins Jahr 1824. Wer Ranke ist, wird nicht gesagt; der Absatz wirkt angehängt.
- **Beleg:** am Text.
- **Vorschlag:** Mit einem Satz einführen (Historiker, der nur zeigen wollte, was war) und an die Frage der Auswahl anbinden, oder streichen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B03** · Schwäche · leicht · Deutung
- **Stelle:** Was übrig bleibt: „Stimmen beide überein, ohne voneinander zu wissen, wird es fest.“
- **Problem:** Klingt sicherer als die lange Fassung, die sagt, dass die Übereinstimmung nicht jede Einzelheit beweist.
- **Beleg:** lange Fassung, Spur und Bericht.
- **Vorschlag:** „wird der Kern fest“.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B04** · Mangel · leicht · Sprache
- **Stelle:** Jeder steht irgendwo: „Ein Buch über den 12. Mai 1937 ... sammelte Aufzeichnungen“.
- **Problem:** Wer beobachtet und gesammelt hat, bleibt offen; das Buch steht beziehungslos da.
- **Beleg:** am Text.
- **Vorschlag:** Einen Halbsatz zum Vorhaben Mass-Observation ergänzen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

**B05** · Mangel · leicht · Form
- **Stelle:** Quellen und weiterführende Literatur.
- **Problem:** Für Familienbild, Köln, Neufundland, Chladenius 1752 und den 12. Mai fehlen Einträge.
- **Beleg:** am Text; die lange Fassung hat die meisten davon.
- **Vorschlag:** Die Einträge übernehmen.
- **Status:** offen → Ü1 behoben → P2 bestätigt

### Urteil

Die Kurzfassung ist eine eigene, gut erzählte Geschichte, deren geprüfte Tatsachen alle gehalten haben. Die Fehler der langen Fassung hat sie nicht. Zu richten sind der Verweis auf die Karte und der angehängt wirkende Ranke-Absatz.

Die wichtigsten Maßnahmen, höchstens fünf:

1. Verweis auf die Karte berichtigen (B01).
2. Ranke-Absatz anbinden (B02).

### Entscheidungen für Elmar

keine

## Überarbeitung 1

Überarbeitet am 29.12.2026. Geändert: Was übrig bleibt, Jeder steht irgendwo, Weiterlesen, Quellen. Wörter 814 → 848. Kein Build und kein `git diff` (Dateien noch nicht eingecheckt; Build für diese Runde ausgenommen).

| Befund | Was getan wurde | Status |
|---|---|---|
| B01 | Verweis heißt jetzt Kapitel „Vom Verdacht zur Regel“ (`#kapitel-5`), Abschnitt über die Karte und das Mikroskop. Nicht `#abschnitt-6`, weil pruefe_kurz.py das als FEHLER meldet. | behoben |
| B02 | Eigener Absatz mit Brücke zur Auswahl; Ranke als Historiker eingeführt. | behoben |
| B03 | „wird der Kern fest“. | behoben |
| B04 | Mass-Observation als Vorhaben mit Freiwilligen genannt. | behoben |
| B05 | Fünf Einträge aus der langen Fassung übernommen. | behoben |

Neu hinzugekommene Tatsachen, jede mit Quelle (sie gehören in der nächsten Prüfung auf die Behauptungsliste):

- Mass-Observation, Freiwillige am 12. Mai 1937: https://en.wikipedia.org/wiki/Mass-Observation

Messwerte danach: 848 Wörter, Satzlänge 10,7, Sprechprobe ohne Meldungen; `von` wie in der langen Fassung auf -430.

## Prüfung 2

Geprüft am 29.12.2026. Websuche: ja. Ganz gelesen: ja. B01 bis B05 am Text nachgesehen: alle bestätigt. B01: `#kapitel-5` führt laut pruefe_kurz.py zu „Vom Verdacht zur Regel“, der Text nennt Kapitel und Abschnitt richtig.

### Messwerte

| Messgröße | Prüfung 1 | Prüfung 2 |
|---|---|---|
| Wörter im Lesetext | 814 | 848 |
| mittlere Satzlänge (pruefe_kurz.py) | 10,2 | 10,7 |
| FEHLER von pruefe_kurz.py | | 0 |
| FEHLER von pruefe.py | 2 (`fragen`, `stationen`) | 2, unverändert, gilt für die lange Fassung |
| Meldungen Sprechprobe | keine | keine |

### Neu geprüfte Behauptungen

| Nr | Behauptung | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|
| 12 | Freiwillige von Mass-Observation hielten den 12. Mai 1937 fest | en.wikipedia.org/wiki/Mass-Observation | bestätigt | |

Keine neuen Befunde. Kein Widerspruch zur langen Fassung. Kein Diff möglich (Datei nicht eingecheckt); die Stärken sind erhalten.

### Abnahme

1. Kein schwerer Befund offen: erfüllt.
2. Alle mittleren Befunde bestätigt: erfüllt.
3. Kein FEHLER in pruefe_kurz.py und Sprechprobe: erfüllt. Build: nicht gelaufen (für diese Runde ausgenommen).
4. Nichts verloren, keine ungeprüfte Behauptung hinzugekommen: erfüllt, ohne Diff.

Urteil: inhaltlich abgenommen; förmlich fehlt nur der Build.

**Nachtrag 2026-12-29:** Build mit allen Fassungen fehlerfrei, interne Verweise geprüft. Damit abgenommen.
