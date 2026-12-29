"""MCP-Server: macht die veröffentlichten Artikel für eine KI durchsuchbar und lesbar.

Hier läuft kein Sprachmodell. Die KI des Benutzers (etwa die Claude-App) ruft die drei Werkzeuge auf
und formuliert die Antwort selbst. Alles ist nur lesend und ohne Anmeldung, denn es steht ohnehin auf
der Website.

Die Artikel kommen aus suchdaten.json, die der Website-Build erzeugt (site/src/pages/suchdaten.json.ts).
Nach einem Deploy liest der Dienst sie beim nächsten Aufruf neu ein, ohne Neustart.
"""
import json, math, os, re, sqlite3, threading, unicodedata
from collections import defaultdict
from typing import Annotated

from mcp.server.mcpserver import MCPServer
from mcp.server.transport_security import TransportSecuritySettings
from mcp_types import ToolAnnotations
from pydantic import Field
from starlette.responses import PlainTextResponse

DATEI = os.environ.get("DATEI", "/srv/aktuell/suchdaten.json")
PORT = int(os.environ.get("PORT", "8000"))
TEILLAENGE = 30_000  # Zeichen je Teil beim Lesen
UEBERSCHRIFT = re.compile(r"^(#{2,3}) +(.+)$", re.M)
NUR_LESEN = ToolAnnotations(readOnlyHint=True, openWorldHint=False)


def falte(wort):
    """Wie der Tokenizer unten: klein und ohne Akzente (ä wird a)."""
    return "".join(z for z in unicodedata.normalize("NFKD", wort.lower()) if not unicodedata.combining(z))


def zerlege(artikel):
    """Ein Artikel als Abschnitte (Überschrift, Text); der erste trägt Titel und Zusammenfassung."""
    text = artikel["text"]
    treffer = list(UEBERSCHRIFT.finditer(text))
    anfang = text[: treffer[0].start()] if treffer else text
    kopf = " ".join([artikel["titel"], *artikel["schlagworte"]])
    yield kopf, f"{artikel['zusammenfassung']}\n\n{anfang}".strip()
    for i, t in enumerate(treffer):
        ende = treffer[i + 1].start() if i + 1 < len(treffer) else len(text)
        if rest := text[t.end() : ende].strip():
            yield t.group(2).strip(), rest


class Bestand:
    def __init__(self, artikel):
        self.artikel = artikel
        self.nach_slug = {a["slug"]: a for a in artikel}
        self.db = sqlite3.connect(":memory:", check_same_thread=False)
        self.db.execute("PRAGMA temp_store = MEMORY")  # das Dateisystem im Container ist nur lesbar
        self.db.execute(
            "CREATE VIRTUAL TABLE teile USING fts5(nr UNINDEXED, ueberschrift, text, tokenize='unicode61 remove_diacritics 2')"
        )
        self.db.executemany(
            "INSERT INTO teile VALUES (?, ?, ?)", ((nr, u, t) for nr, a in enumerate(artikel) for u, t in zerlege(a))
        )
        self.db.execute("CREATE VIRTUAL TABLE woerter USING fts5vocab('teile', 'row')")
        self.woerter = [w for (w,) in self.db.execute("SELECT term FROM woerter ORDER BY doc DESC")]

    def ausdruck(self, begriff):
        """Suchausdruck für einen Begriff. Deutsch hängt Endungen an und setzt Wörter zusammen, deshalb
        trifft ein langer Begriff jedes Wort, das ihn enthält (Demokrat: Athenerdemokratie, demokratisch)."""
        teile = [falte(w) for w in re.findall(r"\w+", begriff)]
        if not teile:
            return None
        if len(teile) > 1:
            return '"' + " ".join(teile) + '"'
        wort = teile[0]
        if len(wort) >= 6:
            passend = [w for w in self.woerter if wort in w]
        elif len(wort) >= 4:
            passend = [w for w in self.woerter if w.startswith(wort)]
        else:
            passend = [wort]
        return " OR ".join(f'"{w}"' for w in passend[:400]) or None

    def suche(self, begriffe, erlaubt):
        """Artikel nach Gewicht: je Begriff der beste Abschnitt, dazu ein Zuschlag für viele Fundstellen."""
        bestes = defaultdict(dict)  # Artikel -> Begriff -> (Gewicht, Abschnitt)
        fundstellen = defaultdict(set)
        for begriff in begriffe:
            if not (ausdruck := self.ausdruck(begriff)):
                continue
            zeilen = self.db.execute(
                "SELECT rowid, nr, -bm25(teile, 0, 3.0, 1.0) FROM teile WHERE teile MATCH ?", (ausdruck,)
            )
            for zeile, nr, gewicht in zeilen:
                if not erlaubt(self.artikel[nr]):
                    continue
                fundstellen[nr].add(zeile)
                if gewicht > bestes[nr].get(begriff, (0, 0))[0]:
                    bestes[nr][begriff] = (gewicht, zeile)
        rang = {
            nr: sum(g for g, _ in je.values()) * (1 + math.log(len(fundstellen[nr])) / 2) for nr, je in bestes.items()
        }
        return [
            (self.artikel[nr], list(bestes[nr]), len(fundstellen[nr]), max(bestes[nr].items(), key=lambda p: p[1][0]))
            for nr in sorted(rang, key=rang.get, reverse=True)
        ]

    def auszug(self, begriff, zeile):
        return self.db.execute(
            "SELECT ueberschrift, snippet(teile, 2, '', '', ' … ', 40) FROM teile WHERE teile MATCH ? AND rowid = ?",
            (self.ausdruck(begriff), zeile),
        ).fetchone()


