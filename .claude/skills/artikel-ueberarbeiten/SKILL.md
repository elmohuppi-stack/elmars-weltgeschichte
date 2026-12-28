---
name: artikel-ueberarbeiten
description: Verbessert vorhandene Artikel von Elmars Weltgeschichte anhand eines Prüfprotokolls, also Fakten und Quellen, Aufbau, Sprache, Stil und ob der Text sich gut lesen UND vorlesen lässt. Immer verwenden, wenn ein bestehender Artikel überarbeitet, korrigiert, gekürzt, verständlicher oder spannender werden soll oder beim Anhören stört, auch bei kurzen Aufträgen wie „verbessere Geld“, „arbeite das Protokoll zu China ab“, „das klingt beim Vorlesen komisch“ oder „nimm den nächsten Artikel“. Soll nur geprüft werden, ist artikel-pruefen da, für den Überblick über viele Artikel artikel-schnellpruefung, für ganz neue Artikel artikel-schreiben.
---

# Artikel verbessern

Elmar liest die Artikel und lässt sie sich vorlesen. Beides muss gut funktionieren. Ein Text ist erst fertig, wenn er stimmt, wenn man ihn gern liest und wenn man ihm beim Hören ohne Blick auf den Bildschirm folgen kann.

Die Überarbeitung erfindet ihre Aufgaben nicht selbst. Sie arbeitet ein Prüfprotokoll ab, das vorher unabhängig entstanden ist, und schreibt hinein, was aus jedem Befund wurde. So lässt sich später nachsehen, ob der Text wirklich besser geworden ist.

Vorher lesen:

- `.claude/skills/artikel-pruefen/references/massstab.md`: Befundklassen, Status, Abnahme, wann Elmar entscheidet. Verbindlich.
- [references/lesen-und-hoeren.md](references/lesen-und-hoeren.md): Regeln für Text, der gelesen und gehört wird
- [references/befunde.md](references/befunde.md): typische Schwächen der vorhandenen Artikel, mit Beispielen
- `.claude/skills/artikel-schreiben/SKILL.md`: der Maßstab für Erzählweise, Streitfragen und Quellen

## Auftrag einordnen

- **„prüfe“, „wie gut ist …“:** das ist `artikel-pruefen`. Nichts ändern.
- **„verbessere“, „überarbeite“:** Liegt unter `protokolle/<slug>.md` ein Protokoll mit offenen Befunden zum heutigen Stand des Artikels? Wenn nicht, zuerst nach `artikel-pruefen` prüfen lassen, in frischem Kontext (Subagent). Dann hier weiter.
- **Ein einzelnes Ärgernis** („die Jahreszahlen klingen falsch“): nur das beheben, anderes melden. Dafür braucht es kein Protokoll.
- **Ohne genannten Artikel:** `artikel-pruefen` schlägt vor, welcher es am nötigsten hat.

Ein Artikel nach dem anderen, jeder mit eigenem Commit, damit Elmar einzeln prüfen kann.

## 1. Protokoll lesen und Artikel ganz lesen

Das Protokoll vollständig lesen, danach den ganzen Artikel. Die Befunde sagen, was zu tun ist; wie es sich in den Text fügt, weiß nur, wer ihn kennt.

- **Stärken** merken: Was dort steht, bleibt.
- **Entscheidungen für Elmar:** Steht dort etwas, das die Arbeit bestimmt (die These hält nicht, ein Kapitel muss neu), anhalten und fragen. Alles andere läuft ohne Rückfrage.
- **Einem Befund nicht blind folgen.** Stimmt er nicht oder würde der Vorschlag den Text schlechter machen, den Befund `belassen` und den Grund nennen. Die Folgeprüfung sieht sich das an.

## 2. Verbessern, in dieser Reihenfolge

Schwere und mittlere Befunde werden alle bearbeitet, leichte nebenbei, wo man ohnehin an der Stelle ist.

