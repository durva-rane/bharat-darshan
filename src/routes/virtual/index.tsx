import { createFileRoute } from "@tanstack/react-router";
import { Images, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AppLink } from "@/components/site/AppLink";
import { Container, PageHeader, SectionHeading } from "@/components/site/Layout";
import { Photo, PhotoCredit } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import { PanoramaViewer } from "@/components/virtual/PanoramaViewer";
import { VideoCard } from "@/components/virtual/VideoCard";
import { destinationById } from "@/content/destinations";
import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import { panoramas, story, videos, virtualPage } from "@/content/virtual";
import { fetchWalkGalleryFiles } from "@/lib/gallery";
import { availableWalks } from "@/lib/virtual";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/virtual/")({
  loader: () => fetchWalkGalleryFiles(),
  head: async () => {
    const { virtualPage } = await import("@/content/virtual");
    return {
      meta: [
        { title: "Virtual India — 360° panoramas, films and photo walks | Bharat Darshan" },
        { name: "description", content: virtualPage.text },
      ],
    };
  },
  component: VirtualPage,
});

function VirtualPage() {
  const [current, setCurrent] = useState(0);
  const pano = panoramas[current]!;
  const walks = availableWalks(Route.useLoaderData());

  return (
    <>
      <PageHeader
        eyebrow={virtualPage.eyebrow}
        title={virtualPage.title}
        text={virtualPage.text}
        photo={photoFor("Hampi")}
        crumbs={[{ label: "Virtual India" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="#panoramas">Look around in 360°</a>
          </Button>
          <Button asChild variant="outline">
            <a href="#story">Scroll through history</a>
          </Button>
        </div>
      </PageHeader>

      <Container className="py-8">
        <p className="flex max-w-3xl gap-3 rounded-lg border border-border bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          {virtualPage.honesty}
        </p>
      </Container>

      <section id="panoramas" className="scroll-mt-24 py-12">
        <Container>
          <SectionHeading {...virtualPage.panoramas} />
          <div role="tablist" aria-label="Choose a panorama" className="mt-8 flex flex-wrap gap-2">
            {panoramas.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={i === current}
                aria-controls="panorama-panel"
                onClick={() => setCurrent(i)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === current
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary hover:text-primary",
                )}
              >
                {p.place}
              </button>
            ))}
          </div>
          <div id="panorama-panel" role="tabpanel" className="mt-6">
            <PanoramaViewer pano={pano} />
            <p className="mt-3 text-sm">
              {pano.destinationId ? (
                <AppLink
                  link={{ to: "/destinations/$id", params: { id: pano.destinationId } }}
                  className="text-primary hover:underline"
                >
                  Plan a visit: {destinationById.get(pano.destinationId)?.name} →
                </AppLink>
              ) : (
                <AppLink
                  link={{ to: "/explore/$stateId", params: { stateId: pano.stateId } }}
                  className="text-primary hover:underline"
                >
                  More in {stateById.get(pano.stateId)?.name} →
                </AppLink>
              )}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionHeading {...virtualPage.videos} />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionHeading {...virtualPage.walks} />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {walks.map(({ destination: d, photos }) => (
              <li key={d.id}>
                <article className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg ring-1 ring-border focus-within:ring-2 focus-within:ring-primary">
                  <Photo
                    photo={photoFor(d.wiki)}
                    alt=""
                    fallbackLabel={d.name}
                    className="-z-10 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/30 to-transparent" />
                  <div className="p-4">
                    <p className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-primary uppercase">
                      <Images className="size-3" aria-hidden="true" /> {photos} photos
                    </p>
                    <h3 className="mt-1 font-display text-xl leading-tight">
                      <AppLink
                        link={{ to: "/virtual/$id", params: { id: d.id } }}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                      >
                        {d.name}
                      </AppLink>
                    </h3>
                    <p className="text-xs text-foreground/75">{stateById.get(d.stateId)?.name}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Story />
    </>
  );
}

/** Scroll storytelling: the photo on the left follows whichever chapter is in view. */
function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset["index"]));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="scroll-mt-24 border-t border-border bg-paper py-20 text-ink">
      <Container>
        <SectionHeading eyebrow="A story in places" title={story.title} text={story.text} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div
            className="sticky top-24 hidden h-[70vh] overflow-hidden rounded-lg lg:block"
            aria-hidden="true"
          >
            {story.chapters.map((c, i) => {
              const d = destinationById.get(c.destinationId);
              return (
                <div
                  key={c.destinationId}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <Photo
                    photo={d ? photoFor(d.wiki) : undefined}
                    alt=""
                    large={i === active}
                    fallbackLabel={d?.name}
                  />
                </div>
              );
            })}
            <span className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 font-display text-sm text-foreground">
              {story.chapters[active]?.era}
            </span>
          </div>
          <ol className="grid gap-[30vh] pb-[20vh] lg:pt-[10vh]">
            {story.chapters.map((c, i) => {
              const d = destinationById.get(c.destinationId);
              const photo = d ? photoFor(d.wiki) : undefined;
              return (
                <li
                  key={c.destinationId}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  data-index={i}
                  className={cn(
                    "transition-opacity duration-500 motion-reduce:transition-none",
                    i === active ? "lg:opacity-100" : "lg:opacity-40",
                  )}
                >
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-lg lg:hidden">
                    <Photo photo={photo} alt="" fallbackLabel={d?.name} />
                  </div>
                  <p className="text-xs font-medium tracking-[0.28em] text-vermilion uppercase">
                    {String(i + 1).padStart(2, "0")} · {c.era}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                    {c.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/80">{c.text}</p>
                  {d && (
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                      <AppLink
                        link={{ to: "/destinations/$id", params: { id: d.id } }}
                        className="font-medium text-vermilion hover:underline"
                      >
                        Visit {d.name} →
                      </AppLink>
                      {photo && <PhotoCredit photo={photo} className="bg-ink/5 text-ink/70" />}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
