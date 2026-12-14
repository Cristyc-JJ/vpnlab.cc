import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum(['pillar', 'review', 'scenario', 'tutorial', 'knowledge', 'troubleshooting']),
    categoryLabel: z.string(),
    platform: z.enum(['windows', 'macos', 'android', 'ios', 'all']).optional(),
    brandSlug: z.string().optional(),
    pubDate: z.string(),
    updatedDate: z.string(),
    keywords: z.array(z.string()),
    featured: z.boolean().default(false),
    isHowTo: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articles };
