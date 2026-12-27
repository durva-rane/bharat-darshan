import type { MediaEntry, Photo } from "@/lib/photo";

import { media } from "./media.gen";

export type { MediaEntry, Photo } from "@/lib/photo";

/** Lead photo for a Wikipedia article title, if one was found at build time. */
export function photoFor(wiki: string): Photo | undefined {
  const entry = media[wiki];
  if (!entry?.src || !entry.thumb || !entry.file) return undefined;
  return entry as Photo;
}

export function coordsFor(wiki: string): { lat: number; lng: number } | undefined {
  const entry = media[wiki];
  return entry?.lat != null && entry.lng != null ? { lat: entry.lat, lng: entry.lng } : undefined;
}
