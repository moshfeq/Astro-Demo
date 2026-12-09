import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in src/content/blog/<slug>/index.md with their images alongside.
 * The folder name becomes the URL: /blog/<slug>.
 */
const blog = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Meta description (SEO). */
      description: z.string(),
      /** Short intro shown under the title and on blog cards. */
      summary: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image(),
      coverAlt: z.string(),
      category: z.string().optional(),
      author: z.object({
        name: z.string(),
        image: image(),
        /** Job title, e.g. "Social Media & Community Expert". */
        role: z.string().optional(),
        bio: z.string().optional(),
      }),
      /** Original URL when the post is republished from elsewhere. */
      source: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
