import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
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

const geschichten = defineCollection({
  loader: glob({ pattern: "*.md", base: "content/geschichten" }),
  schema: z.object({
    title: z.string(),
    place: z.string(),
    era: z.coerce.string(),
    date: z.coerce.date(),
    teaser: z.string(),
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
    z.object({ ...newsBase, kind: z.literal("post"), story: reference("geschichten") }),
  ]),
});

export const collections = { publications, geschichten, news };
