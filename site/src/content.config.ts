import { existsSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { REGIONEN } from './lib/struktur';

/** Leere Felder aus der Vorlage ("" oder ohne Wert) gelten als nicht gesetzt. */
const optional = <T extends z.ZodType>(typ: T) => z.preprocess((wert) => (wert === '' || wert === null ? undefined : wert), typ.optional());
const jahr = optional(z.number().int().refine((j) => j !== 0, 'Ein Jahr 0 gibt es nicht'));

const vergeben = new Map<string, string>();

/** Adresse des Artikels: `slug` oder, im Themenordner, `<ordner>-<datei>`. Doppelte brechen den Build ab. */
function generateId({ entry, base, data }: { entry: string; base: URL; data: Record<string, unknown> }): string {
  const teile = entry.replace(/\.md$/, '').split('/');
  const datei = teile.pop()!;
  const ordner = teile.slice(teile[0] === 'epochen' ? 2 : 1).at(-1);
  const id = String(data.slug || [ordner, datei].filter(Boolean).join('-'));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`Ungültiger slug "${id}" in ${entry}: nur a-z, 0-9 und Bindestriche`);
  const andere = vergeben.get(id);
  if (andere && andere !== entry && existsSync(new URL(encodeURI(andere), base))) throw new Error(`Doppelter slug "${id}": ${andere} und ${entry}`);
  vergeben.set(id, entry);
  return id;
}

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../content', generateId }),
  schema: z.object({
    title: z.string().min(1),
    // Statuswerte, Fassungen und Themen-ID wie in EDITORIAL_PLAN.md
    status: z.enum(['idee', 'entwurf', 'in-pruefung', 'veroeffentlicht']),
    topic: optional(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'nur a-z, 0-9 und Bindestriche')),
    edition: optional(z.enum(['kurz', 'lang'])),
    perspective: optional(z.string()),
    related: optional(z.array(z.string())),
    summary: z.string().default(''),
    topics: z.array(z.string()).default([]),
    von: jahr,
    bis: jahr,
    region: optional(z.array(z.enum(REGIONEN))),
    updated: optional(z.coerce.date()),
    // Dateiname unter /audio/, sobald der Artikel vertont ist
    audio: optional(z.string()),
  }).refine((d) => d.von === undefined || d.bis === undefined || d.von <= d.bis, '`von` liegt nach `bis`'),
});

export const collections = { artikel };
