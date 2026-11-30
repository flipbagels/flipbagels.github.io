import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { image } from 'astro:assets';

const blog = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        authors: z.array(z.string()).optional(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: image().optional(), 
    }),
});

const research = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
    schema: z.object({
        title: z.string(),
        authors: z.array(z.string()),
        publication: z.string(),
        url: z.string(),
        date: z.coerce.date(),
    }),
});

export const collections = { blog, research };
