import { defineCollection, reference } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const publications = defineCollection({
  loader: file("content/publications.json"),
  schema: z.object({
    kind: z.enum(["monograph", "article", "general"]),
    year: z.number().int(),
    title: z.string(),
    venue: z.string(),
    url: z.url().optional(),
  }),
});

const newsBase = {
  date: z.coerce.date(),
  title: z.string(),
  text: z.string(),
};

const news = defineCollection({
  loader: file("content/news.json"),
  schema: z.discriminatedUnion("kind", [
    z.object({
      ...newsBase,
      kind: z.literal("event"),
      location: z.string(),
      url: z.url().optional(),
    }),
    z.object({
      ...newsBase,
      kind: z.literal("interview"),
      url: z.url().optional(),
    }),
    z.object({
      ...newsBase,
      kind: z.literal("publication"),
      publication: reference("publications"),
    }),
    z.object({ ...newsBase, kind: z.literal("post"), story: z.string() }),
  ]),
});

export const collections = { publications, news };
