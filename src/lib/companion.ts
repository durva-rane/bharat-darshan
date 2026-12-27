import { categoryLabels, destinations } from "@/content/destinations";
import { dishes } from "@/content/food";
import { festivals, monthNames } from "@/content/festivals";
import { languages } from "@/content/languages";
import { states } from "@/content/states";
import type { Category, Season } from "@/content/types";

import type { LinkTarget } from "./catalog";
import { estimate, formatINR, planTrip, seasonForMonth } from "./planner";
import { normalise } from "./search";

/**
 * The travel companion demo. It reads keywords from a message — places, months, interests,
 * durations, budgets — and answers from the site's own content. It is not a language model.
 */

export type CompanionReply = {
  text: string;
  refs?: string[];
  actions?: { label: string; link: LinkTarget }[];
};

const CATEGORY_WORDS: Record<Category, string[]> = {
  beach: ["beach", "beaches", "sea", "coast", "island", "islands", "swim", "snorkel"],
  mountain: [
    "mountain",
    "mountains",
    "hill",
    "hills",
    "himalaya",
    "himalayan",
    "snow",
    "trek",
    "trekking",
    "cool",
  ],
  wildlife: [
    "wildlife",
    "tiger",
    "tigers",
    "safari",
    "rhino",
    "lion",
    "birds",
    "birding",
    "animals",
    "jungle",
  ],
  heritage: [
    "heritage",
    "history",
    "historic",
    "fort",
    "forts",
    "palace",
    "palaces",
    "monument",
    "monuments",
    "unesco",
    "ruins",
    "architecture",
  ],
  adventure: [
    "adventure",
    "rafting",
    "paragliding",
    "camping",
    "thrill",
    "road trip",
    "waterfall",
    "waterfalls",
  ],
  spiritual: [
    "spiritual",
    "temple",
    "temples",
    "yoga",
    "meditation",
    "pilgrimage",
    "ashram",
    "monastery",
    "monasteries",
  ],
  city: ["city", "cities", "nightlife", "shopping", "urban", "markets"],
};

const SEASON_WORDS: Record<string, Season> = {
  winter: "winter",
  spring: "spring",
  summer: "summer",
  monsoon: "monsoon",
  rains: "monsoon",
  rainy: "monsoon",
};

function findMonth(text: string): number | undefined {
  const i = monthNames.findIndex((m) =>
    new RegExp(`\\b${m.toLowerCase()}\\b|\\b${m.slice(0, 3).toLowerCase()}\\b`).test(text),
  );
  return i >= 0 ? i + 1 : undefined;
}

function findDays(text: string): number | undefined {
  const m = text.match(/(\d{1,2})\s*(?:-|to)?\s*(?:day|days|night|nights)\b/);
  if (m) return Math.min(21, Math.max(1, Number(m[1])));
  if (/\bweekend\b/.test(text)) return 2;
  if (/\btwo weeks|fortnight\b/.test(text)) return 14;
  if (/\b(a|one) week\b/.test(text)) return 7;
  return undefined;
}

function findBudget(text: string): number | undefined {
  const m = text.match(
    /(?:₹|rs\.?|inr|under|budget(?: of)?|around)\s*([\d,]+(?:\.\d+)?)\s*(k|lakh|lac)?/,
  );
  if (!m) return undefined;
  let n = Number(m[1]!.replace(/,/g, ""));
  if (m[2] === "k") n *= 1000;
  if (m[2] === "lakh" || m[2] === "lac") n *= 100000;
  return n >= 1000 ? n : undefined;
}

function findPeople(text: string): number | undefined {
  const m = text.match(/(\d{1,2})\s*(?:people|persons|travellers|travelers|adults|of us|friends)/);
  if (m) return Number(m[1]);
  if (/\b(couple|honeymoon|two of us|my partner|my wife|my husband)\b/.test(text)) return 2;
  if (/\b(solo|alone|by myself)\b/.test(text)) return 1;
  if (/\bfamily\b/.test(text)) return 4;
  return undefined;
}

