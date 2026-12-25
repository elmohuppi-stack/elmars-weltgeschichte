import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../content' }),
  schema: z.object({
    title: z.string().min(1),
    // Astro verwendet `slug` aus dem Frontmatter als id des Eintrags.
    slug: z.string().optional(),
    // Statuswerte und Fassungen wie in EDITORIAL_PLAN.md
    status: z.enum(['idee', 'entwurf', 'in-pruefung', 'veroeffentlicht']),
    topic: z.string().optional(),
    edition: z.enum(['kurz', 'lang']).optional(),
    perspective: z.string().optional(),
    summary: z.string().default(''),
    epoch: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
    // Dateiname unter /audio/, sobald der Artikel vertont ist
    audio: z.string().optional(),
  }),
});

export const collections = { artikel };
