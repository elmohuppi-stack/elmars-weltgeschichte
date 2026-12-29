# Technik: von Markdown zur Website

Kurze Beschreibung für Menschen und KI-Assistenten (ChatGPT, Claude), die hier Artikel schreiben. Inhalt und Stil regelt [EDITORIAL_PLAN.md](EDITORIAL_PLAN.md).

## Überblick

```text
content/**/*.md  →  Commit und Push auf main  →  GitHub Actions  →  Server baut HTML  →  online
```

- Live: https://weltgeschichte.elmarhepp.de
- **Jeder Push auf `main` geht sofort live.** Nur Pull Requests werden vorher automatisch gebaut (`.github/workflows/pruefen.yml`).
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
themen: ["Herrschaft & Staat", "Freiheit & Recht"]
art: "Land & Kultur"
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
- Ab zwei Artikeln (Kurzfassungen nicht mitgezählt) entsteht automatisch die Themenseite `/thema/<topic>/`. Eine optionale `index.md` im Themenordner liefert ihr Titel, Zusammenfassung und Einleitung.
- Alle Artikel eines Themas müssen in derselben Epoche liegen.
- Der Abschnitt innerhalb der Epoche (etwa „Das lange 19. Jahrhundert“) ergibt sich aus `von`.

### Kurze und lange Fassung

Zwei Artikel mit gleichem `topic`, `edition: "kurz"` und `edition: "lang"` (und gleicher oder keiner `perspective`) gelten als ein Paar:

- „Alle Artikel“, Zeitachse und Fragen zeigen **einen** Eintrag. Der Schalter „Beide, Kurz, Lang“ wählt die Fassung; die Wahl bleibt im Browser gespeichert. Er erscheint erst, wenn eine Kurzfassung veröffentlicht ist.
- „Kurz“ zeigt bei „Alle Artikel“ und auf der Zeitachse nur Themen mit Kurzfassung. Fragen und Stationen bleiben alle, ihr Hauptlink führt dann zur Kurzfassung.
- Verzeichnis, Epochen und Schlagworte nennen die lange Fassung. Eine Kurzfassung allein erzeugt keine Themenseite.
- Die Artikelseite wechselt unter dem Titel zwischen beiden Längen.

`fragen` und `stationen` gehören nur in die lange Fassung.

### Rubrik „Religionen“

`site/src/lib/religionen.ts` legt die Reihen fest: Titel, Gruppen und Teile. Die Artikel liegen wie alle anderen unter `content/epochen/…` oder `content/querschnitt/`. Zu einer Reihe gehört ein Artikel, wenn seine `topic`-ID die eines Teils ist (etwa `welt-jesu`), kurze und lange Fassung mit derselben ID. Rubrikseite, Reihenseite, Marke „Teil 1 von 9“, Seitenleiste und Weiterlesen entstehen dann von selbst.

### Rubrik „Kulturen“

Reihen über Kulturräume, zuerst Indien. Sie stehen als `KULTUREN` in derselben Datei `site/src/lib/religionen.ts` und funktionieren wie die Religionsreihen, unter `/kulturen/`. Ein `topic` gehört nur zu einer Reihe.

### Rubrik „Umbrüche“

Anfänge, Revolutionen und Machtkämpfe: `UMBRUECHE` in derselben Datei, unter `/umbrueche/`.

### Rubrik „Denken & Deuten“

Fragen an die Geschichte (Wahrheit, Untergang, gute Herrschaft, Volk): `DENKEN`, unter `/denken/`.

### Rubrik „Mensch & Welt“

Alltag, Erfindungen, Entdeckungen: `MENSCH_WELT`, unter `/mensch-und-welt/`. Die Artikel der Alltagsreihen liegen in `content/querschnitt/alltag/`, ihre `topic`-ID beginnt mit `alltag-`. Plan: `PLAN_ALLTAG.md`.

Die früheren Rubriken „Menschheit“, „Debatten“, „Entdeckungen“ und „Alltag“ und die umgezogenen Reihen leitet `redirects` in `site/astro.config.mjs` weiter.

### Rubrik „Biografien“

Das Leben einzelner Menschen unter `/biografien/`, mit denselben Filtern wie die Reihen-Rubriken. Keine Reihen: Jede Person ist ein Eintrag in `site/src/lib/biografien.ts` (Thema, Name, Sortiername, optional Titelbild mit Nachweis im Artikel). Titel, Zeitraum, Zusammenfassung und Lebensstationen kommen aus dem Artikel.

