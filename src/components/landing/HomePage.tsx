import { ClientOnly, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";

import kathakali from "@/assets/gen/kathakali.jpg";
import { TiltCard } from "@/components/landing/TiltCard";
import { AppLink } from "@/components/site/AppLink";
import { SectionHeading } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { homeText, indiaHi } from "@/content/hindi";
import {
  culture as cultureEn,
  facts as factsEn,
  hero as heroEn,
  modules as modulesEn,
  places as placesEn,
  trails as trailsEn,
} from "@/content/india";
import type { HomeData } from "@/lib/home-data";
import { localisedTo, monthName, seasonLabel, stateName, useLocale } from "@/lib/i18n";

// three.js is browser-only: load the scene lazily so it never runs during server rendering.
const HeritageScene = lazy(() => import("@/components/landing/HeritageScene"));

/** Start the 3D scene once the browser is idle, or after this long at the latest. */
const SCENE_START_TIMEOUT_MS = 2500;

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * Whether to load the 3D hero (three.js, the largest download on the site). It waits until the
 * page is idle so the headline and photos come first, and is skipped for visitors who have asked
 * to save data or are on a 2G connection; they see the painted dusk background instead.
 */
function useSceneAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (connection?.saveData || /2g$/.test(connection?.effectiveType ?? "")) return;
    const start = () => setAllowed(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: SCENE_START_TIMEOUT_MS });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(start, SCENE_START_TIMEOUT_MS / 2);
    return () => clearTimeout(timer);
  }, []);
  return allowed;
}

/** The home page, in English (/) or Hindi (/hi). */
export function HomePage({ data }: { data: HomeData }) {
  return (
    <div className="bg-background text-foreground">
      <Hero />
      <Facts />
      <Modules photos={data.modulePhotos} />
      <Places count={data.placeCount} />
      <Culture />
      <ThisSeason data={data} />
      <Trails />
      <Closing />
    </div>
  );
}

