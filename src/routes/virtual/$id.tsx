import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { AppLink } from "@/components/site/AppLink";
import { Breadcrumbs, Container, EmptyState } from "@/components/site/Layout";
import { Photo, PhotoCredit } from "@/components/site/Photo";
import { SaveBar } from "@/components/site/SaveButtons";
import { Button } from "@/components/ui/button";
import { stateById } from "@/content/states";
import { cn } from "@/lib/utils";
import { fetchGallery } from "@/lib/gallery";

/** Seconds each photo stays up when the slideshow plays. */
const SLIDE_SECONDS = 7;

export const Route = createFileRoute("/virtual/$id")({
  loader: async ({ params }) => {
    const [{ destinationById }, { photoWalk }, { photoWalks }] = await Promise.all([
      import("@/content/destinations"),
      import("@/lib/virtual"),
      import("@/content/virtual"),
    ]);
    const destination = destinationById.get(params.id);
    if (!destination || !photoWalks.includes(params.id)) throw notFound();
    const slides = photoWalk(destination, await fetchGallery({ data: destination.wiki }));
    if (slides.length === 0) throw notFound();
    return { destination, slides };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Photo walk: ${loaderData.destination.name} | Virtual India | Bharat Darshan` },
          { name: "description", content: loaderData.destination.description },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="There's no photo walk for this place yet"
        text="Pick one of the walks on the Virtual India page."
        action={
          <Link
            to="/virtual"
            className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground"
          >
            Back to Virtual India
          </Link>
        }
      />
    </Container>
  ),
  component: PhotoWalkPage,
});

function PhotoWalkPage() {
  const { destination: d, slides } = Route.useLoaderData();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const slide = slides[index]!;
  const count = slides.length;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [role=menu]")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => go(1), SLIDE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, index, go]);

  return (
    <div className="pt-24 pb-20">
      <Container>
        <Breadcrumbs items={[{ label: "Virtual India", to: "/virtual" }, { label: d.name }]} />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
              Photo walk · {stateById.get(d.stateId)?.name}
            </p>
            <h1 className="mt-3 font-display text-4xl md:text-5xl">{d.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Ordinary photographs in sequence, not a 360° view.
            </p>
          </div>
          <SaveBar refId={`dest:${d.id}`} name={d.name} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted md:aspect-[16/10]">
            {slides.map((s, i) => (
              <div
                key={s.photo.file}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none",
                  i === index ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                aria-hidden={i !== index}
              >
                {Math.abs(i - index) <= 1 || (index === 0 && i === count - 1) ? (
                  <Photo
                    photo={s.photo}
                    alt={s.photo.caption || `${d.name}, photo ${i + 1}`}
                    large
                    eager={i === 0}
                    className="object-contain"
                  />
                ) : null}
              </div>
            ))}
            <PhotoCredit photo={slide.photo} className="absolute right-2 bottom-2" />
          </div>

          <aside
            className="flex flex-col rounded-lg border border-border bg-card p-6"
            aria-live="polite"
          >
            <p className="font-display text-sm text-primary">
              {index + 1} / {count}
            </p>
            <p className="mt-4 flex-1 text-base leading-relaxed">
              {slide.text ?? `A view of ${d.name}.`}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                aria-label="Previous photo"
                onClick={() => go(-1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button size="icon" variant="outline" aria-label="Next photo" onClick={() => go(1)}>
                <ChevronRight className="size-4" />
              </Button>
              <Button
                variant="secondary"
                aria-pressed={playing}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                {playing ? "Pause" : "Play slideshow"}
              </Button>
            </div>
            <AppLink
              link={{ to: "/destinations/$id", params: { id: d.id } }}
              className="mt-6 text-sm text-primary hover:underline"
            >
              Full guide to {d.name} →
            </AppLink>
          </aside>
        </div>

        <ol className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="All photos">
          {slides.map((s, i) => (
            <li key={s.photo.file} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block h-16 w-24 overflow-hidden rounded-md ring-2 transition focus-visible:outline-none focus-visible:ring-primary",
                  i === index ? "ring-primary" : "ring-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Photo photo={s.photo} alt="" sizes="96px" />
              </button>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
