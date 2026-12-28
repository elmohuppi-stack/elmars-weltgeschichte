---
name: artikel-pruefen
description: Prüft einen vorhandenen Artikel von Elmars Weltgeschichte, ohne ihn zu ändern, und schreibt ein Prüfprotokoll nach protokolle/<slug>.md mit Messwerten, Gliederungsprobe, an Quellen geprüften Behauptungen und Befunden nach Schwere. Immer verwenden, wenn ein Artikel geprüft, analysiert, bewertet oder begutachtet werden soll, wenn nach der Qualität, den Schwächen oder einem Protokoll gefragt wird, und als Nachprüfung nach jeder Überarbeitung, auch bei kurzen Aufträgen wie „prüf den Japan-Artikel“, „wie gut ist Geld“, „was ist an den Artikeln noch schlecht“, „Protokoll für China“ oder „prüf noch mal nach“. Soll der Artikel danach auch verbessert werden, folgt artikel-ueberarbeiten.
---

# Artikel prüfen

Die Prüfung stellt fest, was an einem Artikel gut ist, was fehlt und was falsch ist. Sie ändert am Artikel nichts. Ihr Ergebnis ist ein Protokoll, nach dem jemand anderes den Text verbessern kann und an dem sich später ablesen lässt, ob er besser geworden ist.

Vorher lesen:

- [references/massstab.md](references/massstab.md): Prüffelder, Befundklassen, Schweregrade, Status, Abnahme. Verbindlich.
- [references/protokoll-vorlage.md](references/protokoll-vorlage.md): das Format des Protokolls
- `.claude/skills/artikel-schreiben/SKILL.md` und `EDITORIAL_PLAN.md`: was ein guter Artikel ist
- bei Biografien auch `.claude/skills/biografie-schreiben/SKILL.md`, besonders die „Prüffragen für Biografien“
- `.claude/skills/artikel-ueberarbeiten/references/lesen-und-hoeren.md` und `befunde.md`: Regeln für das Vorlesen und typische Schwächen

## Unabhängig prüfen

Wer einen Text geschrieben oder gerade überarbeitet hat, liest, was er gemeint hat, und nicht, was dasteht. Deshalb prüft nie die Sitzung, die den Artikel in diesem Gespräch geschrieben oder geändert hat. Sie gibt die Prüfung an einen Subagenten in frischem Kontext und reicht ihm nur den Pfad des Artikels, diesen Skill und, bei einer Folgeprüfung, das Protokoll. Keine Zusammenfassung dessen, was geändert wurde und wie gut es gelungen ist.

Die Prüfung schreibt nur in `protokolle/`. Den Artikel, `site/` und die Skills fasst sie nicht an, auch nicht für einen offensichtlichen Tippfehler: Der wird ein Befund.

## Auftrag einordnen

- **Ein genannter Artikel, noch kein Protokoll:** Prüfung 1, alle Schritte unten.
- **Protokoll vorhanden, Artikel seither überarbeitet:** Folgeprüfung, siehe unten.
- **Protokoll vorhanden, aber alt** (der Artikel wurde unabhängig davon stark verändert): neu beginnen unter einer Zwischenüberschrift mit Datum, wie im Maßstab beschrieben.
- **Kein Artikel genannt:** beide Skripte über alle veröffentlichten Artikel laufen lassen und die drei mit den schwersten Meldungen vorschlagen. Noch kein Protokoll schreiben.
- **Lange und kurze Fassung:** jede bekommt ihr eigenes Protokoll. Weicht die kurze in einer Tatsache von der langen ab, ist das ein Befund in beiden. Die Abnahme sperrt er nur bei der Fassung, die geändert werden muss.

## 1. Messen

Aus dem Wurzelverzeichnis (einmal `cd site && npm ci`, falls `node_modules` fehlt):

```bash
python3 .claude/skills/artikel-schreiben/scripts/pruefe.py content/<pfad>.md
node .claude/skills/artikel-ueberarbeiten/scripts/sprechprobe.mjs content/<pfad>.md
```

Die Werte in die Tabelle „Messwerte“ übertragen. Die Skripte finden Muster. Ob der Text stimmt und trägt, zeigen erst die nächsten Schritte.

## 2. Ganz lesen, zweimal

Den ganzen Artikel lesen, samt Metadaten, `fragen`, `stationen`, Quellenverzeichnis und `# Prüfpunkte`. Nicht nur die Treffer der Skripte und nicht nur den Anfang.

1. **Als Leser ohne Vorwissen:** Wo steigt man aus? Wo fehlt ein Zwischenschritt, ein Mensch, eine Antwort auf „und dann?“. Was steht zweimal? Was widerspricht sich?
2. **Als Hörer:** den gesprochenen Text durchgehen (`sprechprobe.mjs --text`), mindestens den Anfang, drei Kapitel aus der Mitte und den Schluss. Man kann nicht zurückblättern und sieht weder Tabelle noch Fettdruck.

