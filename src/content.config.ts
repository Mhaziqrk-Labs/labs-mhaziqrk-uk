import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const labs = defineCollection({
  loader: glob({ base: './src/content/labs', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().max(60).optional(),
    seoDescription: z.string().max(160).optional(),
    image: z.string().startsWith('/').optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    tags: z.array(z.string()),
    problemSummary: z.string().max(160),
    featured: z.boolean().default(false),
  }),
});

export const collections = { labs };
