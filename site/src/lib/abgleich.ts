// Zahlen bleiben außen vor, der Prüfer schreibt sie uneinheitlich.
const worte = (s: string) => s.toLowerCase().match(/\p{L}+/gu) ?? [];

/**
 * Vergleicht Text und Mitschrift wortweise. `treue` ist der Anteil gemeinsamer Wörter in richtiger
 * Reihenfolge, `luecke` die längste Folge fehlender oder fremder Wörter. Nur die Lücke verrät in
 * langen Abschnitten einen ausgelassenen Satz oder eine mitgelesene Regieanweisung.
 */
export function abgleich(soll: string, ist: string): { treue: number; luecke: number } {
  const a = worte(soll), b = worte(ist);
  const n = a.length, m = b.length;
  if (!n) return { treue: 1, luecke: m };
  const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  let i = 0, j = 0, vonI = 0, vonJ = 0, luecke = 0;
  const pruefe = () => { luecke = Math.max(luecke, i - vonI, j - vonJ); };
  while (i < n && j < m) {
    if (a[i] === b[j]) { pruefe(); vonI = ++i; vonJ = ++j; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
  }
  i = n; j = m; pruefe();
  return { treue: (2 * t[0][0]) / (n + m), luecke };
}
