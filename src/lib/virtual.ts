import { destinationById } from "@/content/destinations";
import { photoFor, type Photo } from "@/content/media";
import type { Destination } from "@/content/types";
import { photoWalks } from "@/content/virtual";

export type WalkSlide = { photo: Photo; text: string | undefined };

/** The lead photo followed by the gallery, without repeats. */
export function placePhotos(d: Destination, gallery: Photo[]): Photo[] {
  const lead = photoFor(d.wiki);
  const seen = new Set<string>();
  return [...(lead ? [lead] : []), ...gallery].filter((p) => {
    if (seen.has(p.file)) return false;
    seen.add(p.file);
    return true;
  });
}

/** Ordinary photos of a place, paired in order with what the guide says about it. */
export function photoWalk(d: Destination, gallery: Photo[]): WalkSlide[] {
  const narration = [
    d.description,
    d.heritage?.history,
    d.heritage?.architecture,
    ...(d.heritage?.facts ?? []),
    d.tip,
  ].filter((t): t is string => Boolean(t));
  return placePhotos(d, gallery).map((photo, i) => ({
    photo,
    text: narration[i] ?? (photo.caption || undefined),
  }));
}

/**
 * Photo walks with at least three photos, with their photo count. `galleryFiles` maps each walk's
 * destination id to the Commons files in its gallery (from fetchWalkGalleryFiles).
 */
export function availableWalks(
  galleryFiles: Record<string, string[]>,
): { destination: Destination; photos: number }[] {
  return photoWalks.flatMap((id) => {
    const d = destinationById.get(id);
    if (!d) return [];
    const lead = photoFor(d.wiki);
    const files = new Set([...(lead ? [lead.file] : []), ...(galleryFiles[id] ?? [])]);
    return files.size >= 3 ? [{ destination: d, photos: files.size }] : [];
  });
}