Beim Lesen laufend Stellen notieren. Das Urteil kommt am Ende.

## 3. Gliederungsprobe

Für jedes Kapitel (`##`) eine Zeile aus dem Text ablesen: welche Frage es beantwortet, welchen Anker es hat, was hängen bleibt, wie es ins nächste führt. Was sich nicht ablesen lässt, heißt „fehlt“. Die Wortzahl je Kapitel dazuschreiben (gerundet, ohne Metadaten und Bildzeilen). Bei mehr als zwölf Kapiteln genügen Stichworte.

Die Tabelle zeigt, was beim Lesen leicht entgeht: Kapitel ohne eigene Frage, zwei Kapitel mit derselben Frage, ein Schluss, der die Leitfrage nicht beantwortet, ein Drittel des Textes für ein Zehntel des Themas.

## 4. Behauptungen prüfen

Auswahl, Umfang und Ergebniswerte stehen im Maßstab. Jede geprüfte Behauptung kommt in die Liste, auch die bestätigten: Die Liste zeigt, was geprüft wurde, nicht nur, was falsch war.

- Die gefundene Seite öffnen und nachlesen. Ein Suchauszug ist kein Beleg.
- Verlinkt der Artikel einen Beleg, diesen öffnen. Sagt die Seite etwas anderes oder führt der Link nur auf eine Startseite, ist das ein Scheinbeleg und ein schwerer Befund. Tote und gesperrte Seiten regelt der Maßstab.
- Angaben in `fragen` und `stationen` gegen den Text halten: Stimmen sie überein, klingen sie sicherer als er?
- Was der Artikel als sicher erzählt, gezielt auf Streit prüfen (Suche mit „Kontroverse“, „Forschungsdebatte“, „debate“).

Ohne Websuche bleibt die Liste leer. Das Protokoll sagt das im ersten Satz, und Verdachtsfälle werden Befunde der Klasse Mangel.

## 5. Stärken und Befunde festhalten

Zuerst die Stärken, mit Stelle. Sie schützen das Gute vor der Überarbeitung.

Dann die Befunde, in der Form aus dem Maßstab: Stelle mit Zitat, Problem mit Wirkung, Beleg, ausführbarer Vorschlag. Auch der Vorschlag darf nicht glatter sein als seine Quelle: Ist die Sache umstritten, gehört der Streit hinein. Alle sechs Prüffelder durchgehen, auch wenn eines ohne Befund bleibt. Nach Schwere ordnen und fortlaufend nummerieren (B01, B02 …).

Sparsam sein. Zehn Befunde, die stimmen, helfen mehr als vierzig, unter denen die drei wichtigen verschwinden. Ein guter Artikel darf ein kurzes Protokoll haben.

## 6. Urteil

Drei bis fünf Sätze ohne Note: was der Artikel leistet und woran es hängt. Dann höchstens fünf Maßnahmen in der Reihenfolge ihrer Wirkung, und die Fragen, die nur Elmar entscheiden kann (Maßstab, „Wann Elmar entscheidet“). Zum Schluss die Zeile in der Tabelle „Stand“ ausfüllen.

## Folgeprüfung

Sie beantwortet zwei Fragen: Sind die Befunde wirklich behoben, und was hat die Überarbeitung angerichtet?

1. **Erst ganz lesen**, wie in Schritt 2, bevor die alten Befunde angesehen werden. Sonst sucht man nur, was man schon kennt.
2. **Messen** und die Werte neben die der ersten Prüfung stellen.
3. **Jeden Befund am Text nachsehen**, nicht an dem, was die Überarbeitung über sich schreibt. `bestätigt` nur, wenn das Problem weg ist und nicht nur verschoben. Sonst `nicht behoben`. `belassen` ist in Ordnung, wenn der Grund trägt; trägt er nicht, das sagen.
4. **Den Diff lesen** (`git diff` oder `git diff <stand der ersten Prüfung>`): Ist etwas verloren gegangen, das unter „Stärken“ stand? Fehlen Details, Links, Bilder? Passen `fragen` und `stationen` noch zum Text?
5. **Neue Behauptungen prüfen:** alles, was die Überarbeitung an Tatsachen hinzugefügt oder geändert hat, kommt auf die Behauptungsliste und wird geprüft wie in Schritt 4.
6. **Neue Befunde** nur, wo sie schwer oder mittel sind oder aus der Überarbeitung stammen. Leichte knapp sammeln.
7. **Urteil:** die vier Bedingungen der Abnahme einzeln durchgehen und sagen, ob der Artikel abgenommen ist. Den Build dafür laufen lassen: `cd site && npm run build`.

## Bericht für Elmar

Kurz: die Zahl der Befunde nach Schwere, die zwei, drei wichtigsten in je einem Satz, was an Tatsachen nicht hielt (mit Quelle), offene Entscheidungen und der Pfad des Protokolls. Nicht das Protokoll nacherzählen.
