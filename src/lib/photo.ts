// Types and helpers for Wikimedia Commons photos. Kept apart from src/content/media.ts, which
// carries the index of every photo, so that components showing one photo do not load them all.

export type Photo = {
  src: string;
  thumb: string;
  w: number;
  h: number;
  /** Commons file title, e.g. "File:Taj Mahal.jpg". */
  file: string;
  caption?: string;
  credit: string;
  license: string;
};

export type MediaEntry = Partial<Photo> & { lat?: number; lng?: number };

export function commonsUrl(file: string) {
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(file.replace(/ /g, "_"))}`;
}

/**
 * A srcset offering every standard Wikimedia thumbnail width the file has (250–1280 px), built
 * from the two stored URLs. Wikimedia only serves these widths, so no others are made up.
 */
export function photoSrcSet(photo: Photo): string {
  const widths = new Map<number, string>();
  const thumbStep = /\/500px-/.test(photo.thumb) ? 500 : 0;
  const srcStep = /\/1280px-/.test(photo.src) ? 1280 : 0;
  if (thumbStep) {
    for (const w of [250, 330, 500]) widths.set(w, photo.thumb.replace("/500px-", `/${w}px-`));
  } else {
    widths.set(Math.min(photo.w, 500), photo.thumb);
  }
  if (srcStep) {
    widths.set(960, photo.src.replace("/1280px-", "/960px-"));
    widths.set(1280, photo.src);
  } else {
    widths.set(Math.min(photo.w, 1280), photo.src);
  }
  return [...widths]
    .sort((a, b) => a[0] - b[0])
    .map(([w, url]) => `${url} ${w}w`)
    .join(", ");
}
