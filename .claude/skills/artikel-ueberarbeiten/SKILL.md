---
name: artikel-ueberarbeiten
description: Prüft und verbessert vorhandene Artikel von Elmars Weltgeschichte: Fakten und Quellen, Aufbau, Sprache, Stil und ob der Text sich gut lesen UND vorlesen lässt. Immer verwenden, wenn ein bestehender Artikel geprüft, überarbeitet, korrigiert, lektoriert, gekürzt, verständlicher oder spannender werden soll oder beim Anhören stört, auch bei kurzen Aufträgen wie „prüf den Japan-Artikel“, „verbessere Geld“, „das klingt beim Vorlesen komisch“, „nimm den nächsten Artikel“ oder „was ist an den Artikeln noch schlecht“. Für ganz neue Artikel ist artikel-schreiben da.
---

# Artikel prüfen und verbessern

Elmar liest die Artikel und lässt sie sich vorlesen. Beides muss gut funktionieren. Ein Text ist erst fertig, wenn er stimmt, wenn man ihn gern liest und wenn man ihm beim Hören ohne Blick auf den Bildschirm folgen kann.

Vorher lesen:

- [references/befunde.md](references/befunde.md): was an den vorhandenen Artikeln gut ist und was nicht, mit Beispielen
- [references/lesen-und-hoeren.md](references/lesen-und-hoeren.md): Regeln für Text, der gelesen und gehört wird
- `.claude/skills/artikel-schreiben/SKILL.md`: der Maßstab für Erzählweise, Streitfragen und Quellen

## Auftrag einordnen

- **„prüfe“**: Befund berichten, nichts ändern.
- **„verbessere“, „überarbeite“**: prüfen und ändern.
- **Ein einzelnes Ärgernis** („die Jahreszahlen klingen falsch“): nur das beheben, anderes melden.
- **Ohne genannten Artikel**: den mit den schwersten Befunden vorschlagen (beide Prüfskripte über alle veröffentlichten laufen lassen).

Ein Artikel nach dem anderen, jeder mit eigenem Commit, damit Elmar einzeln prüfen kann.

## 1. Messen

Aus dem Wurzelverzeichnis (einmal `cd site && npm ci`, falls `node_modules` fehlt):

```bash
python3 .claude/skills/artikel-schreiben/scripts/pruefe.py content/<pfad>.md
node .claude/skills/artikel-ueberarbeiten/scripts/sprechprobe.mjs content/<pfad>.md
```

Das erste misst Aufbau und Sprache, das zweite zeigt, was die Stimme tatsächlich spricht. Mit `--text` gibt es den ganzen gesprochenen Text aus. Beide finden nur Muster. Ob der Text gut ist und stimmt, zeigt erst das Lesen.

## 2. Ganz lesen, in zwei Durchgängen

Den ganzen Artikel lesen, nicht nur die Treffer.

1. **Als Leser:** Wo steigt man aus? Wo fehlt ein Zwischenschritt, ein Mensch, eine Antwort? Was steht zweimal? Widerspricht sich etwas?
2. **Als Hörer:** den gesprochenen Text (`--text`) durchgehen, mindestens Anfang, drei Kapitel aus der Mitte und Schluss. Man kann nicht zurückblättern, sieht keine Tabelle, keine Überschriftenebene, keinen Fettdruck.

## 3. Inhalt prüfen

Das ist wichtiger als jede Stilfrage.

- **Zahlen, Daten, Namen, Superlative, „erstmals“, Zitate** per Websuche prüfen, zuerst die überraschenden und die, an denen Schlüsse hängen.
- **Belege öffnen.** Sagt die verlinkte Seite wirklich das? Ein Link auf eine Startseite ist kein Beleg: die richtige Seite suchen oder den Scheinbeleg entfernen und die Aussage selbst prüfen.
- **Umstrittenes und Offenes** als solches kennzeichnen, wie im Schreib-Skill beschrieben.
- **Erfundenes und Spekulatives:** ausgedachte Tagesabläufe, „Was wäre, wenn“, heutige Lehren. Als gedacht kennzeichnen, kürzen oder streichen.
- **Lücken:** Wessen Sicht fehlt? Fehlt ein Ereignis, das jeder erwartet?

Was sich nicht klären lässt, nicht raten, sondern unter `# Prüfpunkte` notieren und melden. Ohne Websuche keine Fakten ändern, nur Verdachtsfälle melden.

## 4. Verbessern, in dieser Reihenfolge

1. Falsches, Scheinbelege, Gesprächsreste, sichtbare Formelreste
2. Was beim Hören stört oder Unsinn ergibt
3. Aufbau: Doppeltes zusammenlegen, Anhänge und Scheinkapitel auflösen
4. Listen zu erzählendem Text, mit den Verbindungen, die die Liste verschwiegen hat
5. Anfang, Kapitelübergänge, anschauliche Anker
6. Sprache: Ansagen, Formeln, Schachtelsätze, Wiederholungen

Kapitel für Kapitel bearbeiten und gezielt ändern, nicht den ganzen Artikel neu erzeugen: Sonst gehen Details, Links und Bilder verloren, und niemand kann die Änderung prüfen. Was gut ist, bleibt. Stimme und These des Artikels bleiben; hält die These nicht, das melden und nicht still umschreiben. Muss ein großer Teil neu, vorher sagen, warum.

Unverändert bleiben `slug`, `erschienen`, Bildzeilen samt Nachweis. Geänderte Überschriften in `fragen` und `stationen` (`abschnitt`) nachziehen. `updated` auf heute. Änderungen an `site/` (etwa `aussprache.json`) nur vorschlagen, außer Elmar verlangt sie.

## 5. Nachprüfen und abgeben

1. Beide Skripte erneut; `cd site && npm run build` muss fehlerfrei laufen.
2. `git diff` durchsehen: Ist etwas verloren gegangen, das nicht verloren gehen sollte? Ist eine neue Behauptung ungeprüft hineingeraten?
3. Branch und Pull Request nach `AGENTS.md`.

Bericht für Elmar: was falsch war (vorher und nachher, mit Quelle), was sprachlich und für das Hören geändert wurde, was offen bleibt, Wortzahl vorher und nachher. Meldet die Sprechprobe eine Aufnahme, sagen, dass sie nach der Änderung veraltet ist. `npm run vertonen` nie ohne Auftrag starten.
