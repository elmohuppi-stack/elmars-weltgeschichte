// Alle veröffentlichten Artikel als eine Datei für den MCP-Server (deploy/mcp/dienst.py).
// Enthält nur, was auch auf der Website steht: keine Entwürfe, keine internen Abschnitte.
import type { APIRoute } from 'astro';
import { alleFamilien, artikelLink, istFertig, istKurzfassung } from '../lib/artikel';
import { BIOGRAFIEN } from '../lib/biografien';
import { sichtbaresMarkdown } from '../lib/text';

export const GET: APIRoute = async ({ site }) => {
  const adresse = (pfad: string) => new URL(pfad, site).href;
  const artikel = (await alleFamilien()).flatMap((familie) => {
    const fertige = familie.artikel.concat(familie.uebersicht ?? []).filter(istFertig);
    // Eine Kurzfassung neben der langen würde nur doppelte Treffer liefern; sie wird bei der langen genannt.
    const langZu = (kurz: (typeof fertige)[number]) => fertige.find((a) => !istKurzfassung(a) && !a.data.perspective && a.data.edition === 'lang' && istKurzfassung(kurz));
    return fertige.filter((a) => !langZu(a)).map((a) => {
      const kurz = fertige.find((k) => langZu(k) === a);
      return {
        slug: a.id,
        titel: a.data.title,
        url: adresse(artikelLink(a)),
        kurzfassung: kurz && adresse(artikelLink(kurz)),
        zusammenfassung: a.data.summary,
        themen: a.data.themen,
        schlagworte: a.data.topics,
        region: a.data.region ?? [],
        von: a.data.von,
        bis: a.data.bis,
        meinung: a.data.meinung || undefined,
        // Dieselbe Auswahl wie auf der Seite /biografien/ (lib/biografienliste.ts).
        biografie: (!a.data.perspective && BIOGRAFIEN.some((b) => b.topic === familie.id)) || undefined,
        text: sichtbaresMarkdown(a.body ?? '').replace(/^!\[.*$/gm, '').replace(/\n{3,}/g, '\n\n').trim(),
      };
    });
  });
  return new Response(JSON.stringify(artikel), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
