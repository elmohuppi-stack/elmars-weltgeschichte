"""Spricht die Aufträge in /w/auftraege nacheinander (Pocket TTS, Qwen3-TTS) und prüft jedes Stück mit Whisper.

Läuft im Container auf dem Server, gestartet von scripts/vertonen.mjs.
Ergebnis: MP3 in /audio und Eintrag in /w/fertig, bei Fehlern eine Meldung in /w/fehler.
Jede fertige Aufnahme steht außerdem sofort in /audio/live.json, das die Website beim Öffnen liest.
"""
import glob, hashlib, json, os, re, subprocess, wave

os.environ["HF_HOME"] = "/w/m/hf"  # Pocket TTS lädt dorthin; muss vor dem Import von huggingface_hub stehen

import numpy as np
from faster_whisper import WhisperModel
from huggingface_hub import snapshot_download

from absatzzeiten import absatz_zeiten
from pausen import messe

# Die Erzählerin ist mit Qwen3-TTS VoiceDesign entworfen; stimmen/erzaehlerin.wav ist die Vorlage, die das Modell nachspricht.
STIMMEN = {
    "peter-yearsley": {"art": "pocket", "modell": "german", "vorlage": "peter_yearsley"},
    "anna": {"art": "pocket", "modell": "german", "vorlage": "anna"},
    "ryan": {"art": "qwen", "modell": "0.6B-CustomVoice", "argumente": ["-s", "ryan"]},
    "erzaehlerin": {"art": "qwen", "modell": "1.7B-Base", "argumente": ["--load-voice", "/w/stimmen/erzaehlerin.qvoice", "--icl-only"],
                    "anfang_pruefen": True},
}
RATE = 24000
VERSUCHE = 5
MIN_TREUE = 0.9
MAX_LUECKE = 5  # Wörter am Stück
# Qwen schneidet bei nachgesprochenen Stimmen sonst blind 160 ms vom Anfang ab, oft mitten in den ersten Laut.
QWEN_UMGEBUNG = {**os.environ, "QWEN_ICL_TRIM_FRAMES": "0"}

for o in ("auftraege", "fertig", "fehler", "lager", "m", "stand", "vorrang"):
    os.makedirs(f"/w/{o}", exist_ok=True)
pruefer = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4, download_root="/w/m/whisper")


def schreibe(datei, abschnitte, rate):
    """Fügt die Absätze mit Pausen zusammen und schreibt sie wie Qwen als 24 kHz, mono, 16 Bit."""
    stille = np.zeros(int(0.6 * rate), dtype=np.float32)
    ton = np.concatenate([x for a in abschnitte for x in (stille, a)][1:])
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "pipe:0",
                    "-ar", str(RATE), "-c:a", "pcm_s16le", datei], input=ton.astype("<f4").tobytes(), check=True)


def lade_pocket(s):
    import torch
    from pocket_tts import TTSModel
    torch.set_num_threads(2)  # mehr Threads machen das kleine Modell nicht schneller
    m = TTSModel.load_model(language=s["modell"])
    vorlage = m.get_state_for_audio_prompt(s["vorlage"])

    def absatz(text):
        return m.generate_audio(vorlage, text).numpy().astype(np.float32).reshape(-1)
    return absatz, m.sample_rate


geladen = {}  # Pocket TTS bleibt im Speicher, sonst kostet das Laden mehr als das Sprechen


def sprich_schnell(text, stimme, datei):
    """Pocket TTS. Das Modell würfelt bei jedem Lauf, ein neuer Versuch klingt also von selbst anders."""
    if stimme not in geladen:
        geladen[stimme] = lade_pocket(STIMMEN[stimme])
    absatz, rate = geladen[stimme]
    # Ausgeschriebene Zahlen stehen am Satzanfang klein; mit Großbuchstaben ist die Satzgrenze eindeutig.
    text = re.sub(r"(^|[.!?]\s+)([a-zäöü])", lambda m: m[1] + m[2].upper(), text)
    schreibe(datei, [absatz(a) for a in text.split("\n\n") if a.strip()], rate)


