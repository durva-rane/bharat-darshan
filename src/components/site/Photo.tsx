import { ImageOff } from "lucide-react";
import { useState } from "react";

import { commonsUrl, photoSrcSet, type Photo as PhotoData } from "@/lib/photo";
import { cn } from "@/lib/utils";

type Props = {
  photo?: PhotoData | undefined;
  alt: string;
  className?: string | undefined;
  /** Use the larger file, for heroes and lightboxes. */
  large?: boolean | undefined;
  /** Show the photographer credit in a corner. */
  credit?: boolean;
  eager?: boolean | undefined;
  /**
   * How wide the photo is shown, as an `<img sizes>` value, when it isn't a grid card (for
   * example "64px" for an avatar). Lets the browser pick a small file for a small image.
   */
  sizes?: string | undefined;
  /** Text shown on the fallback panel when there is no photo. */
  fallbackLabel?: string | undefined;
};

/**
 * A Wikimedia Commons photo with a designed fallback when the file is missing or fails to load.
 * Fills its positioned parent.
 */
/** Card grids: a third of the page on desktop, half on tablets, full width on phones. */
const CARD_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function Photo({
  photo,
  alt,
  className,
  large,
  credit,
  eager,
  fallbackLabel,
  sizes,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_30%_20%,var(--color-secondary),var(--color-card)_70%)] text-muted-foreground",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <span className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="relative px-4 text-center font-display text-2xl text-foreground/80">
            {fallbackLabel}
          </span>
        ) : (
          <ImageOff className="relative size-6" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <>
      <img
        src={large ? photo.src : photo.thumb}
        srcSet={photoSrcSet(photo)}
        // "auto" (lazy images only) uses the laid-out width where supported; the rest is the
        // fallback for other browsers.
        sizes={(eager ? "" : "auto, ") + (sizes ?? (large ? "100vw" : CARD_SIZES))}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        onError={() => setFailed(true)}
        className={cn("absolute inset-0 size-full object-cover", className)}
      />
      {credit && <PhotoCredit photo={photo} className="absolute right-2 bottom-2" />}
    </>
  );
}

export function PhotoCredit({ photo, className }: { photo: PhotoData; className?: string }) {
  return (
    <a
      href={commonsUrl(photo.file)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "z-10 max-w-[70%] truncate rounded bg-background/70 px-2 py-0.5 text-[10px] text-foreground/80 backdrop-blur hover:text-primary",
        className,
      )}
      title={`Photo: ${photo.credit}, ${photo.license}, via Wikimedia Commons`}
    >
      Photo: {photo.credit} · {photo.license}
    </a>
  );
}
