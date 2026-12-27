import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Compass, Search } from "lucide-react";
import { useMemo } from "react";

import { AppLink } from "@/components/site/AppLink";
import { IndiaMap } from "@/components/site/IndiaMap";
import { Container, EmptyState, FilterChips } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { FavouriteToggle } from "@/components/site/SaveButtons";
import { Input } from "@/components/ui/input";
import { hiddenGems } from "@/content/destinations";
import { gemLabels, seasonLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import type { GemType } from "@/content/types";
import { destinationCoords } from "@/lib/geo";
import { normalise } from "@/lib/search";

const TYPES = Object.keys(gemLabels) as GemType[];
type GemSearch = { type?: GemType | undefined; q?: string | undefined };

export const Route = createFileRoute("/hidden-gems")({
  validateSearch: (s: Record<string, unknown>): GemSearch => ({
    type: TYPES.includes(s["type"] as GemType) ? (s["type"] as GemType) : undefined,
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
  }),
  head: () => ({
    meta: [
      {
        title:
          "Hidden gems of India — offbeat villages, waterfalls and forgotten history | Bharat Darshan",
      },
      {
        name: "description",
        content:
          "Lesser-known destinations across India: living root bridges, crater lakes, river islands, Himalayan valleys and quiet heritage towns.",
      },
    ],
  }),
  component: HiddenGemsPage,
});

function HiddenGemsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const set = (patch: Partial<GemSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  const gems = useMemo(() => {
    const terms = normalise(search.q ?? "")
      .split(/\s+/)
      .filter(Boolean);
    return hiddenGems.filter((d) => {
      if (search.type && d.gem !== search.type) return false;
      const hay = normalise(
        `${d.name} ${stateById.get(d.stateId)?.name} ${d.tagline} ${gemLabels[d.gem!]}`,
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [search.type, search.q]);

  return (
    <>
      <header className="relative isolate overflow-hidden bg-paper pt-28 pb-16 text-ink md:pt-36">
        <span className="jaali-pattern absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
        <Container>
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.32em] text-vermilion uppercase">
            <Compass className="size-4" aria-hidden="true" /> Hidden gems of India
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] text-balance md:text-7xl">
            The places between the famous ones
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Bridges grown from living roots, a lake inside a meteor crater, a river island of mask
            makers. {hiddenGems.length} lesser-known places, picked for what mainstream itineraries
            miss. Travel lightly: many are fragile and small.
          </p>
        </Container>
      </header>

      <Container className="py-12">
        <div className="grid gap-4">
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={search.q ?? ""}
              onChange={(e) => set({ q: e.target.value || undefined })}
              placeholder="Search gems by name or state…"
              aria-label="Search hidden gems"
              className="h-12 rounded-full pl-11"
            />
          </div>
          <FilterChips
            label="Type of hidden gem"
            options={TYPES.map((t) => ({
              value: t,
              label: gemLabels[t],
              count: hiddenGems.filter((g) => g.gem === t).length,
            }))}
            value={search.type ?? null}
            onChange={(v) => set({ type: v ?? undefined })}
            allLabel="All gems"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start">
          <div className="rounded-xl border border-border bg-card/40 p-4 lg:sticky lg:top-24">
            <IndiaMap
              label="Map of hidden gems. Choose a state to open its page."
              onSelect={(id) => navigate({ to: "/explore/$stateId", params: { stateId: id } })}
              intensity={Object.fromEntries(gems.map((g) => [g.stateId, 1]))}
              pins={gems.map((g) => ({
                id: g.id,
                ...destinationCoords(g),
                label: g.name,
                link: { to: "/destinations/$id", params: { id: g.id } },
                emphasis: true,
              }))}
              describe={(id) => {
                const n = gems.filter((g) => g.stateId === id).length;
                return n ? `${n} hidden gem${n === 1 ? "" : "s"}` : undefined;
              }}
            />
          </div>

          {gems.length === 0 ? (
            <EmptyState title="No gems match" text="Try a different type, or clear the search." />
          ) : (
            <ol className="grid gap-8">
              {gems.map((g, i) => (
                <li key={g.id}>
                  <article className="group relative grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                      <Photo
                        photo={photoFor(g.wiki)}
                        alt={g.name}
                        fallbackLabel={g.name}
                        className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <FavouriteToggle
                        refId={`dest:${g.id}`}
                        name={g.name}
                        className="absolute top-3 right-3 z-10"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-background/80 px-2.5 py-1 font-display text-sm backdrop-blur">
                        No. {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="self-center">
                      <p className="text-[11px] tracking-[0.22em] text-primary uppercase">
                        {gemLabels[g.gem!]} · {stateById.get(g.stateId)?.name}
                      </p>
                      <h2 className="mt-1 font-display text-3xl">
                        <AppLink
                          link={{ to: "/destinations/$id", params: { id: g.id } }}
                          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                        >
                          {g.name}
                        </AppLink>
                      </h2>
                      <p className="mt-2 text-foreground/85">{g.description}</p>
                      <p className="mt-3 text-xs text-muted-foreground">
                        Best in {g.seasons.map((s) => seasonLabels[s].toLowerCase()).join(", ")} ·{" "}
                        {g.idealDays} {g.idealDays === 1 ? "day" : "days"}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </div>
      </Container>
    </>
  );
}
