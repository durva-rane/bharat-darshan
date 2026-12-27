import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Crown, Landmark, Search, X } from "lucide-react";
import { useMemo } from "react";

import { AppLink } from "@/components/site/AppLink";
import { DestinationCard } from "@/components/site/Cards";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Input } from "@/components/ui/input";
import { destinationById, heritageSites } from "@/content/destinations";
import { dynasties, dynastyById, timeline, type TimelineEra } from "@/content/history";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import type { HeritageKind } from "@/content/types";
import { normalise } from "@/lib/search";
import { idParam } from "@/lib/search-params";
import { cn } from "@/lib/utils";

const KIND_LABELS: Record<HeritageKind, string> = {
  fort: "Forts",
  palace: "Palaces",
  temple: "Temples & sacred sites",
  monument: "Monuments",
  museum: "Museums",
  archaeological: "Archaeological sites",
  natural: "Natural heritage",
};
const KINDS = Object.keys(KIND_LABELS) as HeritageKind[];
const ERAS: TimelineEra[] = [
  "Ancient",
  "Classical",
  "Medieval",
  "Early modern",
  "Colonial",
  "Modern",
];

type HeritageSearch = {
  kind?: HeritageKind | undefined;
  unesco?: "1" | undefined;
  q?: string | undefined;
  dynasty?: string | undefined;
  era?: TimelineEra | undefined;
};

export const Route = createFileRoute("/heritage/")({
  validateSearch: (s: Record<string, unknown>): HeritageSearch => ({
    kind: KINDS.includes(s["kind"] as HeritageKind) ? (s["kind"] as HeritageKind) : undefined,
    unesco: s["unesco"] === "1" || s["unesco"] === 1 ? "1" : undefined,
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
    dynasty: idParam(s["dynasty"]),
    era: ERAS.includes(s["era"] as TimelineEra) ? (s["era"] as TimelineEra) : undefined,
  }),
  head: () => ({
    meta: [
      {
        title:
          "Heritage explorer — forts, temples, UNESCO sites and Indian history | Bharat Darshan",
      },
      {
        name: "description",
        content:
          "Explore India's forts, palaces, temples, museums and UNESCO World Heritage Sites, the dynasties that built them and an interactive timeline.",
      },
    ],
  }),
  component: HeritagePage,
});

