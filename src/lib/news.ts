import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type NewsItem = CollectionEntry<"news">;
export type NewsKind = NewsItem["data"]["kind"];

export const NEWS_KINDS: Record<NewsKind, { label: string }> = {
  conference: { label: "Conference" },
  "public-event": { label: "Public event" },
  publication: { label: "New publication" },
  interview: { label: "Interview" },
  announcement: { label: "Announcement" },
  post: { label: "New post" },
};

export async function loadNews(): Promise<NewsItem[]> {
  const items = await getCollection("news");
  for (const item of items) {
    // Astro only logs a dangling reference, so a missing target would not fail the build.
    const { data } = item;
    if (data.kind === "publication" && !(await getEntry(data.publication))) {
      throw new Error(`content/news.json: "${item.id}" references a missing publication "${data.publication.id}"`);
    }
    if (data.kind === "post" && !(await getEntry(data.story))) {
      throw new Error(`content/news.json: "${item.id}" references a missing story "${data.story.id}"`);
    }
  }
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function newsLink({ data }: NewsItem): string | undefined {
  switch (data.kind) {
    case "post":
      return `/queere-geschichten/${data.story.id}`;
    case "publication":
      return `/publications#${data.publication.id}`;
    case "conference":
    case "public-event":
    case "interview":
    case "announcement":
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

/** The item's date as YYYY-MM-DD. News dates are stored as UTC midnight. */
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** Today and later count as upcoming, judged when the site is built. */
export const isUpcoming = (date: Date, today = new Date()) => isoDay(date) >= isoDay(today);

export function groupByYear(items: NewsItem[]): { year: number; items: NewsItem[] }[] {
  const groups: { year: number; items: NewsItem[] }[] = [];
  for (const item of items) {
    const year = item.data.date.getUTCFullYear();
    const last = groups.at(-1);
    if (last?.year === year) last.items.push(item);
    else groups.push({ year, items: [item] });
  }
  return groups;
}
