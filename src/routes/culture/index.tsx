import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";

import { ItemCard } from "@/components/site/Cards";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { cultureEntries } from "@/content/culture";
import { cultureCategoryLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { regions } from "@/content/states";
import type { CultureCategory, Region } from "@/content/types";
import { resolveRef } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const CATEGORIES = Object.keys(cultureCategoryLabels) as CultureCategory[];

type CultureSearch = {
  category?: CultureCategory | undefined;
  region?: Region | undefined;
  group?: "category" | "region" | undefined;
};

export const Route = createFileRoute("/culture/")({
  validateSearch: (s: Record<string, unknown>): CultureSearch => ({
    category: CATEGORIES.includes(s["category"] as CultureCategory)
      ? (s["category"] as CultureCategory)
      : undefined,
    region: regions.includes(s["region"] as Region) ? (s["region"] as Region) : undefined,
    group: s["group"] === "region" ? "region" : undefined,
  }),
  head: () => ({
    meta: [
      {
        title:
          "Cultural discovery hub — India's festivals, dance, dress, crafts and customs | Bharat Darshan",
      },
      {
        name: "description",
        content:
          "Explore India's living culture by category and region: festivals, cuisines, clothing, classical and folk dance, music, crafts, languages and customs.",
      },
    ],
  }),
  component: CulturePage,
});

const SPOTLIGHTS = [
  {
    to: "/culture/festivals",
    title: "Festival calendar",
    text: "Month by month, state by state.",
    wiki: "Holi",
  },
  {
    to: "/culture/food",
    title: "Food map of India",
    text: "Signature dishes from every state.",
    wiki: "Sadya",
  },
  {
    to: "/culture/languages",
    title: "Language explorer",
    text: "Greetings with pronunciation.",
    wiki: "Brahmic scripts",
  },
  {
    to: "/heritage",
    title: "Heritage & history",
    text: "Forts, temples and a 12,000-year timeline.",
    wiki: "Hampi",
  },
] as const;

function CulturePage() {
  const { category, region, group = "category" } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const set = (patch: Partial<CultureSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  const filtered = useMemo(
    () =>
      cultureEntries.filter(
        (c) => (!category || c.category === category) && (!region || c.region === region),
      ),
    [category, region],
  );

  const groups = useMemo(() => {
    const keys =
      group === "region"
        ? regions.filter((r) => filtered.some((c) => c.region === r))
        : CATEGORIES.filter((k) => filtered.some((c) => c.category === k));
    return keys.map((k) => ({
      key: k,
      label: group === "region" ? `${k} India` : cultureCategoryLabels[k as CultureCategory],
      items: filtered.filter((c) => (group === "region" ? c.region === k : c.category === k)),
    }));
  }, [filtered, group]);

  return (
    <>
      <PageHeader
        eyebrow="Culture & heritage"
        title="A living culture, region by region"
        text="Festivals, food, dress, dance, music, crafts, languages and everyday customs — organised by theme and by where you'll find them."
        photo={photoFor("Kathakali")}
        crumbs={[{ label: "Culture & heritage" }]}
      />

      <Container className="py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPOTLIGHTS.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="group relative isolate flex h-40 flex-col justify-end overflow-hidden rounded-lg p-5 ring-1 ring-border focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Photo
                  photo={photoFor(s.wiki)}
                  alt=""
                  className="-z-20 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-background/10" />
                <span className="font-display text-xl">{s.title}</span>
                <span className="flex items-center gap-1 text-sm text-foreground/80">
                  {s.text}{" "}
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-4">
          <FilterChips
            label="Filter by theme"
            options={CATEGORIES.map((c) => ({
              value: c,
              label: cultureCategoryLabels[c],
              count: cultureEntries.filter((e) => e.category === c).length,
            }))}
            value={category ?? null}
            onChange={(v) => set({ category: v ?? undefined })}
            allLabel="All themes"
          />
          <FilterChips
            label="Filter by region"
            options={regions.map((r) => ({ value: r, label: r }))}
            value={region ?? null}
            onChange={(v) => set({ region: v ?? undefined })}
            allLabel="All regions"
          />
          <div className="flex items-center gap-2 text-sm" role="group" aria-label="Group results">
            <span className="text-muted-foreground">Group by</span>
            {(["category", "region"] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => set({ group: g === "region" ? "region" : undefined })}
                className={cn(
                  "rounded-md px-3 py-1",
                  group === g
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {g === "category" ? "Theme" : "Region"}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="Nothing in that combination yet"
              text="Try another region or theme."
              action={
                <button
                  type="button"
                  className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
                  onClick={() => navigate({ search: {}, replace: true })}
                >
                  Show everything
                </button>
              }
            />
          </div>
        ) : (
          groups.map((g) => (
            <section key={g.key} aria-labelledby={`g-${g.key}`} className="mt-14">
              <h2 id={`g-${g.key}`} className="font-display text-3xl">
                {g.label}
              </h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((c) => {
                  const item = resolveRef(`culture:${c.id}`);
                  return item ? (
                    <li key={c.id}>
                      <ItemCard item={item}>{c.summary}</ItemCard>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          ))
        )}
      </Container>
    </>
  );
}
