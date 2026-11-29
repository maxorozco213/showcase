import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { accentColors } from "@/lib/accents";

/**
 * One MDX file per project in src/content/projects/. The file name is the
 * project's id and URL slug (/projects/{id}). Files starting with "_" are
 * ignored, which keeps _template.mdx out of the site.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    /** Short summary shown on the card. */
    description: z.string(),
    /** Filter tabs on the home page; a project can appear under several. */
    categories: z.array(z.string()).min(1),
    imageUrl: z.string().optional(),
    liveUrl: z.url().optional(),
    repoUrl: z.url().optional(),
    techStack: z.array(z.string()),
    accentColor: z.enum(accentColors),
    featured: z.boolean().default(false),
    sortOrder: z.number(),
  }),
});

export const collections = { projects };