### Metadaten

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `title` | ja | Titel, in Anführungszeichen |
| `status` | ja | genau `idee`, `entwurf`, `in-pruefung` oder `veroeffentlicht` |
| `slug` | empfohlen | Adresse `/artikel/<slug>/`; ohne Angabe Ordner- und Dateiname (`rom/kurz.md` → `rom-kurz`); nur a–z, 0–9 und `-`, im ganzen Projekt eindeutig, nach Veröffentlichung nicht mehr ändern |
| `summary` | empfohlen | Kurzbeschreibung |
| `topics` | empfohlen | Liste von Schlagworten; erzeugt Schlagwortseiten und verwandte Themen. Vorhandene Schreibweisen wiederverwenden |
| `themen` | beim Veröffentlichen | 2–3 feste Filter von „Alle Artikel“: `Herrschaft & Staat`, `Krieg & Gewalt`, `Freiheit & Recht`, `Wirtschaft & Handel`, `Arbeit & Alltag`, `Technik & Wissen`, `Glaube & Denken`, `Mensch & Wanderung`, `Natur & Ernährung` |
| `art` | beim Veröffentlichen | genau `Epoche & Ereignis`, `Land & Kultur` oder `Längsschnitt` |
| `topic` | nein | gemeinsame ID einer Themenfamilie; verknüpft ihre Fassungen und Perspektiven |
| `edition` | nein | genau `kurz` oder `lang` |
| `perspective` | nein | Blickwinkel; der Artikel erscheint auf der Themenseite unter „Perspektiven“ |
| `von`, `bis` | empfohlen | Jahre als ganze Zahl, v. Chr. negativ (`-753`), kein Jahr 0; bestimmen Reihenfolge, Abschnitt und den Balken auf der Zeitachse. Bei Querschnitten nur, wenn sie eine klare Zeitspanne haben |
| `region` | empfohlen | Liste aus `Welt`, `Europa`, `Vorderer Orient`, `Asien`, `Afrika`, `Amerika`, `Ozeanien` |
| `related` | nein | Liste von `slug`s oder `topic`-IDs, die unter „Verwandte Themen“ zuerst stehen |
| `updated` | empfohlen | Datum `JJJJ-MM-TT` der letzten Änderung |
| `erschienen` | beim Veröffentlichen | Zeitpunkt wie `2026-12-25T10:21:22+01:00`; ordnet „Neueste zuerst“ und „Neu dazu“ (ohne Angabe gilt `updated`) |
| `farbe` | nein | `ocker`, `rot`, `gruen`, `blau`, `grau` oder `violett`; ohne Angabe die Farbe der Epoche, in einer Religionsreihe violett |
| `zeit` | nein | Text statt der Jahreszahlen, etwa `Von den ersten Bauern bis zur Atomuhr` |
| `fragen` | empfohlen | Karten auf der Seite „Fragen“: Liste aus `frage`, `abschnitt`, `antwort` |
| `stationen` | empfohlen | Punkte am Regler der Zeitachse: Liste aus `jahr`, `wann`, `titel`, `abschnitt`, `text` |

### Startseite, Alle Artikel, Zeitachse, Fragen

Die Startseite (`/`) zeigt oben den Zeitband-Block zu „Alle Artikel“, darunter alle Reihen und Biografien als Karten oder mit Seitenleiste, filterbar nach Rubrik, Zeit und Suchwort, mit Sortierung; `?rubrik=`, `?zeit=`, `?sort=`, `?ansicht=` und `?reihe=` halten die Wahl. „Alle Artikel“ (`/artikel/`) zeigt jeden Artikel als Karte, Liste oder Zeitstrahl, filterbar nach `themen`, Epoche (berechnet aus `von`/`bis`, dazu die Querschnitte aus `content/querschnitt/`), `region` und `art`; `?epoche=`, `?region=`, `?thema=` und `?q=` wählen beim Aufruf vor. Zeitachse (`/zeitachse/`) und Fragen (`/fragen/`) entstehen ebenfalls aus den Metadaten. Damit ein Artikel dort gut erscheint:

