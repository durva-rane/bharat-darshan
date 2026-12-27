import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { DestinationCard, ItemCard } from "@/components/site/Cards";
import { Container, EmptyState, FactList, PageHeader } from "@/components/site/Layout";
import { PhotoCredit } from "@/components/site/Photo";
import { SaveBar } from "@/components/site/SaveButtons";
import { cultureEntries } from "@/content/culture";
import { cultureCategoryLabels } from "@/content/labels";
import { destinations } from "@/content/destinations";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import { resolveRef } from "@/lib/catalog";

export const Route = createFileRoute("/culture/$id")({
  loader: async ({ params }) => {
    const { cultureById } = await import("@/content/culture");
    const entry = cultureById.get(params.id);
    if (!entry) throw notFound();
    return { entry };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.entry.name} — ${cultureCategoryLabels[loaderData.entry.category]} | Bharat Darshan`,
          },
          { name: "description", content: loaderData.entry.summary },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="That entry isn't in the hub yet"
        action={
          <Link
            to="/culture"
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground"
          >
            Back to the cultural hub
          </Link>
        }
      />
    </Container>
  ),
  component: CultureEntryPage,
});

function CultureEntryPage() {
  const { entry } = Route.useLoaderData();
  const photo = photoFor(entry.wiki);
  const related = cultureEntries
    .filter(
      (c) =>
        c.id !== entry.id &&
        (c.category === entry.category || c.stateIds.some((s) => entry.stateIds.includes(s))),
    )
    .slice(0, 4);
  const places = destinations.filter((d) => entry.stateIds.includes(d.stateId)).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${cultureCategoryLabels[entry.category]} · ${entry.region} India`}
        title={entry.name}
        text={entry.summary}
        photo={photo}
        crumbs={[{ label: "Culture", to: "/culture" }, { label: entry.name }]}
      >
        <SaveBar refId={`culture:${entry.id}`} name={entry.name} />
      </PageHeader>
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-2xl leading-snug text-balance md:text-3xl">
              {entry.description}
            </p>
            <h2 className="mt-12 font-display text-2xl text-primary">Did you know?</h2>
            <FactList facts={entry.facts} className="mt-4" />
          </div>
          <aside className="grid content-start gap-6">
            {photo && (
              <figure className="overflow-hidden rounded-xl border border-border">
                <img
                  src={photo.thumb}
                  alt={entry.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="p-3">
                  <PhotoCredit photo={photo} className="static max-w-full bg-transparent p-0" />
                </figcaption>
              </figure>
            )}
            {entry.stateIds.length > 0 && (
              <div className="rounded-xl border border-border bg-card/50 p-6">
                <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <MapPin className="size-3.5" aria-hidden="true" /> Where you'll find it
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {entry.stateIds.map((id) => (
                    <li key={id}>
                      <Link
                        to="/explore/$stateId"
                        params={{ stateId: id }}
                        className="inline-block rounded-full border border-border px-3 py-1 text-sm hover:border-primary hover:text-primary"
                      >
                        {stateById.get(id)?.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {places.length > 0 && (
          <section aria-labelledby="see-title" className="mt-20">
            <h2 id="see-title" className="font-display text-3xl">
              Places to experience it
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((d) => (
                <li key={d.id}>
                  <DestinationCard destination={d} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="rel-title" className="mt-20">
            <h2 id="rel-title" className="font-display text-3xl">
              Related traditions
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => {
                const item = resolveRef(`culture:${c.id}`);
                return item ? (
                  <li key={c.id}>
                    <ItemCard item={item}>{c.summary}</ItemCard>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}