function Hero() {
  const sceneAllowed = useSceneAllowed();
  const locale = useLocale();
  const hero = locale === "hi" ? indiaHi.hero : heroEn;
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-dusk">
      <ClientOnly fallback={null}>
        {sceneAllowed && (
          <Suspense fallback={null}>
            <HeritageScene />
          </Suspense>
        )}
      </ClientOnly>
      {/* Scrims keep the headline readable over the sky */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/80 via-background/25 via-45% to-transparent to-70% md:bg-linear-to-r md:from-background/85 md:via-background/30 md:via-40% md:to-60%" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-6 pt-28 pb-28 md:justify-center-safe md:px-10 md:pt-32 md:pb-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-balance sm:text-6xl md:mt-6 lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 md:mt-6 md:text-lg">
            {hero.text}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-9">
            <Link
              to={localisedTo("/explore", locale)}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {hero.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/plan"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3.5 text-sm font-medium underline-offset-8 hover:text-primary hover:underline"
            >
              {hero.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const locale = useLocale();
  const facts = factsEn.map((f, i) =>
    locale === "hi" ? { ...f, label: indiaHi.facts[i] ?? f.label } : f,
  );
  return (
    <section aria-label={homeText[locale].factsLabel} className="border-b border-border">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:grid-cols-4 md:px-10">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse gap-2">
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="font-display text-4xl text-primary md:text-5xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Modules({ photos }: { photos: HomeData["modulePhotos"] }) {
  const locale = useLocale();
  const t = homeText[locale];
  const modules = modulesEn.map((m, i) =>
    locale === "hi" ? { ...m, ...indiaHi.modules[i], to: localisedTo(m.to, locale) } : m,
  );
  const [lead, ...rest] = modules;
  return (
    <section aria-labelledby="modules-title" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium tracking-[0.32em] uppercase opacity-80">
          {t.modulesEyebrow}
        </p>
        <h2
          id="modules-title"
          className="mt-4 max-w-2xl font-display text-4xl leading-tight text-balance md:text-5xl"
        >
          {t.modulesTitle}
        </h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-6">
          {[lead!, ...rest].map((m, i) => (
            <li
              key={m.to}
              className={
                i === 0 ? "md:col-span-3 md:row-span-2" : i < 3 ? "md:col-span-3" : "md:col-span-2"
              }
            >
              <Link
                to={m.to}
                className="group relative isolate flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-lg p-6 ring-1 ring-border focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Photo
                  photo={photos[i]}
                  alt=""
                  className="-z-20 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 to-background/10" />
                <h3 className={i === 0 ? "font-display text-4xl" : "font-display text-2xl"}>
                  {m.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/85">{m.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary">
                  {t.open}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Places({ count }: { count: number }) {
  const locale = useLocale();
  const t = homeText[locale];
  const places = placesEn.map((p, i) =>
    locale === "hi"
      ? { ...p, ...indiaHi.places[i], id: p.destinationId }
      : { ...p, id: p.destinationId },
  );
  return (
    <section id="places" className="scroll-mt-20 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={t.placesEyebrow} title={t.placesTitle} text={t.placesText} />
          <Link
            to={localisedTo("/explore", locale)}
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            {t.seeAllPlaces(count)} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <li key={place.id}>
              <TiltCard className="relative aspect-[4/5] rounded-lg shadow-lift">
                <img
                  src={place.image}
                  alt={place.alt}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="absolute inset-0 size-full rounded-lg object-cover"
                />
                <div className="absolute inset-0 rounded-lg bg-linear-to-t from-background via-background/30 to-transparent" />
                <div className="tilt-lift absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium tracking-[0.24em] text-primary uppercase">
                    {place.kind}
                  </p>
                  <h3 className="mt-2 font-display text-3xl">
                    <AppLink
                      link={{ to: "/destinations/$id", params: { id: place.destinationId } }}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      {place.name}
                    </AppLink>
                  </h3>
                  <p className="text-sm text-foreground/80">{place.region}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">{place.blurb}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Culture() {
  const locale = useLocale();
  const t = homeText[locale];
  const culture = cultureEn.map((c, i) => (locale === "hi" ? { ...c, ...indiaHi.culture[i] } : c));
  return (
    <section id="culture" className="scroll-mt-20 bg-paper px-6 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <TiltCard className="relative mx-auto aspect-[4/5] w-full max-w-md rounded-lg shadow-lift">
          <img
            src={kathakali}
            alt={t.kathakaliAlt}
            loading="lazy"
            width={800}
            height={1000}
            className="absolute inset-0 size-full rounded-lg object-cover"
          />
          <p className="tilt-lift absolute -right-3 -bottom-4 rounded-md bg-vermilion px-4 py-2 font-display text-lg text-accent-foreground md:-right-6">
            {t.kathakaliCaption}
          </p>
        </TiltCard>
        <div>
          <SectionHeading eyebrow={t.cultureEyebrow} title={t.cultureTitle} text={t.cultureText} />
          <dl className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {culture.map((item) => (
              <div key={item.category} className="group relative border-t border-ink/20 pt-5">
                <dt className="font-display text-2xl text-vermilion">
                  <Link
                    to="/culture"
                    search={{ category: item.category }}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:outline-none"
                  >
                    {item.title}
                  </Link>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/culture"
            className="mt-12 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ink/90"
          >
            {t.openCultureHub} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** What to do this month: seasonal places and festivals, computed from today's date. */
function ThisSeason({ data }: { data: HomeData }) {
  const locale = useLocale();
  const t = homeText[locale];
  const { month, season, picks, festivals: monthFestivals } = data;

  return (
    <section aria-labelledby="season-title" className="border-y border-border px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div>
          <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
            {t.rightNow}
          </p>
          <h2
            id="season-title"
            className="mt-4 font-display text-4xl leading-tight md:text-5xl"
            suppressHydrationWarning
          >
            {t.goodIn(monthName(month, locale), seasonLabel(season, locale))}
          </h2>
          <ul className="mt-8 grid gap-3">
            {picks.map((d) => (
              <li key={d.id}>
                <AppLink
                  link={{ to: "/destinations/$id", params: { id: d.id } }}
                  className="group flex items-center gap-4 rounded-lg border border-border p-3 hover:border-primary"
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-md">
                    <Photo photo={d.photo} alt="" sizes="56px" fallbackLabel={d.name[0]} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl">{d.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {stateName(d.stateId, locale)} · {d.tagline}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-4 text-primary transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </AppLink>
              </li>
            ))}
          </ul>
          <Link
            to="/plan/seasons"
            className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            {t.openSeasons} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
            {t.festivalsThisMonth}
          </p>
          <ul className="mt-8 grid gap-4">
            {monthFestivals.length === 0 && (
              <li className="text-muted-foreground">{t.quietMonth}</li>
            )}
            {monthFestivals.map((f) => (
              <li key={f.id} className="border-t border-border pt-4">
                <Link to="/culture/festivals" search={{ festival: f.id }} className="group block">
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {f.months.map((m) => monthName(m, locale)).join(" / ")}
                  </span>
                  <span className="mt-1 block font-display text-2xl group-hover:text-primary">
                    {f.name}
                  </span>
                  <span className="mt-1 block text-sm text-foreground/80">{f.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/culture/festivals"
            className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            {t.fullCalendar} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Trails() {
  const locale = useLocale();
  const t = homeText[locale];
  const trails = trailsEn.map((tr, i) => (locale === "hi" ? { ...tr, ...indiaHi.trails[i] } : tr));
  return (
    <section id="trails" className="scroll-mt-20 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.trailsEyebrow} title={t.trailsTitle} text={t.trailsText} />
        <ol className="mt-14 border-t border-border">
          {trails.map((trail, index) => (
            <li key={trail.plan} className="border-b border-border">
              <Link
                to="/plan"
                search={{ to: trail.plan }}
                className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_8rem] md:gap-x-10"
              >
                <span className="font-display text-xl text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl group-hover:text-primary md:text-3xl">
                  {trail.title}
                </h3>
                <p className="col-start-2 text-sm text-muted-foreground md:col-start-3 md:text-base">
                  {trail.route}
                </p>
                <span className="col-start-2 inline-flex items-center gap-1 text-xs tracking-[0.24em] text-peacock uppercase md:col-start-4 md:justify-end">
                  {trail.theme}
                  <ArrowUpRight
                    className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Closing() {
  const t = homeText[useLocale()];
  return (
    <section className="px-6 pt-8 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="max-w-3xl font-display text-4xl leading-tight text-balance md:text-6xl">
          {t.closing}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/plan/quiz"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            {t.firstStop}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            to="/hidden-gems"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/40 px-7 py-3.5 text-sm hover:border-primary hover:text-primary"
          >
            {t.wanderOff}
          </Link>
        </div>
      </div>
    </section>
  );
}