```yaml
erschienen: 2026-12-25T10:21:22+01:00
von: -10000
bis: 1967
fragen:
  - frage: "Warum hat die Woche sieben Tage?"
    abschnitt: "Warum hat die Woche sieben Tage"
    antwort: "Ein bis zwei Sätze, die nur sagen, was auch im Artikel steht."
stationen:
  - jahr: -46
    wann: "46 v. Chr."
    titel: "Caesar ordnet das Jahr"
    abschnitt: "Julius Caesar greift ein"
    text: "Ein bis zwei Sätze."
```

`abschnitt` ist ein Stück einer `##`- oder `###`-Überschrift desselben Artikels; dorthin führt „Weiterlesen“. Wird sie nicht gefunden, bricht der Build ab. Ein Artikel erscheint auf der Zeitachse als Balken, sobald er `von` hat (auch ein Querschnitt).

Leere optionale Felder sind erlaubt und gelten als nicht gesetzt. Andere Felder werden ignoriert.

Der Build bricht mit einer Meldung ab bei doppeltem `slug`, unbekanntem Status, Ordner, Region, Thema oder Art, fehlenden `themen`/`art` bei veröffentlichten Artikeln und wenn `von` nach `bis` liegt.

### Was auf der Website erscheint

- Nur `status: veroeffentlicht` zeigt den Artikeltext. Alle anderen erscheinen als Ankündigung mit Titel, Zusammenfassung und Leitfrage.
- Intern bleiben die Abschnitte `# Leitfrage` (bei veröffentlichten Artikeln), `# Arbeitsthese`, `# Möglicher Zuschnitt` und `# Prüfpunkte`.
- Der Artikeltext steht unter `# Entwurf`, auch wenn er fertig ist. Zwischenüberschriften beginnen mit `##`.
- Die Überschriften `## Einstieg`, `## Hauptteil` und `## Schluss` werden entfernt, ihr Text bleibt.
- Links auf andere Artikel als `[Text](/artikel/<slug>/)` schreiben, nicht als Pfad zur `.md`-Datei.
- Unter `/qualitaet/` steht für jede gesichtete lange Fassung das Ergebnis der Schnellprüfung, mit Zitaten und Befunden. Wurde der Artikel danach geändert, steht das dabei. Die gründlichen Protokolle `protokolle/<slug>.md` erscheinen nicht. Der Reiter „Vertonung“ (`/qualitaet/vertonung/`) zeigt je Stimme aus `stimmen.json`, welche Fassungen eine Aufnahme haben; maßgeblich ist `audio.json` beim letzten Build, ergänzt um die seither fertigen Aufnahmen aus `/audio/live.json`.
- Bilder liegen in `site/public/bilder/` (JPEG, PNG oder SVG, lange Seite höchstens etwa 1500 Pixel) und stehen in einem eigenen Absatz: `![Beschreibung für Blinde](/bilder/datei.jpg "Bildunterschrift | Nachweis mit Link")`. Fehlen Datei, Beschreibung oder Nachweis, bricht der Build ab.
- Nur Bilder mit geprüfter freier Lizenz (gemeinfrei, CC0, CC BY, CC BY-SA). Karten und Schemata als eigenes SVG mit Quellenangabe; Beispiel: `site/scripts/karte-rom.mjs`. Keine KI-Bilder, die historische Szenen vortäuschen. Den ganzen Ablauf beschreibt der Skill [artikel-bebildern](.claude/skills/artikel-bebildern/SKILL.md).

## Wie aus Markdown HTML wird

