import { cultureById, cultureCategoryLabels, cultureEntries } from "@/content/culture";
import { categoryLabels, destinationById, destinations } from "@/content/destinations";
import { experienceById, experienceCategoryLabels, experiences } from "@/content/experiences";
import { dishById, dishes } from "@/content/food";
import { festivalById, festivals, monthNames } from "@/content/festivals";
import { dynasties, dynastyById } from "@/content/history";
import { languageById, languages } from "@/content/languages";
import type { CatalogKind } from "@/content/labels";
import { photoFor, type Photo } from "@/content/media";
import { stateById, states } from "@/content/states";

/** A link target inside the app, passed to <AppLink>. */
export type LinkTarget = {
  to: string;
  params?: Record<string, string>;
  search?: Record<string, string | undefined>;
};

export { kindLabels, type CatalogKind } from "@/content/labels";

export type CatalogItem = {
  ref: string;
  kind: CatalogKind;
  id: string;
  title: string;
  subtitle: string;
  /** Extra words that should match in search, such as categories or months. */
  keywords: string;
  link: LinkTarget;
  photo?: Photo | undefined;
};

const stateName = (id: string) => stateById.get(id)?.name ?? "";

function destItem(id: string): CatalogItem | undefined {
  const d = destinationById.get(id);
  if (!d) return undefined;
  return {
    ref: `dest:${d.id}`,
    kind: "dest",
    id: d.id,
    title: d.name,
    subtitle: `${stateName(d.stateId)} · ${d.categories.map((c) => categoryLabels[c]).join(", ")}`,
    keywords: [
      d.tagline,
      d.categories.join(" "),
      d.heritage
        ? `heritage monument ${d.heritage.kind} ${d.heritage.unesco ? "unesco world heritage" : ""}`
        : "",
      d.gem ? "hidden gem offbeat" : "",
      d.activities.join(" "),
    ].join(" "),
    link: { to: "/destinations/$id", params: { id: d.id } },
    photo: photoFor(d.wiki),
  };
}

function stateItem(id: string): CatalogItem | undefined {
  const s = stateById.get(id);
  if (!s) return undefined;
  const lead = destinations.find((d) => d.stateId === s.id);
  return {
    ref: `state:${s.id}`,
    kind: "state",
    id: s.id,
    title: s.name,
    subtitle: `${s.type} · Capital: ${s.capital}`,
    keywords: `${s.region} ${s.tagline} ${s.languages.join(" ")} state city`,
    link: { to: "/explore/$stateId", params: { stateId: s.id } },
    photo: lead ? photoFor(lead.wiki) : undefined,
  };
}

function cultureItem(id: string): CatalogItem | undefined {
  const c = cultureById.get(id);
  if (!c) return undefined;
  return {
    ref: `culture:${c.id}`,
    kind: "culture",
    id: c.id,
    title: c.name,
    subtitle: `${cultureCategoryLabels[c.category]} · ${c.region}`,
    keywords: `${c.summary} ${c.category} ${c.stateIds.map(stateName).join(" ")}`,
    link: { to: "/culture/$id", params: { id: c.id } },
    photo: photoFor(c.wiki),
  };
}

function festivalItem(id: string): CatalogItem | undefined {
  const f = festivalById.get(id);
  if (!f) return undefined;
  return {
    ref: `festival:${f.id}`,
    kind: "festival",
    id: f.id,
    title: f.name,
    subtitle: `${f.months.map((m) => monthNames[m - 1]).join(" / ")} · ${f.nationwide ? "Across India" : f.stateIds.map(stateName).join(", ")}`,
    keywords: `${f.summary} festival ${f.religion ?? ""} ${f.stateIds.map(stateName).join(" ")}`,
    link: { to: "/culture/festivals", search: { festival: f.id } },
    photo: photoFor(f.wiki),
  };
}

function dishItem(id: string): CatalogItem | undefined {
  const d = dishById.get(id);
  if (!d) return undefined;
  return {
    ref: `dish:${d.id}`,
    kind: "dish",
    id: d.id,
    title: d.name,
    subtitle: `${stateName(d.stateId)} · ${d.veg ? "Vegetarian" : "Non-vegetarian"}`,
    keywords: `food cuisine dish ${d.kind} ${d.ingredients.join(" ")}`,
    link: { to: "/culture/food", search: { state: d.stateId, dish: d.id } },
    photo: photoFor(d.wiki),
  };
}

function expItem(id: string): CatalogItem | undefined {
  const e = experienceById.get(id);
  if (!e) return undefined;
  return {
    ref: `exp:${e.id}`,
    kind: "exp",
    id: e.id,
    title: e.name,
    subtitle: `${e.place} · ${experienceCategoryLabels[e.category]}`,
    keywords: `${e.summary} experience activity ${e.category} ${stateName(e.stateId)}`,
    link: { to: "/experiences/$id", params: { id: e.id } },
    photo: photoFor(e.wiki),
  };
}

function langItem(id: string): CatalogItem | undefined {
  const l = languageById.get(id);
  if (!l) return undefined;
  return {
    ref: `lang:${l.id}`,
    kind: "lang",
    id: l.id,
    title: `${l.name} (${l.nativeName})`,
    subtitle: `${l.script} script · ${l.stateIds.slice(0, 3).map(stateName).join(", ")}`,
    keywords: `language phrases greeting ${l.phrases.map((p) => p.roman).join(" ")}`,
    link: { to: "/culture/languages", search: { lang: l.id } },
  };
}

function dynastyItem(id: string): CatalogItem | undefined {
  const d = dynastyById.get(id);
  if (!d) return undefined;
  return {
    ref: `dynasty:${d.id}`,
    kind: "dynasty",
    id: d.id,
    title: d.name,
    subtitle: `${d.period} · ${d.capital}`,
    keywords: `history dynasty kingdom empire ${d.summary}`,
    link: { to: "/heritage", search: { dynasty: d.id } },
    photo: photoFor(d.wiki),
  };
}

const resolvers: Record<CatalogKind, (id: string) => CatalogItem | undefined> = {
  dest: destItem,
  state: stateItem,
  culture: cultureItem,
  festival: festivalItem,
  dish: dishItem,
  exp: expItem,
  lang: langItem,
  dynasty: dynastyItem,
};

export function resolveRef(ref: string): CatalogItem | undefined {
  const [kind, ...rest] = ref.split(":");
  const resolver = resolvers[kind as CatalogKind];
  return resolver ? resolver(rest.join(":")) : undefined;
}

let everything: CatalogItem[] | null = null;

export function allItems(): CatalogItem[] {
  if (everything) return everything;
  everything = [
    ...states.map((s) => stateItem(s.id)),
    ...destinations.map((d) => destItem(d.id)),
    ...cultureEntries.map((c) => cultureItem(c.id)),
    ...festivals.map((f) => festivalItem(f.id)),
    ...dishes.map((d) => dishItem(d.id)),
    ...experiences.map((e) => expItem(e.id)),
    ...languages.map((l) => langItem(l.id)),
    ...dynasties.map((d) => dynastyItem(d.id)),
  ].filter((item): item is CatalogItem => Boolean(item));
  return everything;
}
