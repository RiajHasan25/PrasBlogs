import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Content Layer collection: Markdown and MDX posts share one validated schema.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(5),
    description: z.string().min(20),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Riaj Hasan Pranto"),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    cover: z.string().default("/images/blog-cover.svg"),
    coverAlt: z.string().default("Abstract editorial illustration for the article"),
    lang: z.enum(["en", "bn"]).default("en"),
    readingTime: z.number().optional()
  })
});

export const collections = { blog };
