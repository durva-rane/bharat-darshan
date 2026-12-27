import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock3, Info, MapPin, Wallet } from "lucide-react";
import { useMemo } from "react";

import { AppLink } from "@/components/site/AppLink";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { FavouriteToggle } from "@/components/site/SaveButtons";
import { experiences } from "@/content/experiences";
import { experienceCategoryLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { regions, stateById, states } from "@/content/states";
import type { ExperienceCategory, Region } from "@/content/types";

const CATEGORIES = Object.keys(experienceCategoryLabels) as ExperienceCategory[];
type ExpSearch = {
  category?: ExperienceCategory | undefined;
  region?: Region | undefined;
  state?: string | undefined;
};

export const Route = createFileRoute("/experiences/")({
  validateSearch: (s: Record<string, unknown>): ExpSearch => ({
    category: CATEGORIES.includes(s["category"] as ExperienceCategory)
      ? (s["category"] as ExperienceCategory)
      : undefined,
    region: regions.includes(s["region"] as Region) ? (s["region"] as Region) : undefined,
    state: typeof s["state"] === "string" && stateById.has(s["state"]) ? s["state"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Local experiences in India — food walks, workshops, homestays | Bharat Darshan" },
      {
        name: "description",
        content:
          "Authentic local experiences across India: food walks, regional markets, craft workshops, village stays, homestays and festival days.",
      },
    ],
  }),
  component: ExperiencesPage,
});

function ExperiencesPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const set = (patch: Partial<ExpSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  const list = useMemo(
    () =>
      experiences.filter(
        (e) =>
          (!search.category || e.category === search.category) &&
          (!search.region || stateById.get(e.stateId)?.region === search.region) &&
          (!search.state || e.stateId === search.state),
      ),
    [search.category, search.region, search.state],
  );
  const statesWithExperiences = states.filter((s) => experiences.some((e) => e.stateId === s.id));

  return (
    <>
      <PageHeader
        eyebrow="Local experiences"
        title="Travel with the people who live there"
        text="Cook in a merchant mansion, roll rotis at a gurdwara, sleep in a Spitian farmhouse. Browse by what you want to do and where."
        photo={photoFor("Blue Pottery of Jaipur")}
        crumbs={[{ label: "Local experiences" }]}
      />
      <Container className="py-12">
        <p className="mb-8 flex items-start gap-3 rounded-lg border border-border bg-card/50 p-4 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          These are sample listings describing the kind of experience available in each place, with
          indicative prices. They are not bookable offers and don't represent particular operators.
        </p>
        <div className="grid gap-4">
          <FilterChips
            label="Type of experience"
            options={CATEGORIES.map((c) => ({ value: c, label: experienceCategoryLabels[c] }))}
            value={search.category ?? null}
            onChange={(v) => set({ category: v ?? undefined })}
            allLabel="All experiences"
          />
          <div className="flex flex-wrap items-center gap-4">
            <FilterChips
              label="Region"
              options={regions.map((r) => ({ value: r, label: r }))}
              value={search.region ?? null}
              onChange={(v) => set({ region: v ?? undefined, state: undefined })}
              allLabel="All regions"
            />
            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only sm:not-sr-only">State</span>
              <select
                value={search.state ?? ""}
                onChange={(e) => set({ state: e.target.value || undefined, region: undefined })}
                className="h-9 rounded-full border border-input bg-background px-3 text-sm"
                aria-label="Filter by state"
              >
                <option value="">Any state</option>
                {statesWithExperiences.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="No experiences match yet"
              text="Try another region or type."
              action={
                <button
                  type="button"
                  onClick={() => navigate({ search: {}, replace: true })}
                  className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
                >
                  Clear filters
                </button>
              }
            />
          </div>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((e) => (
              <li key={e.id}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card/50 transition-colors focus-within:border-primary hover:border-primary/60">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <Photo
                      photo={photoFor(e.wiki)}
                      alt={e.name}
                      fallbackLabel={e.name}
                      className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <FavouriteToggle
                      refId={`exp:${e.id}`}
                      name={e.name}
                      className="absolute top-3 right-3 z-10"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs backdrop-blur">
                      {experienceCategoryLabels[e.category]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-2xl leading-snug">
                      <AppLink
                        link={{ to: "/experiences/$id", params: { id: e.id } }}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                      >
                        {e.name}
                      </AppLink>
                    </h2>
                    <p className="mt-2 text-sm text-foreground/85">{e.summary}</p>
                    <dl className="mt-auto grid gap-1 pt-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        <dt className="sr-only">Where</dt>
                        <dd>{e.place}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock3 className="size-3.5" aria-hidden="true" />
                        <dt className="sr-only">Duration</dt>
                        <dd>{e.duration}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Wallet className="size-3.5" aria-hidden="true" />
                        <dt className="sr-only">Typical price</dt>
                        <dd>{e.priceBand}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
