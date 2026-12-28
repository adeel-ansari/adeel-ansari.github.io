import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
    walkthrough: defineCollection({
        loader: glob({ pattern: '*.mdx', base: './src/content/walkthrough' }),
        schema: z.object({ title: z.string(), description: z.string() }),
    }),
};