def bereite_vor(stimme):
    """Lädt das Modell und liest eine Vorlage einmal ein, damit das nicht bei jedem Stück nötig ist."""
    if STIMMEN[stimme]["art"] != "qwen":
        return
    modell = STIMMEN[stimme]["modell"]
    if not os.path.exists(f"/w/m/{modell}/model.safetensors"):
        snapshot_download(f"Qwen/Qwen3-TTS-12Hz-{modell}", local_dir=f"/w/m/{modell}")
    vorlage, fertig = f"/w/stimmen/{stimme}.wav", f"/w/stimmen/{stimme}.qvoice"
    if os.path.exists(vorlage) and not os.path.exists(fertig):
        with open(f"/w/stimmen/{stimme}.txt") as f:
            text = f.read().strip()
        subprocess.run(["/opt/qwen/qwen_tts", "-d", f"/w/m/{modell}", "-l", "German", "--int8", "-j", "4", "--ref-audio", vorlage,
                        "--ref-text", text, "--voice-name", stimme, "--save-voice", fertig], check=True, capture_output=True)


def worte(s):
    return re.findall(r"[^\W\d_]+", s.lower())


def abgleich(soll, ist):
    """Anteil gemeinsamer Wörter in Reihenfolge und längste Folge fehlender oder fremder Wörter."""
    a, b = worte(soll), worte(ist)
    n, m = len(a), len(b)
    if not n:
        return 1, m
    t = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            t[i][j] = t[i + 1][j + 1] + 1 if a[i] == b[j] else max(t[i + 1][j], t[i][j + 1])
    i = j = vi = vj = luecke = 0
    while i < n and j < m:
        if a[i] == b[j]:
            luecke = max(luecke, i - vi, j - vj)
            i, j = i + 1, j + 1
            vi, vj = i, j
        elif t[i + 1][j] >= t[i][j + 1]:
            i += 1
        else:
            j += 1
    return 2 * t[0][0] / (n + m), max(luecke, n - vi, m - vj)


def fehlende_zahlen(soll, ist):
    ziffern = lambda s: re.findall(r"\d{3,}", re.sub(r"(?<=\d)[.\s](?=\d{3})", "", s))
    gehoert = ziffern(ist)
    return [z for z in ziffern(soll) if z not in gehoert]


def anfangsfehler(datei):
    """Wie stark der Anfang eines Stücks gestört ist, 0 heißt sauber.

    Beim Nachsprechen einer Vorlage sackt die Stimme im ersten Wort manchmal ab, das klingt wie ein Rülpser,
    oder das Stück beginnt mitten im Laut. Whisper versteht das Wort trotzdem. Gezählt werden die Fenster zu 10 ms
    in den ersten 0,4 s Sprache, deren Tonhöhe deutlich unter der mittleren des Stücks liegt.
    """
    with wave.open(datei) as w:
        rate = w.getframerate()
        ton = np.frombuffer(w.readframes(min(w.getnframes(), rate * 12)), "<i2") / 32768
    schritt, fenster = rate // 100, rate // 20
    if len(ton) < fenster * 4:
        return 0
    f = np.lib.stride_tricks.sliding_window_view(ton, fenster)[::schritt]
    f = f - f.mean(1, keepdims=True)
    laut = np.sqrt((f ** 2).mean(1)) > 0.02
    kurz, lang = rate // 400, rate // 50  # Perioden für 400 bis 50 Hz
    k = np.fft.irfft(np.abs(np.fft.rfft(f, 4096, axis=1)) ** 2, axis=1)[:, :lang]
    k = k / (k[:, :1] + 1e-9) / (1 - np.arange(lang) / fenster)
    hoehe = np.zeros(len(f))
    for i in np.flatnonzero(laut):
        a, m = k[i], k[i, kurz:].max()
        if m < 0.6:  # stimmlos
            continue
        # die erste starke Spitze, nicht die höchste: sonst landet die Messung oft eine Oktave zu tief
        spitzen = np.flatnonzero((a[kurz + 1:-1] > 0.85 * m) & (a[kurz + 1:-1] >= a[kurz:-2]) & (a[kurz + 1:-1] >= a[kurz + 2:]))
        if len(spitzen):
            hoehe[i] = rate / (spitzen[0] + kurz + 1)
    if not hoehe.any():
        return 0
    ab = int(np.argmax(laut))
    kopf = hoehe[ab:ab + 40]
    tief = int(((kopf > 0) & (kopf < 0.86 * np.median(hoehe[hoehe > 0]))).sum())
    angeschnitten = np.sqrt((ton[:schritt] ** 2).mean()) > 0.01
    return (tief if tief >= 3 else 0) + (100 if angeschnitten else 0)


