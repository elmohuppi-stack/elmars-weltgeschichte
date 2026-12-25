# Technik: von Markdown zur Website

Kurze Beschreibung für Menschen und KI-Assistenten (ChatGPT, Claude), die hier Artikel schreiben. Inhalt und Stil regelt [EDITORIAL_PLAN.md](EDITORIAL_PLAN.md).

## Überblick

```text
content/**/*.md  →  Commit und Push auf main  →  GitHub Actions  →  Server baut HTML  →  online
```

- Live: https://weltgeschichte.elmarhepp.de
- **Jeder Push auf `main` geht sofort live.** Es gibt keine Zwischenstufe und keine Tests.
- HTML wird nie von Hand geschrieben und nie committet. Geschrieben wird nur Markdown unter `content/`.
- Das Repository ist öffentlich: Auch Entwürfe sind auf GitHub lesbar.

## Einen Artikel anlegen

**1. Datei in einen dieser Ordner legen**, direkt oder in einem Themenordner darunter:

- `content/epochen/vor-und-fruehgeschichte/`
- `content/epochen/antike/`
- `content/epochen/mittelalter/`
- `content/epochen/neuzeit/`
- `content/querschnitt/`

Andere Ordner lassen den Build scheitern. Eine neue Epoche muss zuerst in `site/src/lib/struktur.ts` eingetragen werden.

**2. Aufbau einhalten:**

```markdown
---
title: "Rom: Reich, Recht und Infrastruktur"
slug: "rom-kurz"
status: entwurf
summary: "Ein bis zwei Sätze für Übersichten und Suchmaschinen."
topic: "rom"
edition: "kurz"
topics: ["Rom", "Recht"]
von: -753
bis: 476
region: ["Europa"]
updated: 2026-12-25
---

# Leitfrage

Wie baute Rom eine dauerhafte Ordnung auf?

# Entwurf

Hier beginnt der eigentliche Artikel.

## Eine Zwischenüberschrift

Weiterer Text.

# Quellen und weiterführende Literatur

- Autor: Titel. Ort Jahr.
```

### Themenfamilien

Die Website ordnet alles in vier Ebenen: **Epoche → Abschnitt → Thema → Artikel**. Übersichten zeigen Themen, nicht einzelne Artikel, damit sie auch bei Hunderten Texten lesbar bleiben.

- Artikel mit derselben `topic`-ID bilden ein Thema. Fehlt `topic`, gilt der Name des Themenordners.
- Ab zwei Artikeln entsteht automatisch die Themenseite `/thema/<topic>/`. Eine optionale `index.md` im Themenordner liefert ihr Titel, Zusammenfassung und Einleitung.
- Alle Artikel eines Themas müssen in derselben Epoche liegen.
- Der Abschnitt innerhalb der Epoche (etwa „Das lange 19. Jahrhundert“) ergibt sich aus `von`.

### Metadaten

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `title` | ja | Titel, in Anführungszeichen |
| `status` | ja | genau `idee`, `entwurf`, `in-pruefung` oder `veroeffentlicht` |
| `slug` | empfohlen | Adresse `/artikel/<slug>/`; ohne Angabe Ordner- und Dateiname (`rom/kurz.md` → `rom-kurz`); nur a–z, 0–9 und `-`, im ganzen Projekt eindeutig, nach Veröffentlichung nicht mehr ändern |
| `summary` | empfohlen | Kurzbeschreibung |
| `topics` | empfohlen | Liste von Schlagworten; erzeugt Schlagwortseiten und verwandte Themen. Vorhandene Schreibweisen wiederverwenden |
| `topic` | nein | gemeinsame ID einer Themenfamilie; verknüpft ihre Fassungen und Perspektiven |
| `edition` | nein | genau `kurz` oder `lang` |
| `perspective` | nein | Blickwinkel; der Artikel erscheint auf der Themenseite unter „Perspektiven“ |
| `von`, `bis` | empfohlen | Jahre als ganze Zahl, v. Chr. negativ (`-753`), kein Jahr 0; bestimmen Reihenfolge und Abschnitt. Bei Querschnitten weglassen |
| `region` | empfohlen | Liste aus `Welt`, `Europa`, `Vorderer Orient`, `Asien`, `Afrika`, `Amerika`, `Ozeanien` |
| `related` | nein | Liste von `slug`s oder `topic`-IDs, die unter „Verwandte Themen“ zuerst stehen |
| `updated` | empfohlen | Datum `JJJJ-MM-TT`; steuert „Neu zu lesen“ auf der Startseite |

Leere optionale Felder sind erlaubt und gelten als nicht gesetzt. Andere Felder werden ignoriert.

Der Build bricht mit einer Meldung ab bei doppeltem `slug`, unbekanntem Status, Ordner oder Region und wenn `von` nach `bis` liegt.

### Was auf der Website erscheint

- Nur `status: veroeffentlicht` zeigt den Artikeltext. Alle anderen erscheinen als Ankündigung mit Titel, Zusammenfassung und Leitfrage.
- Intern bleiben die Abschnitte `# Leitfrage` (bei veröffentlichten Artikeln), `# Arbeitsthese`, `# Möglicher Zuschnitt` und `# Prüfpunkte`.
- Der Artikeltext steht unter `# Entwurf`, auch wenn er fertig ist. Zwischenüberschriften beginnen mit `##`.
- Die Überschriften `## Einstieg`, `## Hauptteil` und `## Schluss` werden entfernt, ihr Text bleibt.
- Links auf andere Artikel als `[Text](/artikel/<slug>/)` schreiben, nicht als Pfad zur `.md`-Datei.
- Bilder liegen in `site/public/bilder/` und werden als `![Beschreibung](/bilder/datei.jpg)` eingebunden.

