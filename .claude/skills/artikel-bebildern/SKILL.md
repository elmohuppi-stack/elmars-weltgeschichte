---
name: artikel-bebildern
description: Bebildert Artikel von Elmars Weltgeschichte mit freien Museums- und Archivbildern, eigenen Karten und Schemata, samt Lizenzprüfung, Bildunterschrift und Nachweis. Immer verwenden, wenn ein Artikel Bilder, Fotos, Gemälde, Karten, Diagramme, Schemata, Abbildungen oder Illustrationen bekommen soll, auch bei kurzen Aufträgen wie „bebildere Japan“, „Bilder für den Artikel über Geld“, „mach eine Karte zu …“ oder „nimm den nächsten Artikel“, und wenn vorhandene Abbildungen ausgetauscht oder geprüft werden.
---

# Artikel bebildern

Ziel sind wenige Abbildungen, die etwas erklären oder belegen. Muster: `content/epochen/antike/rom-reich-recht-infrastruktur.md`.

Ohne genannten Artikel: veröffentlichte Artikel ohne `](/bilder/` suchen und einen vorschlagen. Mehrere Artikel nacheinander bearbeiten, jeden mit eigenem Commit, damit Elmar einzeln prüfen kann.

## 1. Artikel lesen und Stellen wählen

Den ganzen Artikel lesen, dann 3 bis 5 Stellen wählen (kurze Artikel 1 bis 3), über den Text verteilt. Für jede Stelle fragen: Was versteht man mit Bild besser als ohne?

| Der Text … | passende Form |
|---|---|
| beschreibt Räume, Reiche, Wege, Wanderungen | Karte |
| erklärt Aufbau, Ablauf, Abhängigkeiten | Schema |
| nennt Mengen oder Entwicklungen über Zeit | Diagramm mit belegten Zahlen |
| behandelt Gegenstand, Bauwerk, Schriftstück, Person | Museums- oder Archivbild |

Am stärksten sind Originale aus der behandelten Zeit, die eine Aussage des Textes zeigen: im Rom-Artikel ein Militärdiplom, auf dem das Bürgerrecht verliehen wird. Stimmungsbilder weglassen. Spätere Darstellungen (etwa Historienmalerei) sind erlaubt, wenn die Unterschrift Entstehungszeit und Abstand zum Ereignis nennt.

Keine KI-Bilder: Sie erfinden Details und wirken trotzdem wie Belege.

## 2. Bilder suchen und prüfen

In `site/` (vorher einmal `npm ci`, falls `node_modules` fehlt):

```bash
node scripts/bilder.mjs suchen "military diploma roman"
```

Durchsucht Metropolitan Museum, Cleveland, Chicago und Wikimedia Commons, nur freie Treffer. Englische, konkrete Begriffe finden am meisten. Bei Bedarf auch Rijksmuseum, Smithsonian Open Access, Library of Congress oder Europeana ansehen.

Vor der Übernahme:

- **Lizenz:** Erlaubt sind gemeinfrei, CC0, CC BY, CC BY-SA. Nicht erlaubt sind NC, ND, „nur redaktionell“ und Unklares. Die Angabe auf der Seite des Bildes zählt, nicht die Trefferliste. Bei Commons sind Angaben von Nutzern manchmal falsch, besonders bei Werken und Fotos des 20. Jahrhunderts: Urheber und Todesjahr prüfen (in Deutschland frei ab 70 Jahre nach dem Tod), im Zweifel ein anderes Bild nehmen.
- **Inhalt:** Datierung, Ort und Dargestelltes auf der Museumsseite nachlesen. Nur in die Unterschrift schreiben, was dort steht oder im Bild erkennbar ist.

Übernehmen (verkleinert auf 1500 Pixel, Name beginnt mit dem Thema):

```bash
node scripts/bilder.mjs holen "<Bildadresse>" rom-pont-du-gard
```

