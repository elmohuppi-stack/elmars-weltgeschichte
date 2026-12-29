"""Warteschlange der Vertonung für die Seite „Qualität, Vertonung“: anzeigen und einen Auftrag vorziehen.

Die Aufträge selbst sind nur lesbar eingebunden. Vorziehen legt allein eine leere Datei in /w/vorrang an,
nach der sich scripts/tts/arbeiter.py richtet. Die Anmeldung prüft nginx davor (deploy/nginx/default.conf),
die Berechtigung zum Vorziehen dieser Dienst (verwalter.txt).
"""
import json, os, re, time, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ORDNER = os.environ.get("ORDNER", "/w")
SEITE = os.environ.get("SEITE", "https://weltgeschichte.elmarhepp.de")
VERWALTER = os.environ.get("VERWALTER", "/verwalter/verwalter.txt")
ANMELDUNG = os.environ.get("ANMELDUNG", "http://weltgeschichte-anmeldung:4180/oauth2/userinfo")
NAME = re.compile(r"[a-z0-9-]+(@[a-z0-9-]+)?")
RUHT_NACH = 30 * 60  # so lange darf ein einzelnes Stück mit allen Versuchen höchstens dauern


def darf_vorziehen(cookie):
    """Anmelden dürfen auch Freunde für die KI-Suche; vorziehen nur, wer in verwalter.txt steht."""
    try:
        bitte = urllib.request.Request(ANMELDUNG, headers={"Cookie": cookie, "X-Forwarded-Proto": "https"})
        with urllib.request.urlopen(bitte, timeout=5) as antwort:
            person = json.load(antwort)["email"]
        with open(VERWALTER) as f:
            return person.lower() in {z.strip().lower() for z in f if z.strip()}
    except (OSError, ValueError, KeyError):
        return False


def zeit(pfad):
    try:
        return os.stat(pfad).st_mtime
    except FileNotFoundError:
        return None


def warteschlange():
    laeuft, stand = None, f"{ORDNER}/stand/laeuft.json"
    if (z := zeit(stand)) and time.time() - z < RUHT_NACH:
        try:
            with open(stand) as f:
                laeuft = json.load(f)
        except (FileNotFoundError, ValueError):
            pass  # wird gerade geschrieben oder ist eben fertig geworden
    namen = []
    for datei in os.listdir(f"{ORDNER}/auftraege"):
        name = datei.removesuffix(".json")
        if name == datei or (laeuft and name == laeuft["name"]) or not (z := zeit(f"{ORDNER}/auftraege/{datei}")):
            continue
        vorrang = zeit(f"{ORDNER}/vorrang/{name}")
        namen.append(((0, -vorrang) if vorrang else (1, z), name))  # wie reihenfolge() in arbeiter.py
    return {"laeuft": laeuft, "folge": [n for _, n in sorted(namen)]}


class Dienst(BaseHTTPRequestHandler):
    timeout = 10

    def antworte(self, code, daten=None):
        inhalt = b"" if daten is None else json.dumps(daten).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(inhalt)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(inhalt)

    def do_GET(self):
        if self.path == "/vertonung/warteschlange":
            return self.antworte(200, warteschlange())
        # Hierher kommt nur, wer angemeldet ist.
        if self.path != "/vertonung/angemeldet":
            return self.antworte(404)
        self.antworte(204 if darf_vorziehen(self.headers.get("Cookie", "")) else 403)

    def do_POST(self):
        if self.path != "/vertonung/vorziehen":
            return self.antworte(404)
        # Andere Seiten dürfen die Anmeldung des Browsers nicht ausnutzen.
        if self.headers.get("Origin") != SEITE or not darf_vorziehen(self.headers.get("Cookie", "")):
            return self.antworte(403)
        laenge = self.headers.get("Content-Length", "")
        if not laenge.isdigit() or int(laenge) > 300:
            return self.antworte(400)
        name = self.rfile.read(int(laenge)).decode("ascii", "replace")
        if not NAME.fullmatch(name):
            return self.antworte(400)
        if not os.path.exists(f"{ORDNER}/auftraege/{name}.json"):
            return self.antworte(404)
        with open(f"{ORDNER}/vorrang/{name}", "w"):
            pass
        os.utime(f"{ORDNER}/vorrang/{name}")
        print("vorgezogen:", name)
        self.antworte(200, warteschlange())

    def log_message(self, *_):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("", int(os.environ.get("PORT", "8000"))), Dienst).serve_forever()
