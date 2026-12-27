import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, Globe2, MapPin } from "lucide-react";
import { useMemo } from "react";

import { Container, EmptyState, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { SaveBar } from "@/components/site/SaveButtons";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { festivalById, festivals, monthNames } from "@/content/festivals";
import { photoFor } from "@/content/media";
import { stateById, states } from "@/content/states";
import type { Festival } from "@/content/types";
import { useHydrated } from "@/lib/journal";
import { idParam } from "@/lib/search-params";
import { jsonLdScript } from "@/lib/seo";
import { cn } from "@/lib/utils";

type FestivalSearch = {
  month?: string | undefined;
  state?: string | undefined;
  festival?: string | undefined;
};

export const Route = createFileRoute("/culture/festivals")({
  validateSearch: (s: Record<string, unknown>): FestivalSearch => {
    const month = Number(s["month"]);
    return {
      month: month >= 1 && month <= 12 ? String(month) : undefined,
      state: typeof s["state"] === "string" && stateById.has(s["state"]) ? s["state"] : undefined,
      festival: idParam(s["festival"]),
    };
  },
  head: async () => {
    const [{ festivalSchemas }, { festivals }] = await Promise.all([
      import("@/lib/content-schema"),
      import("@/content/festivals"),
    ]);
    return {
      meta: [
        { title: "Festival calendar of India — month by month | Bharat Darshan" },
        {
          name: "description",
          content:
            "A monthly calendar of Indian festivals with descriptions and regional associations. Filter by state and month.",
        },
      ],
      scripts: [jsonLdScript(festivalSchemas(festivals))],
    };
  },
  component: FestivalsPage,
});

const where = (f: Festival) =>
  f.nationwide ? "Across India" : f.stateIds.map((id) => stateById.get(id)?.name).join(", ");

function FestivalsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const hydrated = useHydrated();
  const set = (patch: Partial<FestivalSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const month = search.month ? Number(search.month) : null;
  const currentMonth = hydrated ? new Date().getMonth() + 1 : null;

  const matches = (f: Festival) =>
    !search.state || f.stateIds.includes(search.state) || Boolean(f.nationwide);
  const filtered = useMemo(() => festivals.filter(matches), [search.state]); // eslint-disable-line react-hooks/exhaustive-deps
  const months = month ? [month] : Array.from({ length: 12 }, (_, i) => i + 1);
  const open = search.festival ? festivalById.get(search.festival) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Festival calendar"
        title="A year of celebrations"
        text="India's festivals follow solar, lunar and lunisolar calendars, so many move from year to year. Months show when each usually falls; check exact dates before you travel."
        photo={photoFor("Holi")}
        crumbs={[{ label: "Culture", to: "/culture" }, { label: "Festival calendar" }]}
      />
      <Container className="py-12">
        <div className="flex flex-wrap items-end gap-6">
          <div>
            <label htmlFor="fest-state" className="text-sm font-medium">
              State
            </label>
            <select
              id="fest-state"
              value={search.state ?? ""}
              onChange={(e) => set({ state: e.target.value || undefined })}
              className="mt-2 block h-10 w-64 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">All states</option>
              {states.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          {(month || search.state) && (
            <button
              type="button"
              onClick={() => navigate({ search: {}, replace: true })}
              className="h-10 text-sm text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Choose a month"
          className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12"
        >
          {monthNames.map((name, i) => {
            const m = i + 1;
            const count = filtered.filter((f) => f.months.includes(m)).length;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={month === m}
                onClick={() => set({ month: month === m ? undefined : String(m) })}
                className={cn(
                  "relative rounded-lg border px-2 py-3 text-center transition-colors",
                  month === m
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary",
                )}
              >
                <span className="block font-display text-lg">{name.slice(0, 3)}</span>
                <span
                  className={cn(
                    "block text-xs",
                    month === m ? "text-primary-foreground/80" : "text-muted-foreground",
                  )}
                >
                  {count} {count === 1 ? "festival" : "festivals"}
                </span>
                {currentMonth === m && (
                  <span
                    className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-vermilion-bright"
                    aria-label="This month"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-12">
          {months.map((m) => {
            const list = filtered.filter((f) => f.months.includes(m));
            if (list.length === 0 && !month) return null;
            return (
              <section key={m} aria-labelledby={`m-${m}`}>
                <h2 id={`m-${m}`} className="flex items-baseline gap-3 font-display text-3xl">
                  {monthNames[m - 1]}
                  {currentMonth === m && (
                    <span className="text-xs tracking-[0.2em] text-vermilion-bright uppercase">
                      This month
                    </span>
                  )}
                </h2>
                {list.length === 0 ? (
                  <div className="mt-4">
                    <EmptyState
                      icon={CalendarDays}
                      title="No festivals listed for this month"
                      text={
                        search.state ? "Try All states, or another month." : "Try another month."
                      }
                    />
                  </div>
                ) : (
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((f) => (
                      <li key={f.id}>
                        <button
                          type="button"
                          onClick={() => set({ festival: f.id })}
                          className="group flex h-full w-full gap-4 rounded-lg border border-border bg-card/40 p-3 text-left hover:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                        >
                          <span className="relative size-20 shrink-0 overflow-hidden rounded-md">
                            <Photo
                              photo={photoFor(f.wiki)}
                              alt=""
                              sizes="80px"
                              fallbackLabel={f.name[0]}
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-xl group-hover:text-primary">
                              {f.name}
                            </span>
                            <span className="block text-sm text-foreground/80">{f.summary}</span>
                            <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                              {f.nationwide ? (
                                <Globe2 className="size-3" aria-hidden="true" />
                              ) : (
                                <MapPin className="size-3" aria-hidden="true" />
                              )}
                              <span className="truncate">{where(f)}</span>
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </Container>

      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && set({ festival: undefined })}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border p-0">
          {open && (
            <>
              <div className="relative aspect-[16/9] overflow-hidden rounded-t-lg">
                <Photo
                  photo={photoFor(open.wiki)}
                  alt={open.name}
                  large
                  credit
                  fallbackLabel={open.name}
                />
              </div>
              <div className="p-6">
                <p className="text-xs tracking-[0.2em] text-primary uppercase">
                  {open.months.map((m) => monthNames[m - 1]).join(" / ")}
                  {open.religion ? ` · ${open.religion}` : ""}
                </p>
                <DialogTitle className="mt-2 font-display text-3xl font-normal">
                  {open.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-base leading-relaxed text-foreground/85">
                  {open.description}
                </DialogDescription>
                <p className="mt-5 text-sm font-medium">Where it's celebrated</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {open.nationwide && (
                    <li className="rounded-full bg-secondary px-3 py-1 text-sm">Across India</li>
                  )}
                  {open.stateIds.map((id) => (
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
                <SaveBar refId={`festival:${open.id}`} name={open.name} className="mt-6" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
