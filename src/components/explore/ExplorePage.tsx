import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { useMemo } from "react";

import { DestinationCard } from "@/components/site/Cards";
import { IndiaMap, type MapPin } from "@/components/site/IndiaMap";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Input } from "@/components/ui/input";
import { categoryLabels, destinations } from "@/content/destinations";
import { exploreText } from "@/content/hindi";
import { photoFor } from "@/content/media";
import { regions, stateById, states } from "@/content/states";
import { destinationCoords } from "@/lib/geo";
import { EXPLORE_CATEGORIES as CATEGORIES, type ExploreSearch } from "@/lib/explore-search";
import { categoryLabel, regionLabel, stateName, useLocale } from "@/lib/i18n";
import { normalise } from "@/lib/search";

/**
 * The explore page, in English (/explore) or Hindi (/hi/explore). Each route passes its own
 * search params and a way to change them.
 */
export function ExplorePage({
  search,
  setSearch,
  clearSearch,
}: {
  search: ExploreSearch;
  setSearch: (patch: Partial<ExploreSearch>) => void;
  clearSearch: () => void;
}) {
  const { q = "", cat, region } = search;
  const navigate = useNavigate();
  const locale = useLocale();
  const t = exploreText[locale];

  const filtered = useMemo(() => {
    const terms = normalise(q).split(/\s+/).filter(Boolean);
    return destinations.filter((d) => {
      if (cat && !d.categories.includes(cat)) return false;
      const state = stateById.get(d.stateId);
      if (region && state?.region !== region) return false;
      if (terms.length === 0) return true;
      // Hindi state and category names are searchable too, whichever language the page is in.
      const hay = normalise(
        `${d.name} ${state?.name} ${stateName(d.stateId, "hi")} ${d.tagline} ${d.categories
          .map((c) => `${categoryLabels[c]} ${categoryLabel(c, "hi")}`)
          .join(" ")}`,
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [q, cat, region]);

  const counts = useMemo(() => {
    const byState: Record<string, number> = {};
    for (const d of filtered) byState[d.stateId] = (byState[d.stateId] ?? 0) + 1;
    return byState;
  }, [filtered]);

  const intensity = useMemo(() => {
    const out: Record<string, number> = {};
    for (const [id, n] of Object.entries(counts)) out[id] = n >= 6 ? 3 : n >= 3 ? 2 : 1;
    return out;
  }, [counts]);

  const pins: MapPin[] = filtered.map((d) => ({
    id: d.id,
    ...destinationCoords(d),
    label: `${d.name}, ${stateName(d.stateId, locale)}`,
    link: { to: "/destinations/$id", params: { id: d.id } },
    emphasis: Boolean(cat),
  }));

  const catCounts = useMemo(
    () =>
      Object.fromEntries(
        CATEGORIES.map((c) => [c, destinations.filter((d) => d.categories.includes(c)).length]),
      ),
    [],
  );

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        text={t.text}
        crumbs={[{ label: t.eyebrow }]}
      />
      <Container className="py-12 md:py-16">
        <div className="grid gap-6">
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={q}
              onChange={(e) => setSearch({ q: e.target.value || undefined })}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchLabel}
              className="h-12 rounded-full pr-12 pl-11 text-base"
            />
            {q && (
              <button
                type="button"
                onClick={() => setSearch({ q: undefined })}
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-secondary"
                aria-label={t.clearSearch}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <FilterChips
            label={t.filterCategory}
            options={CATEGORIES.map((c) => ({
              value: c,
              label: categoryLabel(c, locale),
              count: catCounts[c],
            }))}
            value={cat ?? null}
            onChange={(v) => setSearch({ cat: v ?? undefined })}
            allLabel={t.allCategories}
          />
          <FilterChips
            label={t.filterRegion}
            options={regions.map((r) => ({ value: r, label: regionLabel(r, locale) }))}
            value={(region as (typeof regions)[number]) ?? null}
            onChange={(v) => setSearch({ region: v ?? undefined })}
            allLabel={t.allRegions}
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
          <div className="rounded-xl border border-border bg-card/40 p-4 md:p-8 lg:sticky lg:top-24">
            <IndiaMap
              label={t.mapLabel}
              intensity={intensity}
              pins={pins}
              onSelect={(id) => navigate({ to: "/explore/$stateId", params: { stateId: id } })}
              describe={(id) => {
                const n = counts[id] ?? 0;
                return n
                  ? `${t.places(n)}${cat ? ` · ${categoryLabel(cat, locale)}` : ""}`
                  : t.openStatePage;
              }}
            />
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded-sm" style={{ background: "var(--map-3)" }} />{" "}
                {t.legendMost}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded-sm" style={{ background: "var(--map-2)" }} /> 3–5
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded-sm" style={{ background: "var(--map-1)" }} /> 1–2
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-foreground" /> {t.legendDot}
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {t.summary(
                filtered.length,
                cat && categoryLabel(cat, locale),
                region && regionLabel(region, locale),
                q || undefined,
              )}
            </p>
            {filtered.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title={t.emptyTitle}
                  text={t.emptyText}
                  action={
                    <div className="flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary"
                        onClick={clearSearch}
                      >
                        {t.clearFilters}
                      </button>
                      <Link
                        to="/search"
                        search={{ q }}
                        className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
                      >
                        {t.searchEverything}
                      </Link>
                    </div>
                  }
                />
              </div>
            ) : (
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {filtered.map((d) => (
                  <li key={d.id}>
                    <DestinationCard destination={d} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <section aria-labelledby="all-states" className="mt-24">
          <h2 id="all-states" className="font-display text-3xl md:text-4xl">
            {t.browseByState}
          </h2>
          {regions.map((r) => (
            <div key={r} className="mt-8">
              <h3 className="text-xs font-medium tracking-[0.28em] text-primary uppercase">
                {regionLabel(r, locale)}
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {states
                  .filter((s) => s.region === r)
                  .map((s) => {
                    const lead = destinations.find((d) => d.stateId === s.id);
                    const thumb = lead ? photoFor(lead.wiki)?.thumb : undefined;
                    return (
                      <li key={s.id}>
                        <Link
                          to="/explore/$stateId"
                          params={{ stateId: s.id }}
                          className="group flex items-center gap-3 rounded-lg border border-border p-2 hover:border-primary"
                        >
                          <span className="relative size-10 shrink-0 overflow-hidden rounded">
                            {thumb ? (
                              <img
                                src={thumb}
                                alt=""
                                loading="lazy"
                                className="size-full object-cover"
                              />
                            ) : (
                              <span className="jaali-pattern absolute inset-0 bg-secondary" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-sm group-hover:text-primary">
                            {stateName(s.id, locale)}
                          </span>
                          <ArrowRight
                            className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </section>
      </Container>
    </>
  );
}
