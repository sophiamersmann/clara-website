import { getCollection, getEntry } from "astro:content";

export async function loadNews() {
  const items = await getCollection("news");
  for (const item of items) {
    // Astro only logs a dangling reference, so a missing target would not fail the build.
    if (item.data.kind === "publication" && !(await getEntry(item.data.publication))) {
      throw new Error(`content/news.json: "${item.id}" references a missing publication "${item.data.publication.id}"`);
    }
  }
  return items;
}
