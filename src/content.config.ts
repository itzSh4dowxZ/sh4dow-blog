import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string().trim().min(1),
  date: z.iso.date(),
  category: z.string().trim().min(1),
  difficulty: z.enum(['Inicial', 'Intermedia', 'Avanzada']),
  tags: z.array(z.string().trim().min(1)).min(1),
  description: z.string().trim().min(1),
  status: z.literal('publicado'),
  example: z.boolean().default(false),
}).strict();

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/articles' }),
    schema,
  }),
  writeups: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/writeups/retired' }),
    schema,
  }),
};