def lagername(stimme, text):
    """Wie lagername() in scripts/vertonen.mjs."""
    return hashlib.sha256((text if stimme == "ryan" else f"{stimme}|{text}").encode()).hexdigest()[:20]


def spreche(t, stimme):
    """Gibt die WAV-Datei eines geprüften Stücks zurück; fertige Stücke kommen aus dem Lager."""
    datei = f"/w/lager/{lagername(stimme, t['text'])}.wav"
    anfang = anfangsfehler if STIMMEN[stimme].get("anfang_pruefen") else lambda _: 0
    if os.path.exists(datei) and not anfang(datei):
        return datei
    bestes, meldung = None, ""
    for versuch in range(VERSUCHE):
        probe = f"{datei}.{versuch}.wav"
        if STIMMEN[stimme]["art"] == "qwen":
            lauf = subprocess.run(["/opt/qwen/qwen_tts", "-d", f"/w/m/{STIMMEN[stimme]['modell']}", *STIMMEN[stimme]["argumente"], "-l", "German", "--int8", "-j", "4",
                                   "--seed", str(42 + versuch), "--text", t["text"], "-o", probe],
                                  capture_output=True, text=True, env=QWEN_UMGEBUNG)
            if lauf.returncode:
                meldung = lauf.stderr[-300:]
                continue
        else:
            sprich_schnell(t["text"], stimme, probe)
        segmente, _ = pruefer.transcribe(probe, language="de", beam_size=5, condition_on_previous_text=False)
        ist = " ".join(s.text.strip() for s in segmente)
        ist = re.sub(r"\s*Untertitel\w*( \w+){0,4},? *\d{0,4}\.?$", "", ist)  # Whisper erfindet das bei Stille
        treue, luecke = abgleich(t["soll"], ist)
        kurz = len(worte(t["soll"])) < 20 and luecke <= 2  # ein fremder Name kippt sonst die Quote
        if (treue >= MIN_TREUE or kurz) and luecke <= MAX_LUECKE:
            rang = (len(fehlende_zahlen(t["soll"], ist)), anfang(probe), -treue)
            if bestes is None or rang < bestes[0]:
                bestes = (rang, probe)
            if not rang[0] and not rang[1]:
                break
            if rang[1]:
                print("  Anfang gestört, neuer Versuch:", rang[1], t["soll"][:40], flush=True)
        else:
            meldung = f"{round(treue * 100)} % Übereinstimmung, {luecke} Wörter am Stück anders\n Soll: {t['soll'][:200]}\n Ist:  {ist[:200]}"
            print("  verworfen:", meldung, flush=True)
    if bestes:
        os.replace(bestes[1], datei)
    for rest in glob.glob(f"{datei}.*.wav"):
        os.remove(rest)
    if not bestes:
        raise RuntimeError(f"Stück nicht sauber vertont: {meldung}")
    return datei


def reihenfolge(pfad):
    """Vorgezogene Aufträge zuerst, der zuletzt vorgezogene ganz vorn; danach nach Änderungszeit (scripts/vertonen.mjs)."""
    vorrang = f"/w/vorrang/{os.path.basename(pfad)[:-5]}"
    return (0, -os.path.getmtime(vorrang)) if os.path.exists(vorrang) else (1, os.path.getmtime(pfad))


