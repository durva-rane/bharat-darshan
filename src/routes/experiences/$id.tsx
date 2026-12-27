import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, Clock3, Lightbulb, MapPin, Wallet } from "lucide-react";

import { DestinationCard } from "@/components/site/Cards";
import { Container, EmptyState, PageHeader } from "@/components/site/Layout";
import { SaveBar } from "@/components/site/SaveButtons";
import { destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { experienceCategoryLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";

export const Route = createFileRoute("/experiences/$id")({
  loader: async ({ params }) => {
    const { experienceById } = await import("@/content/experiences");
    const experience = experienceById.get(params.id);
    if (!experience) throw notFound();
    return { experience };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.experience.name} — local experience in ${loaderData.experience.place} | Bharat Darshan`,
          },
          { name: "description", content: loaderData.experience.summary },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="That experience isn't listed"
        action={
          <Link
            to="/experiences"
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground"
          >
            Browse experiences
          </Link>
        }
      />
    </Container>
  ),
  component: ExperiencePage,
});

function ExperiencePage() {
  const { experience: e } = Route.useLoaderData();
  const state = stateById.get(e.stateId)!;
  const more = experiences
    .filter((x) => x.id !== e.id && (x.stateId === e.stateId || x.category === e.category))
    .slice(0, 3);
  const nearby = destinations.filter((d) => d.stateId === e.stateId).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${experienceCategoryLabels[e.category]} · ${state.name}`}
        title={e.name}
        text={e.summary}
        photo={photoFor(e.wiki)}
        crumbs={[{ label: "Local experiences", to: "/experiences" }, { label: e.name }]}
      >
        <SaveBar refId={`exp:${e.id}`} name={e.name} />
      </PageHeader>
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-2xl leading-snug text-balance md:text-3xl">
              {e.description}
            </p>
            <h2 className="mt-12 font-display text-2xl">What to expect</h2>
            <ul className="mt-4 grid gap-3">
              {e.whatToExpect.map((w) => (
                <li key={w} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <aside>
            <dl className="grid gap-5 rounded-xl border border-border bg-card/50 p-6">
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <MapPin className="size-3.5" aria-hidden="true" /> Where
                </dt>
                <dd className="mt-1">
                  {e.place} ·{" "}
                  <Link
                    to="/explore/$stateId"
                    params={{ stateId: state.id }}
                    className="text-primary hover:underline"
                  >
                    {state.name}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Clock3 className="size-3.5" aria-hidden="true" /> Duration
                </dt>
                <dd className="mt-1">{e.duration}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Wallet className="size-3.5" aria-hidden="true" /> Typical price
                </dt>
                <dd className="mt-1">{e.priceBand} per person (indicative)</dd>
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <dt className="flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  <Lightbulb className="size-3.5" aria-hidden="true" /> Good to know
                </dt>
                <dd className="mt-1 text-sm">{e.goodToKnow}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Sample listing for inspiration, not a bookable offer. Ask locally or at your stay for
              trusted hosts.
            </p>
          </aside>
        </div>

        {more.length > 0 && (
          <section aria-labelledby="more-title" className="mt-20">
            <h2 id="more-title" className="font-display text-3xl">
              More experiences like this
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {more.map((x) => (
                <li key={x.id}>
                  <Link
                    to="/experiences/$id"
                    params={{ id: x.id }}
                    className="block h-full rounded-lg border border-border p-5 hover:border-primary"
                  >
                    <span className="text-xs tracking-[0.2em] text-primary uppercase">
                      {experienceCategoryLabels[x.category]}
                    </span>
                    <span className="mt-1 block font-display text-xl">{x.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{x.place}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {nearby.length > 0 && (
          <section aria-labelledby="near-title" className="mt-20">
            <h2 id="near-title" className="font-display text-3xl">
              Places nearby
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((d) => (
                <li key={d.id}>
                  <DestinationCard destination={d} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}
