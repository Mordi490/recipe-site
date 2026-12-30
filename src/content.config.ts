import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const oppskrifter = defineCollection({
  loader: glob({
    // Astro now includes filenames with colons; keep unreviewed recipes unpublished.
    pattern: ["**/*.md", "!**/CONF:*.md", "!**/FIXME:*.md"],
    base: "./src/content/oppskrifter",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tags: z.array(z.string()),
      tattFra: z.string().optional(),
      ingredienser: z.array(z.string()),
      images: image().array().optional(),
      draft: z.boolean().optional(),
    }),
});

export const collections = { oppskrifter };