_sperre = threading.Lock()
_stand, _bestand = None, None


def bestand():
    """Der aktuelle Bestand; nach einem Deploy zeigt der Pfad auf eine neue Datei."""
    global _stand, _bestand
    s = os.stat(DATEI)
    if (s.st_mtime_ns, s.st_ino) != _stand:
        with open(DATEI, encoding="utf-8") as f:
            _bestand = Bestand(json.load(f))
        _stand = (s.st_mtime_ns, s.st_ino)
    return _bestand


def passt(thema, region):
    def pruefe(a):
        return (not thema or thema in a["themen"]) and (not region or region in a["region"])

    return pruefe


def jahre(a):
    jahr = lambda j: f"{-j} v. Chr." if j < 0 else str(j)
    if a.get("von") is None:
        return ""
    bis = a.get("bis")
    return f" ({jahr(a['von'])}{f' bis {jahr(bis)}' if bis is not None and bis != a['von'] else ''})"


server = MCPServer(
    "elmars-weltgeschichte",
    title="Elmars Weltgeschichte",
    instructions=(
        "Deutschsprachige Geschichtswebsite. Zum Beantworten von Fragen erst suchen, dann die wichtigsten "
        "Artikel lesen. Antworten auf die Artikel stützen und deren Links nennen."
    ),
    log_level="WARNING",
)

THEMA = Annotated[
    str | None,
    Field(
        description="Nur Artikel mit diesem Filter: Herrschaft & Staat, Krieg & Gewalt, Freiheit & Recht, "
        "Wirtschaft & Handel, Arbeit & Alltag, Technik & Wissen, Glaube & Denken, Mensch & Wanderung, Natur & Ernährung"
    ),
]
REGION = Annotated[
    str | None,
    Field(description="Nur diese Region: Welt, Europa, Vorderer Orient, Asien, Afrika, Amerika, Ozeanien"),
]


@server.tool(annotations=NUR_LESEN, structured_output=False)
def suche(
    begriffe: Annotated[
        list[str],
        Field(
            description="Ein bis zwölf deutsche Suchbegriffe, auch Synonyme und verwandte Wörter. Am besten "
            "Wortstämme: 'Demokrat' findet auch demokratisch und Athenerdemokratie. Es genügt, wenn einer passt.",
            min_length=1,
            max_length=12,
        ),
    ],
    thema: THEMA = None,
    region: REGION = None,
    anzahl: Annotated[int, Field(ge=1, le=50)] = 15,
    ab: Annotated[int, Field(ge=0, description="So viele Treffer überspringen, um weiterzublättern")] = 0,
) -> str:
    """Durchsucht den Volltext aller Artikel und nennt die passendsten mit Link und Textauszug.
    Für breite Fragen mit mehreren Begriffen suchen und bei Bedarf weiterblättern."""
    with _sperre:
        b = bestand()
        treffer = b.suche([x[:80] for x in begriffe], passt(thema, region))
        zeilen = [f"{len(treffer)} Artikel passen (von {len(b.artikel)}). Gezeigt ab {ab + 1}:"]
        for a, gefunden, stellen, (begriff, (_, zeile)) in treffer[ab : ab + anzahl]:
            ueberschrift, text = b.auszug(begriff, zeile)
            if ueberschrift.startswith(a["titel"]):  # der erste Abschnitt trägt Titel und Schlagworte
                ueberschrift = "Einleitung"
            zeilen.append(
                f"\n## {a['titel']}{jahre(a)}\n"
                f"slug: {a['slug']} | {a['url']}\n"
                f"gefunden: {', '.join(gefunden)} in {stellen} Abschnitten\n"
                f"Auszug ({ueberschrift}): {' '.join(text.split())}"
            )
    return "\n".join(zeilen)