1. Falsches, Scheinbelege, Gesprächsreste, sichtbare Formelreste
2. Was beim Hören stört oder Unsinn ergibt
3. Aufbau: Doppeltes zusammenlegen, Anhänge und Scheinkapitel auflösen
4. Listen zu erzählendem Text, mit den Verbindungen, die die Liste verschwiegen hat
5. Anfang, Kapitelübergänge, anschauliche Anker
6. Sprache: Ansagen, Formeln, Schachtelsätze, Wiederholungen

Kapitel für Kapitel bearbeiten und gezielt ändern, nicht den ganzen Artikel neu erzeugen: Sonst gehen Details, Links und Bilder verloren, und niemand kann die Änderung prüfen. Was gut ist, bleibt. Stimme und These des Artikels bleiben; hält die These nicht, das melden und nicht still umschreiben.

**Tatsachen.** Jede Berichtigung stützt sich auf die Quelle aus dem Protokoll oder auf eine eigene Suche, bei der die Seite geöffnet wurde. Ohne Websuche keine Fakten ändern. Was sich nicht klären lässt, nicht raten, sondern im Artikel unter `# Prüfpunkte` notieren und den Befund auf `ungeklärt` setzen.

**Ergänzungen.** Verlangt ein Befund neuen Stoff (ein fehlendes Ereignis, eine Gegenposition, einen Anker), erst recherchieren wie in `artikel-schreiben`, dann schreiben. Jede neue Tatsache mit ihrer Quelle im Protokoll vermerken: Die Folgeprüfung prüft genau diese Stellen. Lieber eine Lücke offen melden als sie mit etwas füllen, das wie Wissen klingt.

**Unverändert** bleiben `slug`, `erschienen`, Bildzeilen samt Nachweis. Geänderte Überschriften in `fragen` und `stationen` (`abschnitt`) nachziehen, ebenso Antworten, deren Tatsachen sich geändert haben. `updated` auf heute. Änderungen an `site/` (etwa `aussprache.json`) nur vorschlagen, außer Elmar verlangt sie.

## 3. Im Protokoll festhalten

Den Abschnitt „Überarbeitung n“ nach der Vorlage anhängen:

- für jeden Befund eine Zeile: was getan wurde (bei Tatsachen alt und neu mit Quelle) und der neue Status,
- die neu hinzugekommenen Tatsachen mit Quelle,
- die Messwerte danach,
- die Zeile in der Tabelle „Stand“.

Die Statuszeile der Befunde oben verlängern, nicht überschreiben („offen → Ü1 behoben“). Ehrlich bleiben: `behoben` heißt, die Stelle ist geändert und das Problem weg, nicht, dass man es versucht hat.

## 4. Nachprüfen

1. Beide Skripte erneut; `cd site && npm run build` muss fehlerfrei laufen.
2. `git diff` durchsehen: Ist etwas verloren gegangen, das nicht verloren gehen sollte? Ist eine neue Behauptung ungeprüft hineingeraten? Dabei zu jeder Änderung den ganzen Absatz lesen: Worauf beziehen sich „im selben Jahr“, „dagegen“, „auch“ und die Pronomen jetzt?
3. **Folgeprüfung** nach `artikel-pruefen`, in frischem Kontext (Subagent, der nur Artikel, Skill und Protokoll bekommt). Lässt sie schwere oder mittlere Befunde offen, folgt eine zweite Überarbeitung. Mehr als drei Prüfungen gibt es nicht; die Regeln für Abnahme und Abbruch stehen im Maßstab.

## 5. Abgeben

Branch und Pull Request nach `AGENTS.md`. Das Protokoll gehört in denselben Commit wie der Artikel.

Bericht für Elmar: was falsch war (vorher und nachher, mit Quelle), was am Aufbau, sprachlich und für das Hören geändert wurde, was offen bleibt, Wortzahl vorher und nachher, ob der Artikel abgenommen ist, und der Pfad des Protokolls. Meldet die Sprechprobe eine Aufnahme, sagen, dass sie nach der Änderung veraltet ist. `npm run vertonen` nie ohne Auftrag starten.
