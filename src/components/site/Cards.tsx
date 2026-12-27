import { MapPin } from "lucide-react";

import { gemLabels } from "@/content/destinations";
import { photoFor } from "@/content/media";
import type { Destination } from "@/content/types";
import { kindLabels, type CatalogItem } from "@/lib/catalog";
import { categoryLabel, stateName, useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { AppLink } from "./AppLink";
import { Photo } from "./Photo";
import { FavouriteToggle } from "./SaveButtons";

export function DestinationCard({
  destination: d,
  className,
  showGem,
}: {
  destination: Destination;
  className?: string;
  showGem?: boolean;
}) {
  const locale = useLocale();
  return (
    <article
      className={cn(
        "group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg bg-card shadow-lift ring-1 ring-border transition-transform duration-300 focus-within:ring-2 focus-within:ring-primary hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <Photo
        photo={photoFor(d.wiki)}
        alt={d.name}
        fallbackLabel={d.name}
        className="-z-10 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-transparent" />
      <FavouriteToggle
        refId={`dest:${d.id}`}
        name={d.name}
        className="absolute top-3 right-3 z-10"
      />
      <div className="p-5">
        <p className="text-[11px] font-medium tracking-[0.22em] text-primary uppercase">
          {showGem && d.gem
            ? gemLabels[d.gem]
            : d.categories
                .map((c) => categoryLabel(c, locale))
                .slice(0, 2)
                .join(" · ")}
        </p>
        <h3 className="mt-1.5 font-display text-2xl leading-tight">
          <AppLink
            link={{ to: "/destinations/$id", params: { id: d.id } }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {d.name}
          </AppLink>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-foreground/75">
          <MapPin className="size-3" aria-hidden="true" />
          {stateName(d.stateId, locale)}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/85">{d.tagline}</p>
      </div>
    </article>
  );
}

/** A compact horizontal card for any catalog item (search results, journal lists). */
export function ItemRow({
  item,
  action,
  className,
}: {
  item: CatalogItem;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex items-center gap-4 rounded-lg border border-border bg-card/60 p-3 transition-colors focus-within:border-primary hover:border-primary/60",
        className,
      )}
    >
      <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
        <Photo photo={item.photo} alt="" sizes="64px" fallbackLabel={item.title.slice(0, 1)} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium tracking-[0.2em] text-primary uppercase">
          {kindLabels[item.kind]}
        </p>
        <AppLink
          link={item.link}
          className="block truncate font-display text-lg after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {item.title}
        </AppLink>
        <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
      </div>
      {action && <div className="relative z-10 shrink-0">{action}</div>}
    </div>
  );
}

/** A photo card for any catalog item. */
export function ItemCard({
  item,
  className,
  children,
}: {
  item: CatalogItem;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-transform duration-300 focus-within:ring-2 focus-within:ring-primary hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Photo
          photo={item.photo}
          alt={item.title}
          fallbackLabel={item.title}
          className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <FavouriteToggle
          refId={item.ref}
          name={item.title}
          className="absolute top-3 right-3 z-10"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-medium tracking-[0.22em] text-primary uppercase">
          {item.subtitle.split(" · ")[0]}
        </p>
        <h3 className="mt-1.5 font-display text-xl leading-snug">
          <AppLink
            link={item.link}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {item.title}
          </AppLink>
        </h3>
        {children && (
          <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
        )}
      </div>
    </article>
  );
}
