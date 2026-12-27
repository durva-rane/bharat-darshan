import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, CalendarDays, Sparkles } from "lucide-react";
import { useMemo } from "react";

import { DestinationCard } from "@/components/site/Cards";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { destinations } from "@/content/destinations";
import { categoryLabels, seasonLabels } from "@/content/labels";
import { festivals } from "@/content/festivals";
import { photoFor } from "@/content/media";
import { seasonGuide } from "@/content/seasons";
import type { Category, Season } from "@/content/types";
import { cn } from "@/lib/utils";

const SEASONS: Season[] = ["winter", "spring", "summer", "monsoon"];
const CATEGORIES = Object.keys(categoryLabels) as Category[];

type SeasonSearch = { season?: Season | undefined; cat?: Category | undefined };

export const Route = createFileRoute("/plan/seasons")({
  validateSearch: (s: Record<string, unknown>): SeasonSearch => ({
    season: SEASONS.includes(s["season"] as Season) ? (s["season"] as Season) : undefined,
    cat: CATEGORIES.includes(s["cat"] as Category) ? (s["cat"] as Category) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Seasonal explorer — where to go in India and when | Bharat Darshan" },
      {
        name: "description",
        content:
          "Destinations for winter, spring, summer and the monsoon, with activities and travel considerations.",
      },
    ],
  }),
  component: SeasonsPage,
});

function SeasonsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const season = search.season ?? "winter";
  const guide = seasonGuide[season];

  const picks = useMemo(
    () =>
      destinations.filter(
        (d) => d.seasons.includes(season) && (!search.cat || d.categories.includes(search.cat)),
      ),
    [season, search.cat],
  );
  const seasonFestivals = festivals
    .filter((f) => f.months.some((m) => guide.monthNumbers.includes(m)))
    .slice(0, 8);

  return (
    <>
      <PageHeader
        eyebrow="Seasonal explorer"
        title="Every season has its India"
        text="India is big enough that somewhere is always at its best. Choose a season to see where to go, what to do and what to watch out for."
        photo={photoFor(guide.wiki)}
        crumbs={[{ label: "Plan your trip", to: "/plan" }, { label: "Seasons" }]}
      >
        <div role="tablist" aria-label="Season" className="flex flex-wrap gap-2">
          {SEASONS.map((s) => (
            <button
              key={s}
              role="tab"
              aria-selected={season === s}
              type="button"
              onClick={() =>
                navigate({
                  search: (prev) => ({ ...prev, season: s }),
                  replace: true,
                  resetScroll: false,
                })
              }
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm transition-colors",
                season === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-foreground/30 bg-background/40 backdrop-blur hover:border-primary",
              )}
            >
              {seasonLabels[s]} <span className="opacity-70">· {seasonGuide[s].months}</span>
            </button>
          ))}
        </div>
      </PageHeader>

      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h2 className="font-display text-3xl">{guide.headline}</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">{guide.text}</p>
          </div>
          <div className="rounded-xl border border-border bg-card/50 p-6">
            <h3 className="flex items-center gap-2 font-display text-xl">
              <Sparkles className="size-5 text-primary" aria-hidden="true" /> Suggested activities
            </h3>
            <ul className="mt-4 grid gap-2 text-sm">
              {guide.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card/50 p-6">
            <h3 className="flex items-center gap-2 font-display text-xl">
              <AlertTriangle className="size-5 text-primary" aria-hidden="true" /> Travel
              considerations
            </h3>
            <ul className="mt-4 grid gap-2 text-sm">
              {guide.considerations.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="where-title" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="where-title" className="font-display text-3xl md:text-4xl">
              Where to go in {seasonLabels[season].toLowerCase()}
            </h2>
            <FilterChips
              label="Filter by category"
              options={CATEGORIES.map((c) => ({ value: c, label: categoryLabels[c] }))}
              value={search.cat ?? null}
              onChange={(v) =>
                navigate({
                  search: (prev) => ({ ...prev, cat: v ?? undefined }),
                  replace: true,
                  resetScroll: false,
                })
              }
            />
          </div>
          {picks.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title="No matches for that combination"
                text="Try another category, or switch season."
              />
            </div>
          ) : (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {picks.map((d) => (
                <li key={d.id}>
                  <DestinationCard destination={d} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {seasonFestivals.length > 0 && (
          <section aria-labelledby="sf-title" className="mt-16">
            <h2 id="sf-title" className="flex items-center gap-3 font-display text-3xl">
              <CalendarDays className="size-6 text-primary" aria-hidden="true" /> Festivals in these
              months
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {seasonFestivals.map((f) => (
                <li key={f.id}>
                  <Link
                    to="/culture/festivals"
                    search={{ festival: f.id }}
                    className="inline-block rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary"
                  >
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}
