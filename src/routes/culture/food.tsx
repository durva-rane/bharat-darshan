import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Leaf, X } from "lucide-react";
import { useMemo } from "react";

import { IndiaMap } from "@/components/site/IndiaMap";
import { Container, EmptyState, FilterChips, PageHeader } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { FavouriteToggle, SaveBar } from "@/components/site/SaveButtons";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { dishById, dishes } from "@/content/food";
import { dishKindLabels } from "@/content/labels";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import type { Dish } from "@/content/types";
import { idParam } from "@/lib/search-params";
import { cn } from "@/lib/utils";

type FoodSearch = {
  state?: string | undefined;
  dish?: string | undefined;
  kind?: Dish["kind"] | undefined;
  veg?: "1" | undefined;
};
const KINDS = Object.keys(dishKindLabels) as Dish["kind"][];

export const Route = createFileRoute("/culture/food")({
  validateSearch: (s: Record<string, unknown>): FoodSearch => ({
    state: typeof s["state"] === "string" && stateById.has(s["state"]) ? s["state"] : undefined,
    dish: idParam(s["dish"]),
    kind: KINDS.includes(s["kind"] as Dish["kind"]) ? (s["kind"] as Dish["kind"]) : undefined,
    veg: s["veg"] === "1" || s["veg"] === 1 ? "1" : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Food map of India — famous dishes by state | Bharat Darshan" },
      {
        name: "description",
        content:
          "Click a state to see its famous dishes, with photos, ingredients and cultural significance.",
      },
    ],
  }),
  component: FoodMapPage,
});

function FoodMapPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const set = (patch: Partial<FoodSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  const pool = useMemo(
    () => dishes.filter((d) => (!search.kind || d.kind === search.kind) && (!search.veg || d.veg)),
    [search.kind, search.veg],
  );
  const shown = search.state ? pool.filter((d) => d.stateId === search.state) : pool;

  const intensity = useMemo(() => {
    const out: Record<string, number> = {};
    for (const d of pool) out[d.stateId] = Math.min(3, (out[d.stateId] ?? 0) + 1);
    return out;
  }, [pool]);

  const state = search.state ? stateById.get(search.state) : undefined;
  const open = search.dish ? dishById.get(search.dish) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Food map of India"
        title="Taste your way across the map"
        text="Every state cooks differently. Pick one to see its signature dishes, what goes into them and why they matter."
        photo={photoFor("Hyderabadi biryani")}
        crumbs={[{ label: "Culture", to: "/culture" }, { label: "Food map" }]}
      />
      <Container className="py-12">
        <div className="grid gap-4">
          <FilterChips
            label="Type of dish"
            options={KINDS.map((k) => ({ value: k, label: dishKindLabels[k] }))}
            value={search.kind ?? null}
            onChange={(v) => set({ kind: v ?? undefined })}
            allLabel="All dishes"
          />
          <label className="inline-flex w-fit cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(search.veg)}
              onChange={(e) => set({ veg: e.target.checked ? "1" : undefined })}
              className="size-4 accent-[var(--color-primary)]"
            />
            <Leaf className="size-4 text-peacock" aria-hidden="true" /> Vegetarian only
          </label>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
          <div className="rounded-xl border border-border bg-card/40 p-4 md:p-8 lg:sticky lg:top-24">
            <IndiaMap
              label="Food map. Choose a state to see its dishes."
              intensity={intensity}
              selected={search.state ?? null}
              onSelect={(id) => set({ state: search.state === id ? undefined : id })}
              describe={(id) => {
                const n = pool.filter((d) => d.stateId === id).length;
                return n ? `${n} dish${n === 1 ? "" : "es"}` : "No dishes listed yet";
              }}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-3xl">
                {state ? `Dishes of ${state.name}` : "Signature dishes"}
              </h2>
              {state && (
                <button
                  type="button"
                  onClick={() => set({ state: undefined })}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-sm hover:border-primary"
                >
                  <X className="size-3.5" aria-hidden="true" /> All states
                </button>
              )}
            </div>
            {shown.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title={
                    state
                      ? `No ${search.veg ? "vegetarian " : ""}${search.kind ? dishKindLabels[search.kind].toLowerCase() + " " : ""}dishes listed for ${state.name}`
                      : "No dishes match"
                  }
                  text="Try clearing a filter or choosing a nearby state."
                />
              </div>
            ) : (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {shown.map((d) => (
                  <li key={d.id}>
                    <article className="group relative h-full overflow-hidden rounded-lg border border-border bg-card/50 transition-colors focus-within:border-primary hover:border-primary/60">
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                        <Photo photo={photoFor(d.wiki)} alt={d.name} fallbackLabel={d.name} />
                        <FavouriteToggle
                          refId={`dish:${d.id}`}
                          name={d.name}
                          className="absolute top-3 right-3 z-10"
                        />
                      </div>
                      <div className="p-4">
                        <p className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-primary uppercase">
                          {stateById.get(d.stateId)?.name} · {dishKindLabels[d.kind]}
                          {d.veg && (
                            <Leaf className="size-3 text-peacock" aria-label="Vegetarian" />
                          )}
                        </p>
                        <h3 className="mt-1 font-display text-xl">
                          <button
                            type="button"
                            onClick={() => set({ dish: d.id })}
                            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                          >
                            {d.name}
                          </button>
                        </h3>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                          {d.significance}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>

      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && set({ dish: undefined })}>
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
                  {dishKindLabels[open.kind]} · {open.veg ? "Vegetarian" : "Non-vegetarian"}
                </p>
                <DialogTitle className="mt-2 font-display text-3xl font-normal">
                  {open.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-base leading-relaxed text-foreground/85">
                  {open.significance}
                </DialogDescription>
                <p className="mt-5 text-sm font-medium">Key ingredients</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {open.ingredients.map((i) => (
                    <li key={i} className={cn("rounded-full bg-secondary px-3 py-1 text-sm")}>
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm">
                  From{" "}
                  <Link
                    to="/explore/$stateId"
                    params={{ stateId: open.stateId }}
                    className="text-primary hover:underline"
                  >
                    {stateById.get(open.stateId)?.name}
                  </Link>
                </p>
                <SaveBar refId={`dish:${open.id}`} name={open.name} className="mt-6" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
