import type { CollectionEntry } from "astro:content";

export type Publication = CollectionEntry<"publications">;
export type PublicationKind = Publication["data"]["kind"];
export type PublicationStatus = Publication["data"]["status"];

export const PUBLICATION_KINDS: Record<PublicationKind, { heading: string; order: number }> = {
  book: { heading: "Books and edited volumes", order: 0 },
  article: { heading: "Articles and chapters", order: 1 },
  review: { heading: "Reviews and reports", order: 2 },
  general: { heading: "For a general audience", order: 3 },
};

export const PUBLICATION_STATUSES: Record<PublicationStatus, { label: string; order: number }> = {
  submitted: { label: "Submitted", order: 0 },
  "under review": { label: "Under review", order: 1 },
  "in press": { label: "In press", order: 2 },
  published: { label: "Published", order: 3 },
};

function byStatusThenYear(a: Publication, b: Publication): number {
  const status = PUBLICATION_STATUSES[a.data.status].order - PUBLICATION_STATUSES[b.data.status].order;
  return status || (b.data.year ?? Infinity) - (a.data.year ?? Infinity);
}

export function groupPublications(items: Publication[]) {
  return (Object.keys(PUBLICATION_KINDS) as PublicationKind[])
    .sort((a, b) => PUBLICATION_KINDS[a].order - PUBLICATION_KINDS[b].order)
    .map((kind) => ({
      kind,
      heading: PUBLICATION_KINDS[kind].heading,
      items: items.filter((p) => p.data.kind === kind).sort(byStatusThenYear),
    }))
    .filter((group) => group.items.length > 0);
}