## Wie aus Markdown HTML wird

Die Website ist eine statische [Astro](https://astro.build)-Seite in `site/`. `npm run build` macht Folgendes:

1. Astro liest alle Dateien aus `content/` und prüft die Metadaten (`site/src/content.config.ts`).
2. `site/src/lib/artikel.ts` bildet die Themen, `site/src/lib/text.ts` entfernt interne Abschnitte und wandelt den Rest in HTML um.
3. Die Vorlagen in `site/src/pages/` erzeugen Startseite, Epochen, Themen, Artikel, Verzeichnis und Schlagworte.
4. Pagefind erstellt den Suchindex.

Das Ergebnis liegt in `site/dist/` und wird nicht committet.

## Vor dem Push prüfen

```bash
cd site && npm ci && npm run build
```

Läuft der Build ohne Fehler durch, klappt er in der Regel auch auf dem Server. Zum Lesen von Entwürfen: `npm run dev`.

## Vertonung

Veröffentlichte Artikel liest die KI-Stimme „Charon“ (Gemini-TTS). Ausgeführt wird das auf Elmars Rechner, nicht beim Deploy:

```bash
cd site && npm run vertonen
```

1. Das Skript sucht veröffentlichte Artikel ohne aktuelle Aufnahme. `-- --plan` zeigt sie nur an.
2. Jeder Abschnitt wird gesprochen, automatisch mitgeschrieben und mit dem Text verglichen. Fehlt etwas, wird er wiederholt; gelingt das nicht, entsteht keine Aufnahme.
3. Die MP3 wandert auf den Server nach `/var/www/weltgeschichte-audio`, nicht ins Git.
4. Der Eintrag in `site/src/daten/audio.json` muss committet und gepusht werden, dann erscheint der Player. Die Datei nie von Hand ändern.

### Ablauf für KI-Assistenten

Das geht nur mit Terminalzugriff auf Elmars Mac, nicht in einem reinen Chat im Browser. Nötig sind Netzwerkzugriff, Node ab 22.18, `ffmpeg`, `rsync`, die Google-Anmeldung und der SSH-Zugang `elmarhepp`. Voraussetzungen prüfen:

```bash
gcloud auth application-default print-access-token >/dev/null && echo "Google ok"
ssh -o BatchMode=yes -o ConnectTimeout=10 elmarhepp true && echo "Server ok"
```

Nach Elmars Auftrag, einen Artikel zu vertonen:

1. Der Artikel ist freigegeben und steht auf `status: veroeffentlicht`.
2. `cd site && npm ci`, falls `site/node_modules` fehlt.
3. `npm run vertonen -- --plan` ausführen und Elmar die Liste zeigen.
4. `npm run vertonen -- <slug>` ausführen. Eine Zeile mit `✓` heißt: gesprochen, geprüft und hochgeladen. Bei `✗` die Meldung weitergeben, die Prüfgrenzen im Skript nicht lockern.
5. `npm run build` muss fehlerfrei laufen.
6. Den Artikel und `site/src/daten/audio.json` committen und pushen.
7. Nach dem Deploy prüfen, ob der Player auf der Artikelseite die Aufnahme abspielt.

Fehlt die Google-Anmeldung, führt Elmar `gcloud auth application-default login` selbst aus.

### Regeln der Vertonung

Ändert sich ein Artikel, werden nur die betroffenen Abschnitte neu gesprochen. Bis dahin weist der Player auf den geänderten Text hin. Eine Probe ohne Veröffentlichung: `npm run vertonen -- --lokal <slug>`.

Vorgelesen werden Titel, Überschriften, Absätze, Listen und Zitate. Tabellen, Bilder, Fußnotenzeichen wie `[1]` und die Quellen bleiben stumm. Wichtiges aus Tabellen gehört deshalb auch in den Text. Abkürzungen und schwierige Namen stehen mit ihrer Aussprache in `aussprache.json`.

## Deployment

1. Der Push auf `main` startet `.github/workflows/deploy.yml`.
2. Der Workflow meldet dem Server per SSH den Commit. Der Schlüssel liegt als Secret bei GitHub.
3. Der Server baut das `Dockerfile`: Node erzeugt die HTML-Dateien, nginx liefert sie aus.
4. Der neue Container ersetzt den alten.

Scheitert der Build, bleibt die bisherige Fassung online und der Lauf wird unter [Actions](https://github.com/elmohuppi-stack/elmars-weltgeschichte/actions) rot. Zurückrollen: dort *deploy → Run workflow* mit dem vollständigen SHA eines älteren Commits.

## Regeln für KI-Assistenten

- Für Artikel nur Dateien unter `content/` ändern, Bilder unter `site/public/bilder/`.
- `status: veroeffentlicht` nur setzen, wenn Elmar den Text freigegeben hat.
- Keine Quellen erfinden. Unsichere Angaben unter `# Prüfpunkte` vermerken.
- `npm run vertonen` nur auf ausdrücklichen Auftrag ausführen, es kostet Geld.
- `Dockerfile`, `docker-compose.yml`, `deploy/` und `.github/` nur auf ausdrücklichen Auftrag ändern.
- Keine Passwörter, Schlüssel oder privaten Daten in das Repository schreiben.