@server.tool(annotations=NUR_LESEN, structured_output=False)
def lies_artikel(
    slug: Annotated[str, Field(description="slug aus suche oder verzeichnis")],
    teil: Annotated[int, Field(ge=1, description="Lange Artikel kommen in mehreren Teilen")] = 1,
) -> str:
    """Liefert den Text eines Artikels mit seinen Zwischenüberschriften."""
    with _sperre:
        a = bestand().nach_slug.get(slug)
    if not a:
        return f"Keinen Artikel mit slug '{slug}' gefunden. Mit suche oder verzeichnis nachsehen."
    teile, aktuell = [], ""
    for absatz in a["text"].split("\n\n"):
        if aktuell and len(aktuell) + len(absatz) > TEILLAENGE:
            # Eine Überschrift am Ende eines Teils gehört zum nächsten.
            ende = re.search(r"(?:^|\n\n)(#{2,3} [^\n]+\n\n)$", aktuell)
            teile.append(aktuell[: ende.start(1)] if ende else aktuell)
            aktuell = ende.group(1) if ende else ""
        aktuell += absatz + "\n\n"
    teile.append(aktuell)
    if teil > len(teile):
        return f"Der Artikel hat nur {len(teile)} Teile."
    kopf = f"# {a['titel']}{jahre(a)}\n{a['url']}\n"
    if a.get("meinung"):
        kopf += "Dies ist ein Meinungsartikel.\n"
    if a.get("kurzfassung"):
        kopf += f"Kurzfassung: {a['kurzfassung']}\n"
    weiter = f"\n(Teil {teil} von {len(teile)}; weiter mit teil={teil + 1})" if teil < len(teile) else ""
    return f"{kopf}\n{teile[teil - 1].strip()}{weiter}"


@server.tool(annotations=NUR_LESEN, structured_output=False)
def verzeichnis(
    thema: THEMA = None,
    region: REGION = None,
    ab: Annotated[int, Field(ge=0, description="So viele Einträge überspringen")] = 0,
    biografien: Annotated[
        bool, Field(description="Nur die Biografien der Website (Lebensgeschichten, wie auf der Seite Biografien)")
    ] = False,
) -> str:
    """Listet die Artikel chronologisch mit Titel und slug, je Aufruf höchstens 100."""
    with _sperre:
        liste = [a for a in bestand().artikel if passt(thema, region)(a) and (not biografien or a.get("biografie"))]
    liste.sort(key=lambda a: (a.get("von") is None, a.get("von") or 0, a["titel"]))
    zeilen = [f"{len(liste)} {'Biografien' if biografien else 'Artikel'}. Gezeigt ab {ab + 1}:"]
    zeilen += [f"- {a['titel']}{jahre(a)} | slug: {a['slug']}" for a in liste[ab : ab + 100]]
    if ab + 100 < len(liste):
        zeilen.append(f"(weiter mit ab={ab + 100})")
    return "\n".join(zeilen)


@server.custom_route("/gesund", methods=["GET"])
async def gesund(_anfrage):
    return PlainTextResponse("ok")


if __name__ == "__main__":
    with _sperre:
        print(f"{len(bestand().artikel)} Artikel eingelesen", flush=True)
    server.run(
        transport="streamable-http",
        host="0.0.0.0",
        port=PORT,
        stateless_http=True,
        json_response=True,
        max_request_body_size=64 * 1024,
        # Die Prüfung von Host und Origin schützt Server auf dem eigenen Rechner. Dieser ist öffentlich und nur lesend.
        transport_security=TransportSecuritySettings(enable_dns_rebinding_protection=False),
    )
