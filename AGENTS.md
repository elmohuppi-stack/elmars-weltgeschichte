# Elmars Weltgeschichte: Anleitung für KI-Assistenten

Geschichtswebsite aus Markdown-Artikeln, live unter https://weltgeschichte.elmarhepp.de. Aufträge sind oft kurz und kommen vom Handy („Artikel über die Hanse, lang“). Fehlende Angaben sinnvoll ergänzen und die Wahl im Pull Request nennen, statt nachzufragen.

## Vor dem Schreiben lesen

1. `EDITORIAL_PLAN.md`: Ton, Fassungen, Redaktionsmaßstäbe
2. `TECHNIK.md`: Ordner, Metadaten, Regeln für KI-Assistenten
3. `ARTICLE_TEMPLATE.md`: Vorlage
4. Einen veröffentlichten Artikel als Muster, etwa `content/querschnitt/geschichte-japans.md`

In `content/` nachsehen, ob es das Thema schon gibt. Eine vorhandene Datei mit `status: idee` ausarbeiten, statt eine zweite anzulegen.

## Artikel schreiben

Nach `.claude/skills/artikel-schreiben/SKILL.md` vorgehen (in Claude Code der Skill `artikel-schreiben`): Recherche, Dramaturgie, Erzählweise, Überarbeitung und Prüfskript. Das Wichtigste:

- Auf Deutsch, erzählend und anschaulich; Gesichertes, Vermutetes und Umstrittenes auseinanderhalten.
- Quellen recherchieren und nur nennen, was wirklich gefunden und geprüft wurde. Nichts erfinden. Ist die Recherche nicht möglich, das im Pull Request deutlich sagen und offene Belege unter `# Prüfpunkte` vermerken.
- Alle Metadaten ausfüllen, auch `fragen` und `stationen`.

Biografien (das Leben eines Menschen, lange Fassung) zusätzlich nach `.claude/skills/biografie-schreiben/SKILL.md` (Skill `biografie-schreiben`).

## Artikel prüfen und verbessern

Zwei getrennte Schritte, jeder mit eigenem Skill. Jeder Artikel muss sich gut lesen und gut vorlesen lassen.

Gesamtblick über viele Artikel: zuerst die **Schnellprüfung** nach `.claude/skills/artikel-schnellpruefung/SKILL.md` (Skill `artikel-schnellpruefung`). Sie läuft mit dem Haiku-Modell, ohne Internet, und zeigt, welche Artikel die beiden Schritte unten brauchen. Sie prüft keine Tatsachen und ersetzt die Prüfung nicht.

1. **Prüfen** nach `.claude/skills/artikel-pruefen/SKILL.md` (Skill `artikel-pruefen`): ändert nichts am Artikel und schreibt ein Protokoll nach `protokolle/<slug>.md`. Die Prüfung läuft in frischem Kontext, nicht in der Sitzung, die den Text geschrieben oder geändert hat.
2. **Verbessern** nach `.claude/skills/artikel-ueberarbeiten/SKILL.md` (Skill `artikel-ueberarbeiten`): arbeitet das Protokoll ab und trägt ein, was aus jedem Befund wurde. Danach wird erneut geprüft.

Was ein Befund ist, wie schwer er wiegt und wann ein Artikel abgenommen ist, steht in `.claude/skills/artikel-pruefen/references/massstab.md`.

## Kurzfassungen

Nach `.claude/skills/artikel-kurzfassung/SKILL.md` vorgehen (in Claude Code der Skill `artikel-kurzfassung`): eine eigene kurze Erzählung mit etwa einem Zehntel der Länge, die neugierig auf den langen Artikel macht.

## Bilder, Karten und Schemata

Nach `.claude/skills/artikel-bebildern/SKILL.md` vorgehen (in Claude Code der Skill `artikel-bebildern`). Neue Artikel nur bebildern, wenn Elmar es möchte. Biografien bekommen immer Bilder, Kurzfassung und Vertonung (siehe Skill `biografie-schreiben`).

## Prüfen

```bash
cd site && npm ci && npm run build
```

Der Build muss fehlerfrei laufen. Kann er nicht laufen, das im Pull Request sagen.

## Abgeben

**In Cloud-Sitzungen (Handy, Web) nie direkt auf `main` pushen.** Jeder Push auf `main` geht sofort live.

1. Eigener Branch, ein Artikel pro Pull Request, Titel „Neuer Artikel: …“.
2. Im Pull Request darf `status: veroeffentlicht` stehen, mit aktuellem `erschienen` und `updated`: Elmars Merge ist die Freigabe. Will Elmar nur einen Entwurf, `status: entwurf` setzen.
3. In die Beschreibung: Zusammenfassung in zwei, drei Sätzen, unsichere Stellen, Ergebnis des Builds.
4. Den Pull Request nie selbst mergen und kein Auto-Merge einschalten.

Auf Elmars Mac gilt, was Elmar in der Sitzung sagt.

### Parallele Sitzungen auf dem Mac: eigener Worktree

Auf dem Mac laufen oft mehrere Sitzungen gleichzeitig. Jede Sitzung, die Dateien ändert, arbeitet deshalb in einem eigenen Worktree unter `.claude/worktrees/<thema>` (in Claude Code: `EnterWorktree`), nicht im Hauptordner. Das ist Elmars Wunsch und braucht keine Rückfrage.

- Zu Beginn den Stand von `origin/main` holen und in `site/` einmal `npm ci` ausführen.
- Nur eigene Dateien committen. Soll direkt veröffentlicht werden: `git fetch && git rebase origin/main && git push origin HEAD:main`. Ob gepusht wird, entscheidet weiterhin Elmar.
- Änderungen nicht uncommittet liegen lassen, ohne es zu sagen: Sie sind im Hauptordner nicht zu sehen.