function findPlace(text: string): { kind: "state" | "dest"; id: string; name: string } | undefined {
  const dest = destinations.find((d) => {
    const names = [d.name, d.name.split(/[,(&]/)[0]!.trim()].map(normalise);
    return names.some((n) => n.length > 3 && text.includes(n));
  });
  if (dest) return { kind: "dest", id: dest.id, name: dest.name };
  const state = states.find((s) => {
    const n = normalise(s.name.split(" & ")[0]!);
    return text.includes(n) || text.includes(normalise(s.name));
  });
  if (state) return { kind: "state", id: state.id, name: state.name };
  return undefined;
}

const hasAny = (text: string, words: string[]) =>
  words.some((w) => new RegExp(`\\b${w}\\b`).test(text));

export function reply(message: string): CompanionReply {
  const text = normalise(message);
  if (!text.trim())
    return { text: "Ask me anything about travelling in India — a place, a month, a budget." };

  const place = findPlace(text);
  const month = findMonth(text);
  const seasonWord = Object.keys(SEASON_WORDS).find((w) => text.includes(w));
  const season = month ? seasonForMonth(month) : seasonWord ? SEASON_WORDS[seasonWord] : undefined;
  const interests = (Object.keys(CATEGORY_WORDS) as Category[]).filter((c) =>
    hasAny(text, CATEGORY_WORDS[c]),
  );
  const days = findDays(text);
  const budget = findBudget(text);
  const people = findPeople(text);

  if (/^(hi|hello|hey|namaste|vanakkam|hola)\b/.test(text) && text.split(/\s+/).length <= 3) {
    return {
      text: "Namaste! I can suggest places by interest or month, outline a trip, or tell you what to eat and which festivals are on. Try “Beaches in December” or “Plan 5 days in Rajasthan for 2 people under 50k”.",
    };
  }

  // Language help
  if (/\b(how (do|to) (i )?say|phrase|phrases|language|greet|greeting)\b/.test(text)) {
    const lang =
      languages.find((l) => text.includes(l.name.toLowerCase())) ??
      (place?.kind === "state" ? languages.find((l) => l.stateIds.includes(place.id)) : undefined);
    if (lang) {
      const [hello, thanks] = lang.phrases;
      return {
        text: `In ${lang.name}, “hello” is ${hello!.roman} (${hello!.native}, said ${hello!.sounds}) and “thank you” is ${thanks!.roman} (${thanks!.sounds}).`,
        actions: [
          {
            label: `More ${lang.name} phrases`,
            link: { to: "/culture/languages", search: { lang: lang.id } },
          },
        ],
      };
    }
    return {
      text: `I can help with greetings in ${languages.length} Indian languages.`,
      actions: [{ label: "Open the language explorer", link: { to: "/culture/languages" } }],
    };
  }

  // Food
  if (
    /\b(eat|food|dish|dishes|cuisine|try|street food|sweets?)\b/.test(text) &&
    !/\bplan|itinerary\b/.test(text)
  ) {
    const stateId =
      place?.kind === "state"
        ? place.id
        : place
          ? destinations.find((d) => d.id === place.id)?.stateId
          : undefined;
    const list = stateId
      ? dishes.filter((d) => d.stateId === stateId)
      : dishes.filter((d) => (/\bveg/.test(text) ? d.veg : true)).slice(0, 4);
    if (list.length) {
      return {
        text: stateId
          ? `In ${states.find((s) => s.id === stateId)?.name}, don't miss ${list.map((d) => d.name).join(", ")}.`
          : `A few dishes to start with: ${list.map((d) => d.name).join(", ")}. Tell me a state for local specialities.`,
        refs: list.slice(0, 4).map((d) => `dish:${d.id}`),
        actions: [
          {
            label: "Open the food map",
            link: { to: "/culture/food", search: stateId ? { state: stateId } : {} },
          },
        ],
      };
    }
  }

  // Festivals
  if (/\b(festival|festivals|celebration|celebrate|holi|diwali|puja)\b/.test(text)) {
    const list = festivals.filter(
      (f) =>
        (!month || f.months.includes(month)) &&
        (!place || place.kind !== "state" || f.stateIds.includes(place.id) || f.nationwide),
    );
    if (list.length) {
      return {
        text: `${month ? `In ${monthNames[month - 1]}` : "Some highlights"}${place?.kind === "state" ? ` around ${place.name}` : ""}: ${list
          .slice(0, 5)
          .map((f) => f.name)
          .join(", ")}. Lunar festival dates shift each year, so check the exact date.`,
        refs: list.slice(0, 4).map((f) => `festival:${f.id}`),
        actions: [
          {
            label: "Open the festival calendar",
            link: { to: "/culture/festivals", search: month ? { month: String(month) } : {} },
          },
        ],
      };
    }
  }

  // Itinerary
  if (/\b(plan|itinerary|trip|route|days?|week)\b/.test(text) && (place || days)) {
    const destination = place
      ? `${place.kind}:${place.id}`
      : interests.includes("beach")
        ? "region:South"
        : "region:North";
    const startMonth = month ?? new Date().getMonth() + 2;
    const start = new Date();
    start.setMonth(startMonth - 1, 10);
    if (start < new Date()) start.setFullYear(start.getFullYear() + 1);
    const input = {
      destination,
      startDate: start.toISOString().slice(0, 10),
      days: days ?? 5,
      travellers: people ?? 2,
      budget: budget ?? 60000,
      interests: interests.length ? interests : (["heritage", "city"] as Category[]),
      pace: "balanced" as const,
      comfort:
        budget && people && budget / people / (days ?? 5) < 3000
          ? ("budget" as const)
          : ("mid" as const),
    };
    const result = planTrip(input);
    if (result.ok) {
      const it = result.itinerary;
      const stops = [...new Set(it.days.map((d) => d.destId))];
      const cost = estimate(it);
      return {
        text: `Here's a rough ${input.days}-day outline for ${input.travellers} ${input.travellers === 1 ? "person" : "people"}: ${stops
          .map((id) => destinations.find((d) => d.id === id)?.name)
          .join(
            " → ",
          )}. Estimated ${formatINR(cost.total)} at ${input.comfort === "mid" ? "mid-range" : "budget"} comfort${budget ? ` against your ${formatINR(budget)} budget` : ""}. Open it in the planner to see each day, edit and save it.`,
        refs: stops.slice(0, 3).map((id) => `dest:${id}`),
        actions: [
          { label: "Open in the trip planner", link: { to: "/plan", search: { to: destination } } },
        ],
      };
    }
  }

  // Recommendations by interest, season or place
  if (interests.length || season || place) {
    let pool = destinations;
    if (place?.kind === "state") pool = pool.filter((d) => d.stateId === place.id);
    if (place?.kind === "dest") {
      const d = destinations.find((x) => x.id === place.id)!;
      return {
        text: `${d.name}: ${d.tagline.toLowerCase()}. ${d.description} Best in ${d.seasons.join(", ")}; plan ${d.idealDays} ${d.idealDays === 1 ? "day" : "days"}.`,
        refs: [`dest:${d.id}`],
        actions: [
          {
            label: `Read about ${d.name}`,
            link: { to: "/destinations/$id", params: { id: d.id } },
          },
          { label: "Plan a trip here", link: { to: "/plan", search: { to: `dest:${d.id}` } } },
        ],
      };
    }
    if (interests.length)
      pool = pool.filter((d) => interests.some((i) => d.categories.includes(i)));
    if (season) pool = pool.filter((d) => d.seasons.includes(season));
    if (/\b(offbeat|hidden|quiet|less known|lesser known|unexplored|crowd)\b/.test(text))
      pool = pool.filter((d) => d.gem);
    if (pool.length) {
      const picks = pool.slice(0, 4);
      return {
        text: `${interests.length ? `For ${interests.map((i) => categoryLabels[i].toLowerCase()).join(" and ")}` : "Good options"}${season ? ` in ${month ? monthNames[month - 1] : season}` : ""}${place ? ` in ${place.name}` : ""}, I'd look at ${picks.map((d) => d.name).join(", ")}.`,
        refs: picks.map((d) => `dest:${d.id}`),
        actions: [
          {
            label: "See more on the map",
            link: { to: "/explore", search: interests[0] ? { cat: interests[0] } : {} },
          },
        ],
      };
    }
    return {
      text: "I couldn't find a match for that combination. Try a different month or interest.",
    };
  }

  return {
    text: "I'm a simple rule-based guide, so I work best with keywords: a place (Kerala, Hampi), a month or season, an interest (beaches, wildlife, temples), a length (5 days) or a budget (under 40k).",
    actions: [{ label: "Take the travel quiz instead", link: { to: "/plan/quiz" } }],
  };
}
