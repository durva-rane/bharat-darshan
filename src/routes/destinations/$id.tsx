import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
  CalendarRange,
  Clock3,
  Gem,
  IndianRupee,
  Landmark,
  Lightbulb,
  MapPin,
  Route as RouteIcon,
  ScrollText,
  Sparkles,
  Users,
  Utensils,
  BedDouble,
} from "lucide-react";

import { DestinationCard } from "@/components/site/Cards";
import { Gallery } from "@/components/site/Gallery";
import { IndiaMap } from "@/components/site/IndiaMap";
import { Container, EmptyState, FactList } from "@/components/site/Layout";
import { Breadcrumbs } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { SaveBar } from "@/components/site/SaveButtons";
import { Button } from "@/components/ui/button";
import { destinations } from "@/content/destinations";
import { dynastyById } from "@/content/history";
import { categoryLabels, gemLabels, seasonLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import { galleryOrNone } from "@/lib/gallery";
import { destinationCoords, distanceKm } from "@/lib/geo";
import { breadcrumbSchema, jsonLdScript } from "@/lib/seo";
import { placePhotos } from "@/lib/virtual";

const heritageKindLabels = {
  fort: "Fort",
  palace: "Palace",
  temple: "Temple & sacred site",
  monument: "Monument",
  museum: "Museum",
  archaeological: "Archaeological site",
  natural: "Natural heritage",
} as const;

export const Route = createFileRoute("/destinations/$id")({
  loader: async ({ params }) => {
    const { destinationById } = await import("@/content/destinations");
    const destination = destinationById.get(params.id);
    if (!destination) throw notFound();
    return { destination, gallery: await galleryOrNone(destination.wiki) };
  },
  head: async ({ loaderData }) => {
    const { placeSchema } = await import("@/lib/content-schema");
    return {
      meta: loaderData
        ? [
            {
              title: `${loaderData.destination.name} — ${loaderData.destination.tagline} | Bharat Darshan`,
            },
            { name: "description", content: loaderData.destination.description },
          ]
        : [],
      scripts: loaderData
        ? [
            jsonLdScript([
              placeSchema(loaderData.destination),
              breadcrumbSchema([
                { name: "Explore India", path: "/explore" },
                {
                  name: stateById.get(loaderData.destination.stateId)?.name ?? "India",
                  path: `/explore/${loaderData.destination.stateId}`,
                },
                {
                  name: loaderData.destination.name,
                  path: `/destinations/${loaderData.destination.id}`,
                },
              ]),
            ]),
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="This place isn't in our guide yet"
        text="Try searching for it, or browse destinations on the map."
        action={
          <Link
            to="/explore"
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground"
          >
            Explore the map
          </Link>
        }
      />
    </Container>
  ),
  component: DestinationPage,
});

function DestinationPage() {
  const { destination: d, gallery: galleryPhotos } = Route.useLoaderData();
  const navigate = useNavigate();
  const state = stateById.get(d.stateId)!;
  const photo = photoFor(d.wiki);
  const gallery = placePhotos(d, galleryPhotos);
  const here = destinationCoords(d);
  const dynasty = d.heritage?.dynasty ? dynastyById.get(d.heritage.dynasty) : undefined;

  const related = destinations
    .filter((x) => x.id !== d.id)
    .map((x) => {
      const km = distanceKm(here, destinationCoords(x));
      const shared = x.categories.filter((c) => d.categories.includes(c)).length;
      return { x, score: (x.stateId === d.stateId ? 3 : 0) + shared * 1.5 - km / 250 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.x);

  return (
    <article>
      <header className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden pt-28 pb-12">
        <Photo
          photo={photo}
          alt={d.name}
          large
          eager
          credit
          fallbackLabel={d.name}
          className="-z-20"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-background/20" />
        <Container>
          <Breadcrumbs
            items={[
              { label: "Explore India", to: "/explore" },
              { label: state.name, to: "/explore/$stateId", params: { stateId: state.id } },
              { label: d.name },
            ]}
          />
          <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium tracking-[0.24em] text-primary uppercase">
            {d.gem && (
              <span className="inline-flex items-center gap-1">
                <Gem className="size-3.5" aria-hidden="true" /> Hidden gem · {gemLabels[d.gem]}
              </span>
            )}
            {d.heritage?.unesco && <span>UNESCO World Heritage · {d.heritage.unesco}</span>}
            {!d.gem &&
              !d.heritage?.unesco &&
              d.categories.map((c) => categoryLabels[c]).join(" · ")}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[1.02] text-balance md:text-7xl">
            {d.name}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-foreground/85">
            <MapPin className="size-4 text-primary" aria-hidden="true" /> {state.name}
            <span className="text-foreground/50">·</span> {d.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild className="rounded-full">
              <Link to="/plan" search={{ to: `dest:${d.id}` }}>
                <RouteIcon aria-hidden="true" /> Plan a trip around {d.name}
              </Link>
            </Button>
            <SaveBar refId={`dest:${d.id}`} name={d.name} />
          </div>
        </Container>
      </header>

      <Container className="py-14">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-2xl leading-snug text-balance md:text-3xl">
              {d.description}
            </p>

            {(d.history || d.culture) && (
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {d.history && (
                  <section aria-labelledby="why-title">
                    <h2 id="why-title" className="flex items-center gap-3 font-display text-2xl">
                      <ScrollText className="size-5 text-primary" aria-hidden="true" /> Why it
                      matters
                    </h2>
                    <p className="mt-3 leading-relaxed text-foreground/85">{d.history}</p>
                  </section>
                )}
                {d.culture && (
                  <section aria-labelledby="culture-title">
                    <h2
                      id="culture-title"
                      className="flex items-center gap-3 font-display text-2xl"
                    >
                      <Users className="size-5 text-primary" aria-hidden="true" /> Local culture
                    </h2>
                    <p className="mt-3 leading-relaxed text-foreground/85">{d.culture}</p>
                  </section>
                )}
              </div>
            )}

            <section aria-labelledby="do-title" className="mt-14">
              <h2 id="do-title" className="flex items-center gap-3 font-display text-3xl">
                <Sparkles className="size-6 text-primary" aria-hidden="true" /> Things to do
              </h2>
              <ol className="mt-6 grid gap-4">
                {d.activities.map((a, i) => (
                  <li key={a} className="flex gap-4 border-b border-border pb-4">
                    <span className="font-display text-xl text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1">{a}</span>
                  </li>
                ))}
              </ol>
            </section>

            {d.heritage && (
              <section
                aria-labelledby="history-title"
                className="mt-14 rounded-xl bg-paper p-8 text-ink md:p-10"
              >
                <p className="flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-vermilion uppercase">
                  <Landmark className="size-4" aria-hidden="true" />{" "}
                  {heritageKindLabels[d.heritage.kind]} · {d.heritage.era}
                </p>
                <h2 id="history-title" className="mt-3 font-display text-3xl">
                  History and architecture
                </h2>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-display text-xl text-vermilion">Historical background</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {d.heritage.history}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-vermilion">
                      Architectural significance
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {d.heritage.architecture}
                    </p>
                  </div>
                </div>
                <h3 className="mt-8 font-display text-xl text-vermilion">Interesting facts</h3>
                <FactList facts={d.heritage.facts} className="mt-3 text-ink-soft" />
                {dynasty && (
                  <Link
                    to="/heritage"
                    search={{ dynasty: dynasty.id }}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/30 px-4 py-2 text-sm hover:bg-ink hover:text-paper"
                  >
                    Built under the {dynasty.name} · {dynasty.period}
                  </Link>
                )}
              </section>
            )}

            {gallery.length > 1 && (
              <section aria-labelledby="gallery-title" className="mt-14">
                <h2 id="gallery-title" className="font-display text-3xl">
                  Gallery
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Photos from Wikimedia Commons. Select one to enlarge; use arrow keys to browse.
                </p>
                <Gallery photos={gallery} title={d.name} className="mt-6" />
              </section>
            )}
          </div>

          <aside className="grid content-start gap-6">
            <dl className="grid gap-5 rounded-xl border border-border bg-card/50 p-6">
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <CalendarRange className="size-3.5" aria-hidden="true" /> Best seasons
                </dt>
                <dd className="mt-1">{d.seasons.map((s) => seasonLabels[s]).join(", ")}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Clock3 className="size-3.5" aria-hidden="true" /> Time needed
                </dt>
                <dd className="mt-1">
                  {d.idealDays} {d.idealDays === 1 ? "day" : "days"}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <IndianRupee className="size-3.5" aria-hidden="true" /> Cost level
                </dt>
                <dd className="mt-1" aria-label={`${d.costLevel} out of 3`}>
                  <span className="text-primary">{"₹".repeat(d.costLevel)}</span>
                  <span className="text-foreground/30">{"₹".repeat(3 - d.costLevel)}</span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {["", "Easy on the wallet", "Moderate", "Pricier"][d.costLevel]}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Utensils className="size-3.5" aria-hidden="true" /> Eat
                </dt>
                <dd className="mt-1">
                  {d.food.join(" · ")}
                  <Link
                    to="/culture/food"
                    search={{ state: state.id }}
                    className="mt-1 block text-sm text-primary hover:underline"
                  >
                    More from {state.name}&rsquo;s kitchen
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <BedDouble className="size-3.5" aria-hidden="true" /> Stay
                </dt>
                <dd className="mt-1">{d.stay}</dd>
              </div>
              {d.tip && (
                <div className="rounded-lg bg-secondary p-4">
                  <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                    <Lightbulb className="size-3.5" aria-hidden="true" /> Good to know
                  </dt>
                  <dd className="mt-1 text-sm">{d.tip}</dd>
                </div>
              )}
            </dl>
            <div className="rounded-xl border border-border bg-card/40 p-4">
              <p className="mb-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Location
              </p>
              <IndiaMap
                label={`Map showing ${d.name} in ${state.name}`}
                selected={state.id}
                onSelect={(id) => navigate({ to: "/explore/$stateId", params: { stateId: id } })}
                pins={[
                  {
                    id: d.id,
                    ...here,
                    label: d.name,
                    link: { to: "/destinations/$id", params: { id: d.id } },
                    emphasis: true,
                  },
                ]}
              />
              <Link
                to="/explore/$stateId"
                params={{ stateId: state.id }}
                className="mt-3 inline-block text-sm text-primary hover:underline"
              >
                More in {state.name}
              </Link>
            </div>
          </aside>
        </div>

        <section aria-labelledby="related-title" className="mt-20">
          <h2 id="related-title" className="font-display text-3xl md:text-4xl">
            Related destinations
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <DestinationCard destination={r} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </article>
  );
}
