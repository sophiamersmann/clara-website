import { getCollection } from "astro:content";

export async function loadStories() {
  const stories = await getCollection("geschichten");
  return stories.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function linkLabel(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function isYouTube(url: string): boolean {
  const host = linkLabel(url);
  return host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be";
}
