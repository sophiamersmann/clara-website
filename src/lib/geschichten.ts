import { getCollection } from "astro:content";

export async function loadStories() {
  const stories = await getCollection("geschichten");
  return stories.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function readingMinutes(body: string): number {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function linkLabel(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}