def melde(name, teil, teile):
    """Was gerade gesprochen wird, für die Seite „Qualität, Vertonung“ (deploy/warteschlange)."""
    with open("/w/stand/neu.json", "w") as f:
        json.dump({"name": name, "teil": teil, "teile": teile}, f)
    os.replace("/w/stand/neu.json", "/w/stand/laeuft.json")


def vertone(a, name):
    stimme = a.get("stimme", "ryan")
    bereite_vor(stimme)
    pcm, kapitel, nummer, stuecke = b"", [], 0, []
    for i, t in enumerate(a["teile"]):
        melde(name, i + 1, len(a["teile"]))
        stuecke.append(spreche(t, stimme))
        with wave.open(stuecke[-1]) as w:
            ton = w.readframes(w.getnframes())
        if t["kapitel"] != nummer:
            nummer = t["kapitel"]
            kapitel.append(round(len(pcm) / 2 / RATE, 1))
        pcm += ton + bytes(int(t["pause"] * RATE) * 2)
        print(f"  {a['slug']} {i + 1}/{len(a['teile'])}", flush=True)
    name = f"{a['slug']}.{hashlib.sha256(pcm).hexdigest()[:8]}.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
                    "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-ar", str(RATE), "-codec:a", "libmp3lame", "-b:a", "64k",
                    "-metadata", f"title={a['titel']}", "-metadata", "artist=Elmars Weltgeschichte (KI-Stimme)",
                    f"/audio/{name}"], input=pcm, check=True)
    os.chmod(f"/audio/{name}", 0o644)  # nginx im Container der Website muss die Datei lesen dürfen
    return {"datei": name, "sekunden": round(len(pcm) / 2 / RATE), "text": a["kennung"], "stimme": stimme, "kapitel": kapitel}, stuecke


def schalte_frei(slug, eintrag, teile, stuecke):
    """Trägt die Aufnahme in /audio/live.json ein, damit die Website sie ohne neuen Build abspielt."""
    try:
        eintrag = {**eintrag, "absaetze": absatz_zeiten(teile, [messe(s) for s in stuecke])}
    except Exception as e:  # ohne Markierung ist besser als gar nicht
        print("  keine Absatzmarkierung:", e, flush=True)
    try:
        with open("/audio/live.json") as f:
            liste = json.load(f)
    except FileNotFoundError:
        liste = {}
    liste.setdefault(slug, {})[eintrag["stimme"]] = eintrag
    with open("/audio/live.neu", "w") as f:
        json.dump(liste, f, separators=(",", ":"))
    os.chmod("/audio/live.neu", 0o644)
    os.replace("/audio/live.neu", "/audio/live.json")  # nie halb geschrieben


# Nach jedem Artikel neu nachsehen: Währenddessen können Aufträge dazukommen.
while offen := sorted(glob.glob("/w/auftraege/*.json"), key=reihenfolge):
    pfad = offen[0]
    with open(pfad) as f:
        stand = f.read()
    a = json.loads(stand)
    print("beginne", pfad, flush=True)
    name = os.path.basename(pfad)[:-5]  # slug, bei weiteren Stimmen slug@stimme
    try:
        eintrag, stuecke = vertone(a, name)
        with open(f"/w/fertig/{name}.json", "w") as f:
            json.dump(eintrag, f)
        print("✓", name, eintrag["datei"], flush=True)
        try:
            schalte_frei(a["slug"], eintrag, a["teile"], stuecke)
        except Exception as e:  # die Aufnahme ist fertig; --holen trägt sie auch so ein
            print("  nicht freigeschaltet:", e, flush=True)
    except Exception as e:
        with open(f"/w/fehler/{name}.txt", "w") as f:
            f.write(str(e))
        print("✗", name, e, flush=True)
    with open(pfad) as f:
        if f.read() == stand:  # nicht löschen, wenn inzwischen eine neue Fassung kam
            os.remove(pfad)
            if os.path.exists(f"/w/vorrang/{name}"):
                os.remove(f"/w/vorrang/{name}")
if os.path.exists("/w/stand/laeuft.json"):
    os.remove("/w/stand/laeuft.json")
print("Alle Aufträge erledigt.", flush=True)
