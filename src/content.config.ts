import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

export const collections = {
  // The loader takes each post's id, and with it the URL, from `slug`.
  posts: defineCollection({
    loader: glob({ base: '_posts', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      metadesc: z.string(),
      published: z.boolean().default(true),
    }),
  }),
}
