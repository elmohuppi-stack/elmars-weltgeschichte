# Redaktionsplan: Elmars Weltgeschichte

## Ziel

Ein wachsendes, erzählerisches Geschichtsprojekt zu Menschheitsgeschichte, Ideen und historischen Deutungen. Die Artikel dürfen in beliebiger Reihenfolge entstehen. Zusammen sollen sie nach und nach ein großes, gut lesbares Geschichtsbuch ergeben.

Der Ton verbindet weiten historischen Überblick, anschauliche Erzählung und philosophische Fragen mit einer eigenen Stimme. Große Synthesen sollen zugänglich sein, ihre Belege, Unsicherheiten und umstrittenen Deutungen aber sichtbar machen.

## Grundprinzip: Thema, Fassung und Perspektive auseinanderhalten

Jedes größere Thema kann als **Themenfamilie** wachsen. Länge und Perspektive sind zwei getrennte Merkmale:

- **Thema** bezeichnet den gemeinsamen Gegenstand, etwa Menschwerdung oder Russische Revolution.
- **Fassung** bezeichnet den Umfang: eine kurze, eigenständig lesbare Darstellung oder eine ausführliche Vertiefung.
- **Perspektive** bezeichnet den ausdrücklich benannten Blickwinkel, etwa eine bestimmte Gruppe, Region, Zeit oder historiografische Tradition.

Nicht jedes Thema braucht sofort mehrere Perspektivtexte. Wir fügen sie hinzu, wenn sie eine eigenständige Frage beantworten und neue Einsichten bieten.

## Kurze und lange Fassungen

Jedes veröffentlichte Thema soll grundsätzlich eine kurze und eine lange Fassung haben.

### Kurze Fassung

- funktioniert für sich allein und ist ein guter Einstieg
- enthält Leitfrage, Hauptgedanke, wichtigste Entwicklungen und einen Schluss
- verweist auf die lange Fassung und passende Vertiefungsartikel

### Lange Fassung

- entwickelt Ursachen, Zusammenhänge, Streitfragen und Folgen ausführlicher
- gliedert sich in verständliche Kapitel oder Abschnitte
- verweist auf verwandte Artikel, statt alle Hintergründe wiederholen zu müssen

Die lange Fassung ist nicht einfach die kurze Fassung mit zusätzlichen Absätzen. Beide brauchen eine passende eigene Dramaturgie. Sie beruhen jedoch auf einer gemeinsamen Recherchegrundlage, damit Daten, Begriffe und zentrale Aussagen zusammenpassen. Wenn sich ein wichtiger Befund ändert, prüfen wir beide Fassungen.

## Perspektiven erzählen

Perspektivtexte sind eigenständige, miteinander verbundene Artikel. Sie sollen nicht bloß verschiedene Meinungen als gleichwertige Absätze nebeneinanderstellen.

Jede Perspektive wird möglichst genau benannt:

- Wer spricht oder erlebt das Geschehen?
- In welcher Zeit und an welchem Ort?
- Auf welche Quellen und Überlieferungen stützt sich die Darstellung?
- Was wird aus diesem Blickwinkel sichtbar, und was bleibt außerhalb des Blickfelds?

Große Sammelbegriffe wie „russische Sicht“ oder „europäische Perspektive“ werden geprüft und bei Bedarf aufgeschlüsselt. Eine Perspektive kann wichtige Einsichten liefern, aber nicht jede Behauptung ist dadurch gleich gut belegt. Quellenlage, spätere Deutung und zeitgenössische Sicht sind unterscheidbar zu halten.

## Themenübersicht und Navigation

Jedes größere Thema erhält eine Übersichtsseite, die verfügbare Fassungen und Perspektivtexte zusammenführt. Sie kann außerdem eine knappe Zeitleiste, zentrale Begriffe und Links zu verwandten Themen enthalten.

Beispiel:

```text
Russische Revolution
- Überblick: kurz
- Überblick: ausführlich
- Perspektive bestimmter Gruppen in Russland
- Europäische Beobachtungen und Deutungen
- Zeitleiste und Begriffe
- Quellen und weiterführende Literatur
```

Die Übersicht ist die Einstiegstür zum Thema. Sie soll auch dann nützlich sein, wenn zunächst nur ein Artikel vorhanden ist.

## Vorgeschlagenes Dateimodell

Artikel eines Themas liegen nach Möglichkeit zusammen in einem Themenordner. Die Ordner unter `content/epochen/` und `content/querschnitt/` geben die grobe Orientierung; Metadaten und Links können mehrere Themenwege verbinden.

