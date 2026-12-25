/** Adresse eines Artikels: `slug` oder, im Themenordner, `<ordner>-<datei>`. `entry` ist der Pfad ab content/. */
export function adresse(entry: string, slug?: unknown): string {
  const teile = entry.replace(/\.md$/, '').split('/');
  const datei = teile.pop()!;
  const ordner = teile.slice(teile[0] === 'epochen' ? 2 : 1).at(-1);
  return String(slug || [ordner, datei].filter(Boolean).join('-'));
}
