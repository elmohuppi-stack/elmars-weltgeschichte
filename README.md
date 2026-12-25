# Elmars Weltgeschichte

Ein wachsendes Geschichtsbuch aus erzählerischen Essays über Menschheitsgeschichte, Ideen und historische Deutungen. Die Artikel dürfen in beliebiger Reihenfolge entstehen und werden über Metadaten miteinander verknüpft.

## Arbeitsweise

- Artikel liegen als Markdown unter `content/`.
- `status: idee` kennzeichnet Themen, die noch nicht ausgearbeitet sind.
- Quellen und Literatur werden im Artikel dokumentiert; eine gemeinsame Bibliografie kann ergänzend unter `sources/` wachsen.
- Veröffentlichte Artikel sollen überprüfbare Belege, klare Begriffe und kenntlich gemachte Unsicherheiten enthalten.
- `status` ist `idee`, `entwurf`, `in-pruefung` oder `veroeffentlicht` (siehe `EDITORIAL_PLAN.md`). Den Text zeigt die Website nur bei `veroeffentlicht`; Entwürfe sind lokal lesbar.
- Von einem veröffentlichten Artikel erscheinen Entwurf und Quellen; Leitfrage, Arbeitsthese und Prüfpunkte bleiben intern.
- Die Website (Astro, statisch) liegt in `site/`. Jeder Push auf `main` geht live unter https://weltgeschichte.elmarhepp.de; Aufbau und Deployment beschreibt [TECHNIK.md](TECHNIK.md).

## Website lokal ansehen

```bash
cd site && npm ci && npm run dev
```

Die Suche funktioniert nur in der gebauten Fassung (`npm run build && npm run preview`).

## Erste Artikelideen

- [Menschwerdung: drei Millionen Jahre bis zur Geschichte](content/epochen/vor-und-fruehgeschichte/menschwerdung-drei-millionen-jahre.md)
- [Wie unsere Zeit eingeteilt wurde](content/querschnitt/kalender-und-zeitmessung.md)
- [Wie die Menschheit die Zeit erfand – lange Fassung](content/querschnitt/kalender-und-zeitmessung-lang.md)
- [Griechenland – Die Geburt des europäischen Denkens](content/epochen/antike/griechenland-kristallisationspunkt.md)
- [Rom: Reich, Recht und Infrastruktur](content/epochen/antike/rom-reich-recht-infrastruktur.md)
- [Der amerikanische Bürgerkrieg (1861–1865): Sklaverei, wirtschaftliche Interessen und der Kampf um die Zukunft einer Nation](content/epochen/neuzeit/amerikanischer-buergerkrieg.md)
- [Wer schreibt Geschichte?](content/querschnitt/wer-schreibt-geschichte.md)

## Nächste technische Schritte

1. Artikelideen zu belastbaren Leitfragen und Gliederungen entwickeln.
2. Vertonung mit KI-Stimme ist aus Kostengründen ausgesetzt; Leser können sich Artikel vom Browser vorlesen lassen (siehe [TECHNIK.md](TECHNIK.md)).
