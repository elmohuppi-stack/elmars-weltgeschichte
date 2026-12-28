# Vorlage für das Prüfprotokoll

Kopieren nach `protokolle/<slug>.md` und ausfüllen. Die Überschriften bleiben wörtlich so, damit sich Protokolle vergleichen lassen. Was in spitzen Klammern steht, wird ersetzt; Abschnitte späterer Runden erst anlegen, wenn sie an der Reihe sind.

````markdown
# Prüfprotokoll: <Titel des Artikels>

- **Datei:** `content/<pfad>.md`
- **Adresse:** `/artikel/<slug>/`
- **Fassung:** <lang oder kurz>
- **Leitfrage:** <aus dem Artikel>

## Stand

| Schritt | Datum | Wörter | offen: schwer | mittel | leicht | Behauptungen geprüft | davon nicht bestätigt |
|---|---|---|---|---|---|---|---|
| Prüfung 1 | <JJJJ-MM-TT> | | | | | | |
| Überarbeitung 1 | | | | | | | |
| Prüfung 2 | | | | | | | |

**Abnahme:** <offen · abgenommen am … · an Elmar>

## Prüfung 1

Geprüft am <Datum>, Stand <`git rev-parse --short HEAD`, dazu „mit ungespeicherten Änderungen“, falls zutreffend>. Websuche: <ja oder nein>. Ganz gelesen: <ja; gehört: welche Kapitel>.

### Messwerte

| Wert | Ergebnis |
|---|---|
| Wörter im Lesetext | |
| Kapitel (`##`) | |
| mittlere Satzlänge | |
| Listen | |
| `FEHLER` von pruefe.py | <Anzahl, welche> |
| Hinweise von pruefe.py | <Anzahl, welche> |
| Vorlesedauer | <Minuten> |
| Klammern mit Jahreszahlen | |
| Sätze über 35 Wörter | |
| weitere Meldungen der Sprechprobe | <Muster: Anzahl> |
| Aufnahme | <keine · aktuell · veraltet> |

### Gliederungsprobe

Eine Zeile je Kapitel (`##`), aus dem Text abgelesen, nicht aus der Überschrift geraten. „fehlt“ eintragen, wo sich nichts findet.

| Kapitel | Wörter | Frage, die es beantwortet | Anker (Szene, Mensch, Gegenstand) | Was hängen bleibt | Übergang ins nächste |
|---|---|---|---|---|---|
| | | | | | |

Auffällig: <zwei, drei Sätze: Wo fehlt die Frage, wo der Anker? Was ist doppelt, was falsch gewichtet?>

### Behauptungen

| Nr. | Kapitel | Behauptung im Artikel | Quelle (geöffnete Seite) | Ergebnis | Befund |
|---|---|---|---|---|---|
| A01 | | „<wörtlich oder knapp zusammengefasst>“ | <Adresse> | <bestätigt · ungenau · falsch · umstritten · nicht prüfbar> | <B-Nummer oder –> |

### Stärken

Was gut ist und bei der Überarbeitung bleiben muss, mit Stelle.

- <Stärke>: <Kapitel, Zitat>

### Befunde

Nach Schwere geordnet, schwere zuerst.

**B01** · <Fehler · Mangel · Schwäche · Feinschliff> · <schwer · mittel · leicht> · <Inhalt · Deutung · Aufbau · Sprache · Hören · Form>
- **Stelle:** <Kapitel>: „<Zitat>“
- **Problem:** <was nicht stimmt und was es beim Leser bewirkt>
- **Beleg:** <Quelle oder A-Nummer; entfällt bei Aufbau, Sprache, Hören>
- **Vorschlag:** <was zu tun ist>
- **Status:** offen

### Urteil

<Drei bis fünf Sätze: Was trägt der Artikel, woran hängt es? Keine Note.>

Die wichtigsten Maßnahmen, höchstens fünf:

1. <Maßnahme> (B..)

### Entscheidungen für Elmar

<„keine“ oder die Fragen, die nur Elmar beantworten kann, mit B-Nummer.>

## Überarbeitung 1

Überarbeitet am <Datum>. Geändert: <Kapitel>. Wörter vorher und nachher: <…>.

| Befund | Was getan wurde | Status |
|---|---|---|
| B01 | <ein Satz; bei Tatsachen alt → neu mit Quelle> | <behoben · belassen: Grund · ungeklärt · Entscheidung Elmar> |

Neu hinzugekommene Tatsachen, jede mit Quelle (sie gehören in der nächsten Prüfung auf die Behauptungsliste):

- <Angabe>: <Adresse>

Messwerte danach: <dieselben Werte wie oben, nur die geänderten>

## Prüfung 2

Geprüft am <Datum>, in frischem Kontext. Zuerst ganz gelesen, dann die Befunde nachgesehen.

### Nachprüfung

| Befund | Am Text nachgesehen | Status |
|---|---|---|
| B01 | <Zitat der neuen Stelle oder was noch fehlt> | <bestätigt · nicht behoben> |

### Was die Überarbeitung verändert hat

<Aus `git diff`: Ist etwas verloren gegangen (Details, Links, Bilder, eine Stärke)? Ist eine neue Behauptung ohne Quelle hineingeraten? Passen `fragen` und `stationen` noch?>

### Neue Behauptungen

<Tabelle wie oben, fortlaufend nummeriert, für alles, was die Überarbeitung neu behauptet.>

### Neue Befunde

<Befunde wie oben, fortlaufend nummeriert, oder „keine“.>

### Messwerte

<Tabelle wie oben, mit einer Spalte „Prüfung 1“ zum Vergleich.>

### Urteil

<Abgenommen oder nicht, nach den vier Bedingungen im Maßstab, jede einzeln genannt. Falls nicht: was die nächste Überarbeitung tun muss.>
````