Die Website ist eine statische [Astro](https://astro.build)-Seite in `site/`. `npm run build` macht Folgendes:

1. Astro liest alle Dateien aus `content/` und prüft die Metadaten (`site/src/content.config.ts`).
2. `site/src/lib/artikel.ts` bildet die Themen, `site/src/lib/text.ts` entfernt interne Abschnitte und wandelt den Rest in HTML um.
3. Die Vorlagen in `site/src/pages/` erzeugen Startseite, Epochen, Themen, Artikel und Schlagworte. Das Register aller Schlagworte steht auf der Suchseite (`/suche/`) und filtert sich beim Tippen. Die Rubrik „Qualität“ (`/qualitaet/`) entsteht aus den Ergebnissen der Schnellprüfung in `protokolle/schnell/` (`site/src/lib/qualitaet.ts`).
4. Pagefind erstellt den Suchindex.

Das Ergebnis liegt in `site/dist/` und wird nicht committet.

## Vor dem Push prüfen

```bash
cd site && npm ci && npm run build
```

Läuft der Build ohne Fehler durch, klappt er in der Regel auch auf dem Server. Zum Lesen von Entwürfen: `npm run dev`.

## Vorlesen und Vertonung

Artikel mit Aufnahme spielen eine KI-Stimme ab, die übrigen liest die Stimme des Geräts vor. In beiden Fällen wird der gerade gelesene Absatz farblich markiert, und es lässt sich ab jedem Kapitel beginnen; die Steuerung bleibt am unteren Rand sichtbar (`site/src/komponenten/Vorlesen.astro`).

Vertont wird mit zwei schnellen Stimmen: „Anna“ und „Peter Yearsley“ (beide Pocket TTS, kleines deutsches Modell). Ältere Aufnahmen mit der „Erzählerin“ (Qwen3-TTS 1.7B, eigens entworfen, aber langsamer als Echtzeit) und mit „Ryan“ (0.6B) bleiben daneben wählbar. Voreingestellt ist die erste vorhandene Stimme in der Reihenfolge von `site/src/daten/stimmen.json`. Bei jedem Artikel mit Aufnahme lässt sich im Player zwischen den Aufnahmen und der Stimme des Geräts wählen. Aufnahmen werden ohne laufende Kosten auf Elmars Server erzeugt, in einem Container, der nur für die Aufträge läuft (höchstens 4 Kerne und 8 GB RAM). Gestartet wird auf Elmars Rechner, nicht beim Deploy, und nur auf seinen Auftrag:

```bash
cd site && npm run vertonen -- --plan     # was fehlt
cd site && npm run vertonen               # alles Fehlende beauftragen (oder: -- <slug>)
cd site && npm run vertonen -- --holen    # fertige Aufnahmen eintragen, Stand anzeigen
cd site && npm run vertonen -- --veraltete-entfernen   # Aufnahmen geänderter Artikel austragen
cd site && npm run vertonen -- --stimme=peter-yearsley   # andere Stimme (ohne Angabe: anna)
cd site && npm run vertonen -- --neu --stimme=erzaehlerin <slug>   # vorhandene Aufnahme ausbessern
```

1. Beauftragt werden veröffentlichte Artikel ohne aktuelle Aufnahme. Der Server arbeitet erst alle Aufträge für Anna ab, dann die für Peter Yearsley, dann die übrigen Stimmen. Innerhalb einer Stimme ist die Reihenfolge zufällig, aber je Artikel fest: Später beauftragte Artikel reihen sich irgendwo zwischen die wartenden ein. Die meiste Zeit braucht dabei die Prüfung mit Whisper; der Server rechnet auch weiter, wenn der Rechner aus ist. Nach einem Neustart des Servers `npm run vertonen` erneut ausführen.
2. Der Text wird in Stücken gesprochen, mit Whisper mitgeschrieben und verglichen (`site/scripts/tts/arbeiter.py`). Gelingt ein Stück nach mehreren Versuchen nicht, entsteht keine Aufnahme; `--holen` zeigt die Meldung. Die Prüfgrenzen nicht lockern. Bei der Erzählerin wird zusätzlich der Anfang jedes Stücks gemessen: Beim Nachsprechen der Vorlage sackt die Stimme im ersten Wort manchmal ab (klingt wie ein Rülpser) oder der erste Laut fehlt, was Whisper nicht bemerkt. Solche Stücke werden neu gesprochen, mit `--neu` auch die in vorhandenen Aufnahmen; saubere Stücke kommen dabei aus dem Lager. Ein laufender Container arbeitet mit dem alten Skript weiter, bis er neu gestartet wird.
3. Die MP3 liegt in `/var/www/weltgeschichte-audio`, nicht im Git. Modelle und fertige Stücke liegen in `/srv/weltgeschichte-tts`; bei geänderten Artikeln werden nur die betroffenen Stücke neu gesprochen.
4. Jede gelungene Aufnahme ist sofort live, ohne Commit und Deploy: Der Server trägt sie samt Absatzzeiten in `/var/www/weltgeschichte-audio/live.json` ein. Artikelseite und Statusseite laden diese Liste beim Öffnen und übernehmen daraus, was zum heutigen Text passt (`site/src/lib/live.ts`). Die Übersichten erfahren erst beim nächsten Build davon.
5. `--holen` trägt die Aufnahmen zusätzlich in `site/src/daten/audio.json` ein (nie von Hand ändern), damit der Stand auch im Git steht und die Übersichten ihn kennen. Die Absatzzeiten rechnet es wie der Server (`site/scripts/tts/absatzzeiten.mjs` und `.py`, beide zusammen ändern). Passt der Text nicht mehr zur Aufnahme, entfällt die Markierung; `--veraltete-entfernen` trägt solche Aufnahmen aus, und `--holen` trägt sie nicht wieder ein.

Die Seite *Qualität, Vertonung* zeigt live, was gerade gesprochen wird und welchen Platz jeder Artikel in der Warteschlange hat. Nach der Anmeldung mit Passkey lässt sich (wenn die Adresse in `verwalter.txt` steht) ein Artikel dort nach Rückfrage vorziehen; der laufende wird erst zu Ende gesprochen, und zuletzt Vorgezogenes kommt zuerst. Dafür laufen zwei kleine Container neben der Website: `deploy/warteschlange/` liest die Aufträge und legt den Vorrang in `/srv/weltgeschichte-tts/vorrang` ab, wonach sich `arbeiter.py` richtet; oauth2-proxy prüft die Anmeldung bei Pocket ID. Dessen Zugangsdaten stehen nur auf dem Server in `/etc/weltgeschichte-anmeldung/` (Vorlage: `deploy/anmeldung.cfg.example`). Fehlt der Ordner, scheitert das Deploy.

Weitere Stimmen stehen in `audio.json` unter `weitere`. Eine neue Stimme braucht einen Eintrag in `STIMMEN` (`site/scripts/tts/arbeiter.py`), einen Namen in `site/src/daten/stimmen.json` und, falls sie mit Qwen entworfen ist, Vorlage und Text in `site/scripts/tts/stimmen/`.

Nötig sind Node ab 22.18, `rsync` und der SSH-Zugang `elmarhepp`.

### Was gesprochen wird

Titel, Überschriften, Absätze, Listen und Zitate. Tabellen, Bilder, Fußnotenzeichen wie `[1]` und die Quellen bleiben stumm. Wichtiges aus Tabellen gehört deshalb auch in den Text. Abkürzungen und schwierige Namen stehen mit ihrer Aussprache in `site/aussprache.json`; Zahlen ab 100 schreibt `site/src/lib/zahlen.ts` für die Aufnahme aus.

## Fragen an die Artikel (MCP)

Unter `https://weltgeschichte.elmarhepp.de/mcp` läuft ein MCP-Server: Eine KI wie die Claude-App kann damit die veröffentlichten Artikel durchsuchen, lesen und auflisten. Auf dem Server rechnet kein Sprachmodell, die Antwort formuliert die KI des Benutzers. Der Zugang ist offen und nur lesend; Kosten entstehen keine.

**Einrichten (auch für Freunde):** in claude.ai bei den Connectors „eigenen Connector hinzufügen“, Adresse wie oben, ohne Anmeldung. Danach im Chat etwa: „Suche in Elmars Weltgeschichte: In welchen Artikeln geht es um Demokratie und andere Staatsformen?“

- Der Website-Build schreibt `suchdaten.json` (`site/src/pages/suchdaten.json.ts`): alle veröffentlichten Artikel ohne interne Abschnitte. Kurzfassungen mit langer Fassung werden nur verlinkt.
- Der Container `weltgeschichte-mcp` (`deploy/mcp/dienst.py`, höchstens 1 Kern und 512 MB) hält daraus einen Suchindex im Speicher und liest ihn nach einem Deploy beim nächsten Aufruf neu ein.
- Gesucht wird nach Wörtern, nicht nach Bedeutung. Lange Begriffe treffen auch zusammengesetzte Wörter; Synonyme muss die KI selbst mitgeben.
- `deploy/nginx/default.conf` bremst bei mehr als 10 Anfragen je Sekunde und Adresse.
- Die Versionen in `deploy/mcp/requirements.txt` sind fest; zum Anheben `mcp` in einer leeren virtuellen Umgebung installieren und `pip freeze` übernehmen.

## KI-Suche auf der Website

Die Suchseite hat zwei Reiter: die offene Wortsuche (Pagefind) und die **KI-Suche** (`/suche/?ki`) nur für Angemeldete. Der Container `weltgeschichte-frage` (`deploy/mcp/frage.py`) gibt die Frage an DeepSeek; das Modell schlägt mit denselben Werkzeugen wie der MCP-Server nach und antwortet mit Links. Die Fragen gehen an DeepSeek in China, das steht unter dem Eingabefeld. Der Reiter ist wie ein Chatfenster aufgebaut (`site/src/komponenten/KiSuche.astro`); die Gespräche liegen nur im Browser (`localStorage`, höchstens 100) und lassen sich einzeln oder ganz löschen. Tastenkürzel auf jeder Seite: `/` Suche, ⌘K bzw. Strg+K KI-Suche.

Auf dem Server, nie im Git:

| Datei | Inhalt |
|---|---|
| `/etc/weltgeschichte-frage/api-key` | API-Schlüssel (root, Mode 600) |
| `/etc/weltgeschichte-anmeldung/emails.txt` | wer sich anmelden und damit fragen darf |
| `/etc/weltgeschichte-verwalter/verwalter.txt` | wer außerdem Vertonungen vorziehen darf |

**Freunde zulassen:** Konto mit Passkey in Pocket ID anlegen und die Adresse in `emails.txt` ergänzen (oauth2-proxy liest die Datei selbst neu).

**Grenzen:** je Person 50 und insgesamt 200 Fragen am Tag (`FRAGEN_JE_PERSON`, `FRAGEN_INSGESAMT`); die harte Grenze ist das Guthaben beim Anbieter. Das Log nennt je Frage den Verbrauch, nie die Frage. **Anbieter wechseln:** `KI_ADRESSE` und `KI_MODELL` setzen (jede Schnittstelle im Messages-Format, auch die von Anthropic) und den Schlüssel austauschen.

## Deployment

1. Der Push auf `main` startet `.github/workflows/deploy.yml`.
2. Der Workflow meldet dem Server per SSH den Commit. Der Schlüssel liegt als Secret bei GitHub.
3. Der Server baut das `Dockerfile`: Node erzeugt die HTML-Dateien.
4. Der Dienst `weltgeschichte-inhalt` kopiert sie ins Volume `weltgeschichte-seiten` und schaltet den Verweis `aktuell` in einem Schritt um. nginx läuft dabei weiter, es gibt keinen Aussetzer. Änderungen an `deploy/nginx/` lädt nginx selbst nach; nur wenn sich `weltgeschichte-web` in `docker-compose.yml` ändert, wird der Container ersetzt (einige Sekunden 502).

Scheitert der Build, bleibt die bisherige Fassung online und der Lauf wird unter [Actions](https://github.com/elmohuppi-stack/elmars-weltgeschichte/actions) rot. Zurückrollen: dort *deploy → Run workflow* mit dem vollständigen SHA eines älteren Commits.

## Artikel vom Handy

1. In der Claude-App unter **Code** (oder in ChatGPT unter **Codex**) dieses Repository wählen und den Auftrag schreiben.
2. Die KI arbeitet nach [AGENTS.md](AGENTS.md) auf einem eigenen Branch. Daraus entsteht ein Pull Request.
3. Auf GitHub lesen und warten, bis die Prüfung `pruefen` grün ist.
4. **Merge** veröffentlicht den Artikel.

Danach auf dem Mac zuerst `git pull` ausführen.

## Regeln für KI-Assistenten

- Für Artikel nur Dateien unter `content/` ändern, Bilder unter `site/public/bilder/`.
- `status: veroeffentlicht` nur setzen, wenn Elmar den Text freigegeben hat. In einem Pull Request ist Elmars Merge die Freigabe (siehe [AGENTS.md](AGENTS.md)).
- Keine Quellen erfinden. Unsichere Angaben unter `# Prüfpunkte` vermerken.
- `npm run vertonen` nur auf ausdrücklichen Auftrag ausführen, es belegt den Server für Stunden.
- `Dockerfile`, `docker-compose.yml`, `deploy/` und `.github/` nur auf ausdrücklichen Auftrag ändern.
- Keine Passwörter, Schlüssel oder privaten Daten in das Repository schreiben.

### Menü und alte Adressen

`/zeit-und-raum/` und `/epoche/…/` leiten auf „Alle Artikel“ weiter. Oben stehen Themen (links die Rubriken, rechts die Reihen oder Menschen der gewählten), Alle Artikel und Fragen; Menü und Startseite entstehen aus `RUBRIKEN` und `BIOGRAFIEN`, neue Reihen erscheinen von selbst. Qualität steht in der Fußzeile.
