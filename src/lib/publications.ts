import type { CollectionEntry } from "astro:content";

export type Publication = CollectionEntry<"publications">;
export type PublicationKind = Publication["data"]["kind"];

export const PUBLICATION_KINDS: Record<PublicationKind, { heading: string; order: number }> = {
  monograph: { heading: "Monographs", order: 0 },
  article: { heading: "Articles and chapters", order: 1 },
  general: { heading: "For a general audience", order: 2 },
};

export function groupPublications(items: Publication[]) {
  return (Object.keys(PUBLICATION_KINDS) as PublicationKind[])
    .sort((a, b) => PUBLICATION_KINDS[a].order - PUBLICATION_KINDS[b].order)
    .map((kind) => ({
      kind,
      heading: PUBLICATION_KINDS[kind].heading,
      items: items.filter((p) => p.data.kind === kind).sort((a, b) => b.data.year - a.data.year),
    }))
    .filter((group) => group.items.length > 0);
}
