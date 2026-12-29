/** Aufnahmen, die der Server seit dem letzten Build fertig hat (scripts/tts/arbeiter.py): je Artikel und Stimme. */
export interface Aufnahme { stimme: string; datei: string; sekunden: number; text: string; kapitel?: number[]; absaetze?: number[] }

export async function liveAufnahmen(): Promise<Record<string, Record<string, Aufnahme>>> {
  try {
    const antwort = await fetch('/audio/live.json', { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    return antwort.ok ? await antwort.json() : {};
  } catch {
    return {}; // dann gilt der Stand des Builds
  }
}
