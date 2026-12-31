import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { blankAsMissing } from "./lib/schema";

const publications = defineCollection({
  loader: file("content/publications.json"),
  schema: z.object({
    kind: z.enum(["monograph", "edited-volume-contributor", "edited-volume-editor", "peer-reviewed-article", "article", "review", "blog-post"]),
    status: blankAsMissing(z.enum(["published", "in press", "under review", "submitted"]).default("published")),
    year: blankAsMissing(z.number().int().optional()),
    title: z.string(),
    venue: z.string(),
    url: blankAsMissing(z.url().optional()),
  }).refine((p) => p.status !== "published" || p.year !== undefined, { message: "a published entry needs a year", path: ["year"] }),
});

const geschichten = defineCollection({
  loader: glob({ pattern: "*.md", base: "content/geschichten" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    link: blankAsMissing(z.url().optional()),
    image: blankAsMissing(z.string().optional()),
  }),
});

const newsBase = {
  date: z.coerce.date(),
  title: z.string(),
  text: z.string(),
  image: blankAsMissing(z.string().optional()),
  imageAlt: blankAsMissing(z.string().optional()),
};

const eventFields = {
  location: z.string().min(1),
  url: blankAsMissing(z.url().optional()),
};

const news = defineCollection({
  loader: file("content/news.json"),
  schema: z.discriminatedUnion("kind", [
    z.object({ ...newsBase, ...eventFields, kind: z.literal("conference") }),
    z.object({ ...newsBase, ...eventFields, kind: z.literal("public-event") }),
    z.object({
      ...newsBase,
      kind: z.literal("interview"),
      url: blankAsMissing(z.url().optional()),
    }),
    z.object({
      ...newsBase,
      kind: z.literal("announcement"),
      url: blankAsMissing(z.url().optional()),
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
