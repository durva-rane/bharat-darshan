// Photo galleries are served by the server one place at a time, so the full list of every
// gallery (src/content/gallery.gen.ts, several hundred kilobytes) never ships to the browser.

import { createServerFn } from "@tanstack/react-start";

import type { Photo } from "@/lib/photo";
import { photoWalks } from "@/content/virtual";

async function loadGalleries() {
  return (await import("@/content/gallery.gen")).galleries;
}

const MAX_TITLE = 300;

/** The gallery for a Wikipedia title (empty when there is none). */
export const fetchGallery = createServerFn({ method: "GET" })
  .inputValidator((wiki: unknown) => {
    if (typeof wiki !== "string" || wiki.length === 0 || wiki.length > MAX_TITLE) {
      throw new Error("A Wikipedia title is required");
    }
    return wiki;
  })
  .handler(async ({ data }): Promise<Photo[]> => {
    const galleries = await loadGalleries();
    return Object.hasOwn(galleries, data) ? (galleries[data] ?? []) : [];
  });

/** For each photo walk, its destination id and the Commons files in its gallery. */
export const fetchWalkGalleryFiles = createServerFn({ method: "GET" }).handler(async () => {
  const [galleries, { destinationById }] = await Promise.all([
    loadGalleries(),
    import("@/content/destinations"),
  ]);
  const files: Record<string, string[]> = {};
  for (const id of photoWalks) {
    const d = destinationById.get(id);
    if (d) files[id] = (galleries[d.wiki] ?? []).map((p) => p.file);
  }
  return files;
});

/** The gallery, or an empty one when it can't be fetched, so a place page never fails over it. */
export const galleryOrNone = (wiki: string): Promise<Photo[]> =>
  fetchGallery({ data: wiki }).catch(() => []);
