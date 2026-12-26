import { existsSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { adresse } from './lib/adresse';
import { ARTEN, FARBEN, REGIONEN, THEMEN } from './lib/struktur';

/** Leere Felder aus der Vorlage ("" oder ohne Wert) gelten als nicht gesetzt. */
const optional = <T extends z.ZodType>(typ: T) => z.preprocess((wert) => (wert === '' || wert === null ? undefined : wert), typ.optional());
const jahr = optional(z.number().int().refine((j) => j !== 0, 'Ein Jahr 0 gibt es nicht'));

const vergeben = new Map<string, string>();

/** Doppelte oder ungültige Adressen brechen den Build ab. */
function generateId({ entry, base, data }: { entry: string; base: URL; data: Record<string, unknown> }): string {
  const id = adresse(entry, data.slug);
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
    // Kennzeichnet Meinungsartikel sichtbar über dem Text und in den Listen
    meinung: optional(z.boolean()),
    related: optional(z.array(z.string())),
    summary: z.string().default(''),
    topics: z.array(z.string()).default([]),
    themen: z.array(z.enum(THEMEN)).default([]),
    art: optional(z.enum(ARTEN)),
    von: jahr,
    bis: jahr,
    region: optional(z.array(z.enum(REGIONEN))),
    updated: optional(z.coerce.date()),
    // Startseite: Reihenfolge „Neueste“, Farbe und angezeigter Zeitraum
    erschienen: optional(z.coerce.date()),
    farbe: optional(z.enum(FARBEN)),
    zeit: optional(z.string()),
    // Reiter „Fragen“ und „Zeitachse“; `abschnitt` ist ein Stück einer Überschrift des Artikels
    fragen: optional(z.array(z.object({ frage: z.string().min(1), antwort: z.string().min(1), abschnitt: z.string().min(1) }))),
    stationen: optional(z.array(z.object({ jahr: z.number().int().refine((j) => j !== 0, 'Ein Jahr 0 gibt es nicht'), wann: z.string().min(1), titel: z.string().min(1), text: z.string().min(1), abschnitt: z.string().min(1) }))),
  }).refine((d) => d.von === undefined || d.bis === undefined || d.von <= d.bis, '`von` liegt nach `bis`')
    .refine((d) => d.status !== 'veroeffentlicht' || (d.themen.length > 0 && d.art !== undefined), 'Veröffentlichte Artikel brauchen `themen` und `art`'),
});

export const collections = { artikel };
