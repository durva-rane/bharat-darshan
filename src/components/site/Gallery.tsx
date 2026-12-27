import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Photo as PhotoData } from "@/lib/photo";
import { cn } from "@/lib/utils";

import { Photo, PhotoCredit } from "./Photo";

/** Grid of photos that opens a keyboard-friendly lightbox. */
export function Gallery({
  photos,
  title,
  className,
}: {
  photos: PhotoData[];
  title: string;
  className?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 md:grid-cols-4", className)}>
        {photos.map((photo, i) => (
          <li key={photo.file} className={cn(i === 0 && "col-span-2 row-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-lg bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label={`Open photo ${i + 1} of ${photos.length}${photo.caption ? `: ${photo.caption}` : ""}`}
            >
              <Photo
                photo={photo}
                alt={photo.caption || `${title}, photo ${i + 1}`}
                sizes={
                  i === 0
                    ? "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                    : "(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw"
                }
                className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-background/70 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={index} onIndexChange={setIndex} title={title} />
    </>
  );
}

export function Lightbox({
  photos,
  index,
  onIndexChange,
  title,
}: {
  photos: PhotoData[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  title: string;
}) {
  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + photos.length) % photos.length);
    },
    [index, onIndexChange, photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const photo = index !== null ? photos[index] : null;

  return (
    <Dialog open={index !== null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent className="max-w-6xl border-border bg-background/95 p-3 sm:p-4">
        <DialogTitle className="sr-only">{title} gallery</DialogTitle>
        {photo && (
          <figure>
            <div className="relative aspect-[3/2] max-h-[75vh] w-full overflow-hidden rounded-md bg-black">
              <img
                src={photo.src}
                alt={photo.caption || title}
                className="absolute inset-0 size-full object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-background/70 backdrop-blur hover:text-primary"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-background/70 backdrop-blur hover:text-primary"
                    aria-label="Next photo"
                  >
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <DialogDescription className="text-foreground/85">
                {photo.caption || title}
                <span className="ml-2 text-muted-foreground">
                  {index! + 1} / {photos.length}
                </span>
              </DialogDescription>
              <PhotoCredit photo={photo} className="static max-w-full" />
            </figcaption>
          </figure>
        )}
      </DialogContent>
    </Dialog>
  );
}