Das Art Institute of Chicago lehnt automatische Downloads ab. Dann das Werk bei Commons suchen, ein anderes nehmen oder Elmar bitten, es im Browser zu laden; `holen` nimmt auch einen Dateipfad. Die Sperre nicht umgehen. Ist Commons überlastet, später noch einmal suchen.

Das gespeicherte Bild mit dem Lesewerkzeug ansehen. Suchtreffer sind oft etwas anderes als der Titel vermuten lässt.

## 3. Karten, Schemata und Diagramme zeichnen

Eigene SVG-Dateien in `site/public/bilder/`, deutsch beschriftet.

- **Karte:** `site/scripts/karte-rom.mjs` als `karte-<thema>.mjs` kopieren und Ausschnitt, Gebiet und Orte anpassen; `kartenwerkzeug.mjs` erledigt Küsten, Projektion und Farben. Grenzen nie aus dem Gedächtnis zeichnen, sondern aus freien Geodaten mit nennbarer Quelle nehmen (Antike: Ancient World Mapping Center). Vorher deren Lizenz prüfen. Gibt es keine, eine Karte ohne Grenzen nur mit Orten, oder eine freie historische Karte verwenden.
- **Schema:** `site/public/bilder/rom-republik-verfassung.svg` als Muster nehmen. Jede Aussage braucht eine geprüfte Quelle, die im Nachweis steht.
- **Diagramm:** Zahlen aus geprüfter Quelle, etwa Our World in Data oder Maddison Project (Lizenz der jeweiligen Reihe beachten). Schätzungen als solche kennzeichnen.

Damit sie überall lesbar sind: 720 Einheiten breit, Schrift ab 18 (am Handy halbiert sich alles), `width` und `height` am `<svg>`, eigener Hintergrund und Farben für dunkle Darstellung per `prefers-color-scheme`. Höchstens etwa 200 KB.

## 4. Einbauen

In einen eigenen Absatz, direkt nach dem Absatz, den das Bild erklärt:

```markdown
![Gemälde vom Innenraum des Pantheons: Durch die runde Öffnung der Kuppel fällt ein Lichtkreis auf die Wand.](/bilder/rom-pantheon-panini.jpg "Giovanni Paolo Panini malte den Innenraum 1747. Das Licht fällt durch den offenen Oculus. | Bild: [The Cleveland Museum of Art](https://clevelandart.org/art/1974.39), [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.de).")
```

- **Eckige Klammern:** was zu sehen ist, für Menschen, die das Bild nicht sehen.
- **Vor ` | `:** ein bis drei Sätze, die Bild und Text verbinden. Unsicheres und Abweichungen vom Text offen nennen.
- **Nach ` | `:** Nachweis mit Link zur Seite des Bildes und Lizenz. Bei CC BY und CC BY-SA den Urheber nennen, und dass das Bild verkleinert wurde.
- Im Teil in Anführungszeichen keine geraden `"` verwenden, sondern „ “.

Bilder werden nicht vorgelesen; Wichtiges muss auch im Text stehen. Den Artikeltext sonst nicht ändern, gefundene Fehler nur melden. `updated` auf heute setzen.

## 5. Prüfen und abgeben

1. `cd site && npm run build` muss fehlerfrei laufen. Er bricht ab, wenn Datei, Beschreibung oder Nachweis fehlt.
2. Mit Browser: jede Abbildung am Desktop und am Handy (375 Pixel), hell und dunkel ansehen. Beschriftungen dürfen sich nicht überdecken. Ohne Browser das sagen.
3. Vor dem Commit `git status` ansehen: In diesem Ordner arbeiten oft mehrere Sitzungen, nur eigene Dateien aufnehmen. Committen, pushen und Pull Request regelt `AGENTS.md`.

Im Abschluss für Elmar: Tabelle mit Stelle, Abbildung, Quelle und Lizenz, dazu alles, was unsicher ist oder nur auf eigener Lesung beruht.
