import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type NewsItem = CollectionEntry<"news">;
export type NewsKind = NewsItem["data"]["kind"];

export const NEWS_KINDS: Record<NewsKind, { label: string }> = {
  event: { label: "Event" },
  publication: { label: "New publication" },
  interview: { label: "Interview" },
  post: { label: "New post" },
};

export async function loadNews(): Promise<NewsItem[]> {
  const items = await getCollection("news");
  for (const item of items) {
    // Astro only logs a dangling reference, so a missing target would not fail the build.
    if (item.data.kind === "publication" && !(await getEntry(item.data.publication))) {
      throw new Error(`content/news.json: "${item.id}" references a missing publication "${item.data.publication.id}"`);
    }
  }
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function newsLink({ data }: NewsItem): string | undefined {
  switch (data.kind) {
    case "post":
      return `/queere-geschichten/${data.story}`;
    case "publication":
      return `/publications#${data.publication.id}`;
    case "event":
    case "interview":
      return data.url;
    default: {
      const unreachable: never = data;
      return unreachable;
    }
  }
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDate = (date: Date) => dateFormat.format(date);