```text
content/
├── epochen/
│   ├── vor-und-fruehgeschichte/
│   │   └── menschwerdung/
│   │       ├── index.md
│   │       ├── kurz.md
│   │       └── lang.md
│   └── neuzeit/
│       └── russische-revolution/
│           ├── index.md
│           ├── ueberblick-kurz.md
│           ├── ueberblick-lang.md
│           ├── russland-kurz.md
│           ├── russland-lang.md
│           ├── europa-kurz.md
│           └── europa-lang.md
└── querschnitt/
    └── kalender-und-zeitmessung/
        ├── index.md
        ├── kurz.md
        └── lang.md
```

Das ist ein Zielmodell, keine Pflicht, von Anfang an alle Dateien anzulegen. Wir beginnen pro Thema mit dem kleinsten sinnvollen Satz an Texten. Bestehende flache Ideen-Dateien werden erst dann verschoben oder in Themenordner umgebaut, wenn wir sie ausarbeiten.

## Metadaten und Verbindungen

Jede Artikelfassung soll mindestens Titel, Themen-ID, Status, Umfang und Perspektive ausweisen. Ein mögliches Beispiel:

```yaml
---
title: "Die Russische Revolution aus europäischer Perspektive"
topic: "russische-revolution"
status: entwurf
edition: "lang"
perspective: "europaeische-beobachter"
related:
  - "russische-revolution-ueberblick-kurz"
  - "russische-revolution-russland-lang"
---
```

Mögliche Statuswerte: `idee`, `entwurf`, `in-pruefung`, `veroeffentlicht`.

## Arbeitsablauf pro Themenfamilie

1. **Thema und Leitfrage bestimmen.** Was wollen wir verstehen oder erklären?
2. **Umfang festlegen.** Wo beginnt und endet die Darstellung? Welche Fragen bleiben eigenen Artikeln vorbehalten?
3. **Recherchegrundlage anlegen.** Quellen, Fachliteratur, wichtige Begriffe und offene Streitfragen erfassen.
4. **Kurze Fassung entwerfen.** Sie zwingt uns, Hauptgedanke und Erzählbogen klar zu formulieren.
5. **Lange Fassung planen und schreiben.** Kapitel vertiefen die wichtigen Erklärungen und verlinken auf andere Texte.
6. **Perspektivtexte ergänzen, falls sinnvoll.** Nur mit klar benanntem Blickwinkel und eigenständiger Leitfrage.
7. **Fassungen aufeinander abstimmen.** Kerndaten, Begriffe, Verweise und Schlussfolgerungen prüfen.
8. **Veröffentlichen und verknüpfen.** Die Themenübersicht zeigt alle vorhandenen Einstiege und Vertiefungen.

## Anwendung auf den ersten Artikel: Menschwerdung

Als erste Themenfamilie soll „Menschwerdung“ das Modell erproben.

- **Kurzfassung:** eine eigenständig verständliche große Erzählung vom gewählten Ausgangspunkt vor etwa drei Millionen Jahren bis zu den ersten schriftlichen Überlieferungen.
- **Lange Fassung:** Vertiefungen zu Fossilien und Werkzeugen, verschiedenen Menschenformen, Wanderungen, Genetik und Vermischung, kulturellen Fähigkeiten sowie dem Übergang zu Sesshaftigkeit und Schrift.
- **Perspektiven:** zuerst wissenschaftliche Evidenz und konkurrierende Deutungen sichtbar machen. Hararis Idee einer kognitiven Revolution wird als einflussreicher Erzählrahmen behandelt und an der Forschung geprüft, nicht als unumstrittener Einzelzeitpunkt gesetzt.

Die Grenze bei Schrift ist eine erzählerische Übergabe an die weitere Geschichte, kein biologisches Ende der Menschwerdung.

## Redaktionsmaßstäbe

- Große Erklärungen und anschauliche Erzählung verbinden.
- Keine geradlinige Fortschrittsleiter unterstellen, wenn die Entwicklung verzweigt und regional verschieden verlief.
- Gesichertes Wissen, plausible Rekonstruktion und offene Kontroverse auseinanderhalten.
- Kausale Aussagen besonders sorgfältig belegen.
- Bei Aussagen über „die Menschheit“ benennen, für welche Regionen, Gruppen und Zeiten sie gelten.
- Quellen im Artikel an den relevanten Stellen sichtbar machen und eine knappe Leseliste ergänzen.
- Historische Akteure in ihren damaligen Bedingungen zeigen, ohne heutige Maßstäbe und Kategorien unbemerkt zurückzuprojizieren.
- Absätze bündeln zusammengehörige Gedanken (meist zwei bis fünf Sätze). Ein Ein-Satz-Absatz ist ein bewusstes Stilmittel, nicht der Normalfall.
- Jeder veröffentlichte Artikel braucht `von`, `bis`, `zeit`, `fragen` und `stationen`, sonst fehlt er auf Zeitachse oder Fragen. `abschnitt` nennt ein Stück einer Überschrift der Ebene `##` oder `###`.