function HeritagePage() {
  const params = Route.useSearch();
  const search = {
    ...params,
    dynasty: params.dynasty && dynastyById.has(params.dynasty) ? params.dynasty : undefined,
  };
  const navigate = useNavigate({ from: Route.fullPath });
  const set = (patch: Partial<HeritageSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  const sites = useMemo(() => {
    const terms = normalise(search.q ?? "")
      .split(/\s+/)
      .filter(Boolean);
    return heritageSites.filter((d) => {
      const h = d.heritage!;
      if (search.kind && h.kind !== search.kind) return false;
      if (search.unesco && !h.unesco) return false;
      if (search.dynasty && h.dynasty !== search.dynasty) return false;
      if (!terms.length) return true;
      const hay = normalise(
        `${d.name} ${stateById.get(d.stateId)?.name} ${h.era} ${dynastyById.get(h.dynasty ?? "")?.name ?? ""} ${KIND_LABELS[h.kind]}`,
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [search.kind, search.unesco, search.q, search.dynasty]);

  const events = timeline.filter(
    (e) =>
      (!search.era || e.era === search.era) && (!search.dynasty || e.dynasty === search.dynasty),
  );
  const dynasty = search.dynasty ? dynastyById.get(search.dynasty) : undefined;
  const unescoCount = heritageSites.filter((d) => d.heritage?.unesco).length;

  return (
    <>
      <PageHeader
        eyebrow="Heritage explorer"
        title="Stones that remember"
        text={`${heritageSites.length} forts, palaces, temples, museums and archaeological sites, ${unescoCount} of them UNESCO World Heritage, plus the dynasties that built them and a timeline of Indian history.`}
        photo={photoFor("Hampi")}
        crumbs={[{ label: "Culture & heritage", to: "/culture" }, { label: "Heritage explorer" }]}
      />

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
              placeholder="Search sites, states, eras or dynasties…"
              aria-label="Search heritage sites"
              className="h-12 rounded-full pl-11"
            />
          </div>
          <FilterChips
            label="Type of site"
            options={KINDS.map((k) => ({ value: k, label: KIND_LABELS[k] }))}
            value={search.kind ?? null}
            onChange={(v) => set({ kind: v ?? undefined })}
            allLabel="All sites"
          />
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={Boolean(search.unesco)}
                onChange={(e) => set({ unesco: e.target.checked ? "1" : undefined })}
                className="size-4 accent-[var(--color-primary)]"
              />
              UNESCO World Heritage only
            </label>
            {dynasty && (
              <button
                type="button"
                onClick={() => set({ dynasty: undefined })}
                className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm"
              >
                <Crown className="size-3.5 text-primary" aria-hidden="true" /> {dynasty.name}
                <X className="size-3.5" aria-label="Clear dynasty filter" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          {sites.length} {sites.length === 1 ? "site" : "sites"}
        </p>
        {sites.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              icon={Landmark}
              title="No sites match those filters"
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
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sites.map((d) => (
              <li key={d.id}>
                <DestinationCard destination={d} />
                <p className="mt-2 text-xs text-muted-foreground">
                  {d.heritage!.era}
                  {d.heritage!.unesco ? ` · UNESCO ${d.heritage!.unesco}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Container>

      <section
        aria-labelledby="timeline-title"
        className="mt-10 border-y border-border bg-paper py-20 text-ink"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.32em] text-vermilion uppercase">
                Timeline
              </p>
              <h2 id="timeline-title" className="mt-3 font-display text-4xl md:text-5xl">
                Twelve thousand years in {timeline.length} moments
              </h2>
            </div>
            <div role="group" aria-label="Filter timeline by era" className="flex flex-wrap gap-2">
              {[null, ...ERAS].map((era) => (
                <button
                  key={era ?? "all"}
                  type="button"
                  aria-pressed={(search.era ?? null) === era}
                  onClick={() => set({ era: era ?? undefined })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm",
                    (search.era ?? null) === era
                      ? "border-vermilion bg-vermilion text-paper"
                      : "border-ink/25 hover:border-vermilion",
                  )}
                >
                  {era ?? "All eras"}
                </button>
              ))}
            </div>
          </div>

          {events.length === 0 ? (
            <p className="mt-10 text-ink-soft">
              No events for this filter. Clear the dynasty or era to see more.
            </p>
          ) : (
            <ol className="relative mt-12 border-l-2 border-vermilion/40 pl-8 md:ml-40">
              {events.map((e) => (
                <li key={e.id} className="relative pb-10 last:pb-0">
                  <span
                    className="absolute top-1.5 -left-[2.4rem] size-3.5 rotate-45 border-2 border-vermilion bg-paper"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg text-vermilion md:absolute md:top-0 md:-left-48 md:w-36 md:text-right">
                    {e.label}
                  </p>
                  <h3 className="font-display text-2xl">{e.title}</h3>
                  <p className="mt-1 max-w-2xl text-ink-soft">{e.text}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {e.dynasty && (
                      <button
                        type="button"
                        onClick={() => set({ dynasty: e.dynasty })}
                        className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-3 py-1 text-xs hover:bg-ink hover:text-paper"
                      >
                        <Crown className="size-3" aria-hidden="true" />{" "}
                        {dynastyById.get(e.dynasty)?.name}
                      </button>
                    )}
                    {e.places.map((id) => {
                      const d = destinationById.get(id);
                      return d ? (
                        <AppLink
                          key={id}
                          link={{ to: "/destinations/$id", params: { id } }}
                          className="inline-flex items-center gap-1 rounded-full border border-ink/25 px-3 py-1 text-xs hover:border-vermilion hover:text-vermilion"
                        >
                          <Landmark className="size-3" aria-hidden="true" /> {d.name}
                        </AppLink>
                      ) : null;
                    })}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>

      <section aria-labelledby="dyn-title" className="scroll-mt-24 py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
            Dynasties & kingdoms
          </p>
          <h2 id="dyn-title" className="mt-3 font-display text-4xl md:text-5xl">
            The builders
          </h2>
          <p className="mt-4 max-w-2xl text-foreground/80">
            Choose a dynasty to filter the sites above and the timeline to its monuments and
            moments.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dynasties.map((d) => {
              const active = search.dynasty === d.id;
              const count = heritageSites.filter((s) => s.heritage?.dynasty === d.id).length;
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      set({ dynasty: active ? undefined : d.id, era: undefined });
                      if (!active) window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={cn(
                      "flex h-full w-full flex-col rounded-xl border p-5 text-left transition-colors",
                      active
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/60",
                    )}
                  >
                    <span className="text-xs tracking-[0.2em] text-primary uppercase">
                      {d.period}
                    </span>
                    <span className="mt-1 font-display text-2xl">{d.name}</span>
                    <span className="mt-2 text-sm text-foreground/80">{d.summary}</span>
                    <span className="mt-3 text-xs text-muted-foreground">
                      Capital: {d.capital}
                      {count > 0 && ` · ${count} site${count === 1 ? "" : "s"} in this guide`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
