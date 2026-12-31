import type { CollectionEntry } from "astro:content";

export type Publication = CollectionEntry<"publications">;
export type PublicationKind = Publication["data"]["kind"];
export type PublicationStatus = Publication["data"]["status"];

export const PUBLICATION_KINDS: Record<PublicationKind, { label: string; order: number }> = {
  book: { label: "Book", order: 0 },
  article: { label: "Article", order: 1 },
  review: { label: "Review", order: 2 },
  general: { label: "General audience", order: 3 },
};

export const PUBLICATION_STATUSES: Record<PublicationStatus, { label: string; order: number }> = {
  submitted: { label: "Submitted", order: 0 },
  "under review": { label: "Under review", order: 1 },
  "in press": { label: "In press", order: 2 },
  published: { label: "Published", order: 3 },
};

function byStatusThenKind(a: Publication, b: Publication): number {
  const status = PUBLICATION_STATUSES[a.data.status].order - PUBLICATION_STATUSES[b.data.status].order;
  return status || PUBLICATION_KINDS[a.data.kind].order - PUBLICATION_KINDS[b.data.kind].order;
}

/** Newest year first. Work without a year is left out until it has one. */
export function groupByYear(items: Publication[]): { year: number; items: Publication[] }[] {
  const years = [...new Set(items.flatMap((p) => p.data.year ?? []))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    items: items.filter((p) => p.data.year === year).sort(byStatusThenKind),
  }));
}
