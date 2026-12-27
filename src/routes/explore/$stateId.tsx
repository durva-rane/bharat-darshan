import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  Languages,
  MapPinned,
  Route as RouteIcon,
  Sun,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";

import { DestinationCard, ItemCard } from "@/components/site/Cards";
import { IndiaMap } from "@/components/site/IndiaMap";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { SaveBar } from "@/components/site/SaveButtons";
import { Button } from "@/components/ui/button";
import { cultureEntries } from "@/content/culture";
import { categoryLabels, destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { festivals, monthNames } from "@/content/festivals";
import { dishes } from "@/content/food";
import { breadcrumbSchema, jsonLdScript } from "@/lib/seo";
import { languages } from "@/content/languages";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import type { Category } from "@/content/types";
import { resolveRef } from "@/lib/catalog";
import { destinationCoords } from "@/lib/geo";

export const Route = createFileRoute("/explore/$stateId")({
  loader: ({ params }) => {
    const state = stateById.get(params.stateId);
    if (!state) throw notFound();
    return { state };
  },
  head: async ({ loaderData }) => {
    const [{ stateSchema }, { destinations }] = await Promise.all([
      import("@/lib/content-schema"),
      import("@/content/destinations"),
    ]);
    return {
      meta: loaderData
        ? [
            { title: `${loaderData.state.name} — places, culture and food | Bharat Darshan` },
            {
              name: "description",
              content: `${loaderData.state.tagline}. ${loaderData.state.description}`,
            },
          ]
        : [],
      scripts: loaderData
        ? [
            jsonLdScript([
              stateSchema(
                loaderData.state,
                destinations.filter((d) => d.stateId === loaderData.state.id),
              ),
              breadcrumbSchema([
                { name: "Explore India", path: "/explore" },
                { name: loaderData.state.name, path: `/explore/${loaderData.state.id}` },
              ]),
            ]),
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="We couldn't find that state"
        text="It may be spelled differently. Pick it from the map instead."
        action={
          <Link
            to="/explore"
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground"
          >
            Back to the map
          </Link>
        }
      />
    </Container>
  ),
  component: StatePage,
});

function StatePage() {
  const { state } = Route.useLoaderData();
  const navigate = useNavigate();
  const [cat, setCat] = useState<Category | null>(null);

  const all = destinations.filter((d) => d.stateId === state.id);
  const shown = cat ? all.filter((d) => d.categories.includes(cat)) : all;
  const presentCats = (Object.keys(categoryLabels) as Category[]).filter((c) =>
    all.some((d) => d.categories.includes(c)),
  );
  const stateFestivals = festivals.filter((f) => f.stateIds.includes(state.id));
  const stateDishes = dishes.filter((d) => d.stateId === state.id);
  const stateExperiences = experiences.filter((e) => e.stateId === state.id);
  const stateCulture = cultureEntries.filter((c) => c.stateIds.includes(state.id));
  const stateLanguages = languages.filter((l) => l.stateIds.includes(state.id));
  const lead = all[0];

  return (
    <>
      <PageHeader
        eyebrow={`${state.type} · ${state.region} India`}
        title={state.name}
        text={state.tagline}
        photo={lead ? photoFor(lead.wiki) : undefined}
        crumbs={[{ label: "Explore India", to: "/explore" }, { label: state.name }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild className="rounded-full">
            <Link to="/plan" search={{ to: `state:${state.id}` }}>
              <RouteIcon aria-hidden="true" /> Plan a trip here
            </Link>
          </Button>
          <SaveBar refId={`state:${state.id}`} name={state.name} />
        </div>
      </PageHeader>

      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="text-lg leading-relaxed text-foreground/90">{state.description}</p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <MapPinned className="size-3.5" aria-hidden="true" /> Capital
                </dt>
                <dd className="mt-2 font-display text-xl">{state.capital}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Sun className="size-3.5" aria-hidden="true" /> Best time
                </dt>
                <dd className="mt-2 font-display text-xl">{state.bestTime}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Languages className="size-3.5" aria-hidden="true" /> Languages
                </dt>
                <dd className="mt-2 font-display text-xl">{state.languages.join(", ")}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-xl border border-border bg-card/40 p-4">
            <IndiaMap
              label={`Map of India with ${state.name} highlighted. Choose another state to switch.`}
              selected={state.id}
              onSelect={(id) => navigate({ to: "/explore/$stateId", params: { stateId: id } })}
              pins={all.map((d) => ({
                id: d.id,
                ...destinationCoords(d),
                label: d.name,
                link: { to: "/destinations/$id", params: { id: d.id } },
                emphasis: true,
              }))}
            />
          </div>
        </div>

        <section aria-labelledby="places-title" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="places-title" className="font-display text-3xl md:text-4xl">
              Places to visit
            </h2>
            {presentCats.length > 1 && (
              <FilterChips
                label="Filter places by category"
                options={presentCats.map((c) => ({ value: c, label: categoryLabels[c] }))}
                value={cat}
                onChange={setCat}
              />
            )}
          </div>
          {all.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title="Destinations for this state are coming soon"
                text="Meanwhile, explore its food, festivals and culture below, or browse nearby states on the map."
              />
            </div>
          ) : (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((d) => (
                <li key={d.id}>
                  <DestinationCard destination={d} showGem />
                </li>
              ))}
            </ul>
          )}
        </section>

        {stateDishes.length > 0 && (
          <section aria-labelledby="food-title" className="mt-20">
            <div className="flex items-end justify-between gap-4">
              <h2
                id="food-title"
                className="flex items-center gap-3 font-display text-3xl md:text-4xl"
              >
                <UtensilsCrossed className="size-6 text-primary" aria-hidden="true" /> What to eat
              </h2>
              <Link
                to="/culture/food"
                search={{ state: state.id }}
                className="text-sm text-primary hover:underline"
              >
                Food map
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stateDishes.map((d) => {
                const item = resolveRef(`dish:${d.id}`);
                return item ? (
                  <li key={d.id}>
                    <ItemCard item={item}>{d.significance}</ItemCard>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}

        {stateFestivals.length > 0 && (
          <section aria-labelledby="fest-title" className="mt-20">
            <h2
              id="fest-title"
              className="flex items-center gap-3 font-display text-3xl md:text-4xl"
            >
              <CalendarDays className="size-6 text-primary" aria-hidden="true" /> Festivals
            </h2>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {stateFestivals.map((f) => (
                <li key={f.id}>
                  <Link
                    to="/culture/festivals"
                    search={{ festival: f.id }}
                    className="grid gap-1 py-5 hover:text-primary sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <span className="text-sm text-muted-foreground">
                      {f.months.map((m) => monthNames[m - 1]).join(" / ")}
                    </span>
                    <span>
                      <span className="block font-display text-xl">{f.name}</span>
                      <span className="block text-sm text-foreground/75">{f.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(stateCulture.length > 0 || stateExperiences.length > 0) && (
          <section aria-labelledby="culture-title" className="mt-20">
            <h2 id="culture-title" className="font-display text-3xl md:text-4xl">
              Culture and local experiences
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ...stateCulture.map((c) => `culture:${c.id}`),
                ...stateExperiences.map((e) => `exp:${e.id}`),
              ].map((ref) => {
                const item = resolveRef(ref);
                return item ? (
                  <li key={ref}>
                    <ItemCard item={item}>
                      {item.subtitle.split(" · ").slice(1).join(" · ")}
                    </ItemCard>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}

        {stateLanguages.length > 0 && (
          <section
            aria-labelledby="lang-title"
            className="mt-20 rounded-xl border border-border bg-card/40 p-8"
          >
            <h2 id="lang-title" className="font-display text-2xl">
              Say hello
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
              {stateLanguages.map((l) => (
                <li key={l.id}>
                  <Link to="/culture/languages" search={{ lang: l.id }} className="group">
                    <span className="block text-xs text-muted-foreground">{l.name}</span>
                    <span className="block font-display text-2xl group-hover:text-primary">
                      {l.phrases[0]?.native}{" "}
                      <span className="text-base text-foreground/70">({l.phrases[0]?.roman})</span>
                    </span>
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
