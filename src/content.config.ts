import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const experiences = defineCollection({
  loader: glob({
    base: "./src/experiences",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    technologies_icons: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    date: z.string().optional(),
  }),
});

export const collections = { experiences };
