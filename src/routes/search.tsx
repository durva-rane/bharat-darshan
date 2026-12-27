import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { ItemCard, ItemRow } from "@/components/site/Cards";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Input } from "@/components/ui/input";
import { kindLabels, type CatalogKind } from "@/content/labels";
import { search } from "@/lib/search";

const KINDS = Object.keys(kindLabels) as CatalogKind[];
const SUGGESTIONS = [
  "Taj Mahal",
  "Kerala backwaters",
  "Diwali",
  "Biryani",
  "Waterfalls",
  "Forts",
  "Monsoon",
  "Kathakali",
];
/** Plural labels for the filter chips. */
const kindPlurals: Record<CatalogKind, string> = {
  dest: "Places",
  state: "States",
  culture: "Culture",
  festival: "Festivals",
  dish: "Food",
  exp: "Experiences",
  lang: "Languages",
  dynasty: "History",
};

type SearchParams = { q?: string | undefined; type?: CatalogKind | undefined };

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): SearchParams => ({
    q: typeof s["q"] === "string" && s["q"].trim() ? s["q"].slice(0, 100) : undefined,
    type: KINDS.includes(s["type"] as CatalogKind) ? (s["type"] as CatalogKind) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Search India — places, festivals, food and culture | Bharat Darshan" },
      {
        name: "description",
        content:
          "Search destinations, states, festivals, dishes, art forms, languages and dynasties across India.",
      },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q = "", type } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [text, setText] = useState(q);

  // Keep the box in step with back/forward navigation.
  useEffect(() => setText(q), [q]);

  // Update the URL shortly after typing stops, so results are shareable without a history entry per key.
  useEffect(() => {
    if (text === q) return;
    const timer = window.setTimeout(() => {
      void navigate({
        search: (prev) => ({ ...prev, q: text.trim() || undefined }),
        replace: true,
        resetScroll: false,
      });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [text, q, navigate]);

  const all = useMemo(() => search(text, undefined, 400), [text]);
  const results = useMemo(() => (type ? all.filter((r) => r.kind === type) : all), [all, type]);
  const suggestions = useMemo(() => all.slice(0, 8), [all]);
  const counts = useMemo(() => {
    const c = new Map<CatalogKind, number>();
    for (const r of all) c.set(r.kind, (c.get(r.kind) ?? 0) + 1);
    return c;
  }, [all]);

  const places = results.filter((r) => r.kind === "dest" || r.kind === "state");
  const others = results.filter((r) => r.kind !== "dest" && r.kind !== "state");

  return (
    <>
      <PageHeader eyebrow="Search" title="Find anything in India" crumbs={[{ label: "Search" }]}>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            void navigate({
              search: (prev) => ({ ...prev, q: text.trim() || undefined }),
              replace: true,
            });
          }}
          className="relative max-w-2xl"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-primary"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Try 'Hampi', 'Bengali sweets' or 'October festivals'"
            aria-label="Search places, festivals, food and culture"
            list="search-suggestions"
            autoComplete="off"
            autoFocus
            className="h-14 rounded-full bg-background/80 pl-12 text-base backdrop-blur"
          />
          <datalist id="search-suggestions">
            {suggestions.map((s) => (
              <option key={s.ref} value={s.title} />
            ))}
          </datalist>
        </form>
      </PageHeader>

      <Container className="py-10">
        {!text.trim() ? (
          <div>
            <p className="text-sm text-muted-foreground">Popular searches</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setText(s)}
                  className="rounded-full border border-border px-4 py-1.5 text-sm hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <FilterChips
              label="Filter results by type"
              options={KINDS.filter((k) => counts.has(k)).map((k) => ({
                value: k,
                label: kindPlurals[k],
                count: counts.get(k) ?? 0,
              }))}
              value={type ?? null}
              onChange={(value) =>
                void navigate({
                  search: (prev) => ({ ...prev, type: value ?? undefined }),
                  replace: true,
                  resetScroll: false,
                })
              }
              allLabel={`All ${all.length}`}
            />
            <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
              {results.length === 0
                ? "No results"
                : `${results.length} ${results.length === 1 ? "result" : "results"} for "${text.trim()}"${type ? ` in ${kindPlurals[type].toLowerCase()}` : ""}`}
            </p>
            {results.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title={`Nothing matched "${text.trim()}"`}
                  text={
                    type
                      ? "Try removing the type filter, or check the spelling."
                      : "Check the spelling, or try a broader word like a state, a season or a kind of food."
                  }
                />
              </div>
            ) : (
              <>
                {places.length > 0 && (
                  <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {places.slice(0, 40).map((item) => (
                      <li key={item.ref}>
                        <ItemCard item={item} className="h-full" />
                      </li>
                    ))}
                  </ul>
                )}
                {others.length > 0 && (
                  <ul className="mt-8 grid gap-3 md:grid-cols-2">
                    {others.slice(0, 80).map((item) => (
                      <li key={item.ref}>
                        <ItemRow item={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </>
        )}
      </Container>
    </>
  );
}
