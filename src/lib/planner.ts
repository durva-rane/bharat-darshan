import { destinationById, destinations } from "@/content/destinations";
import { dishes } from "@/content/food";
import { stateById } from "@/content/states";
import type { Category, Destination, Season } from "@/content/types";

import { destinationCoords, distanceKm } from "./geo";

/**
 * Rule-based trip planner. No AI is involved: stops are scored against the traveller's
 * interests and season, routed nearest-first, and costed from the indicative rates below.
 */

// Indicative daily rates in rupees. Tune here; everything else derives from these.
export const RATES = {
  /** Per room per night; rooms hold two travellers. */
  room: { budget: 1500, mid: 4500, luxury: 15000 },
  /** Per person per day. */
  food: { budget: 600, mid: 1500, luxury: 4000 },
  /** Per person per day: local transport, guides and entry tickets. */
  local: { budget: 400, mid: 1000, luxury: 2500 },
  /** Per person per kilometre by road or rail, and per flight. */
  roadPerKm: { budget: 2, mid: 5, luxury: 14 },
  railPerKm: { budget: 1.2, mid: 2.6, luxury: 5 },
  flight: { budget: 4500, mid: 6500, luxury: 14000 },
  /** Destination cost level multiplies room rates. */
  costLevel: { 1: 0.8, 2: 1, 3: 1.4 },
} as const;

export const ACTIVITIES_PER_DAY = { relaxed: 2, balanced: 3, packed: 4 } as const;
const PACE_DAYS = { relaxed: 1.3, balanced: 1, packed: 0.75 } as const;

export type Pace = keyof typeof ACTIVITIES_PER_DAY;
export type Comfort = keyof typeof RATES.room;

export type PlannerInput = {
  /** "state:<id>", "dest:<id>" or "region:<Region>". */
  destination: string;
  startDate: string;
  days: number;
  travellers: number;
  budget: number;
  interests: Category[];
  pace: Pace;
  comfort: Comfort;
};

export type TravelLeg = {
  from: string;
  to: string;
  km: number;
  mode: "road" | "train" | "flight";
  hours: number;
  costPerPerson: number;
};

export type DayItem = {
  id: string;
  kind: "activity" | "travel" | "food" | "nearby" | "custom";
  text: string;
};

export type ItineraryDay = {
  id: string;
  destId: string;
  title: string;
  items: DayItem[];
  note: string;
};

export type Itinerary = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt?: string;
  /** Set while the trip has a public read-only link (signed-in users only). */
  shareId?: string | undefined;
  input: PlannerInput;
  days: ItineraryDay[];
  legs: TravelLeg[];
  food: { destId: string; dishes: string[] }[];
  stays: { destId: string; text: string }[];
};

export type Estimate = {
  stay: number;
  food: number;
  local: number;
  travel: number;
  total: number;
  perPerson: number;
  budgetStatus: "within" | "tight" | "over";
};

export function seasonForMonth(month: number): Season {
  if (month >= 3 && month <= 4) return "spring";
  if (month >= 5 && month <= 6) return "summer";
  if (month >= 7 && month <= 9) return "monsoon";
  return "winter"; // October to February: India's main travel season
}

const newId = () => Math.random().toString(36).slice(2, 10);

function candidates(input: PlannerInput): { pool: Destination[]; anchor?: Destination } {
  const [kind, value = ""] = input.destination.split(":");
  if (kind === "dest") {
    const anchor = destinationById.get(value);
    if (!anchor) return { pool: [] };
    const region = stateById.get(anchor.stateId)?.region;
    const pool = destinations.filter(
      (d) => d.stateId === anchor.stateId || stateById.get(d.stateId)?.region === region,
    );
    return { pool, anchor };
  }
  if (kind === "state") {
    const inState = destinations.filter((d) => d.stateId === value);
    const region = stateById.get(value)?.region;
    // Small states borrow nearby places from the same region for longer trips.
    const neighbours =
      inState.length < 4
        ? destinations.filter(
            (d) => d.stateId !== value && stateById.get(d.stateId)?.region === region,
          )
        : [];
    return { pool: [...inState, ...neighbours] };
  }
  if (kind === "region") {
    return { pool: destinations.filter((d) => stateById.get(d.stateId)?.region === value) };
  }
  return { pool: [] };
}

function scoreDestination(
  d: Destination,
  input: PlannerInput,
  season: Season,
  homeStateId?: string,
) {
  let score = 0;
  for (const interest of input.interests) if (d.categories.includes(interest)) score += 3;
  if (d.seasons.includes(season)) score += 2;
  else score -= 3;
  if (homeStateId && d.stateId === homeStateId) score += 2;
  if (input.comfort === "budget") score -= d.costLevel - 1;
  // Museums make poor trip anchors; keep them as add-ons.
  if (d.heritage?.kind === "museum") score -= 2;
  return score;
}

/** Days a destination deserves at the chosen pace. */
const daysAt = (d: Destination, pace: Pace) =>
  Math.max(1, Math.round(d.idealDays * PACE_DAYS[pace]));

export function buildLeg(from: Destination, to: Destination, comfort: Comfort): TravelLeg {
  const straight = distanceKm(destinationCoords(from), destinationCoords(to));
  const km = Math.round(straight * 1.3); // roads and rails are rarely straight
  if (km < 280) {
    return {
      from: from.id,
      to: to.id,
      km,
      mode: "road",
      hours: Math.max(1, Math.round(km / 40)),
      costPerPerson: Math.round(km * RATES.roadPerKm[comfort]),
    };
  }
  if (km < 800) {
    return {
      from: from.id,
      to: to.id,
      km,
      mode: "train",
      hours: Math.round(km / 55),
      costPerPerson: Math.round(km * RATES.railPerKm[comfort]),
    };
  }
  return {
    from: from.id,
    to: to.id,
    km,
    mode: "flight",
    hours: 5,
    costPerPerson: RATES.flight[comfort],
  };
}

export function describeLeg(leg: TravelLeg) {
  const from = destinationById.get(leg.from)?.name ?? leg.from;
  const to = destinationById.get(leg.to)?.name ?? leg.to;
  const how =
    leg.mode === "road"
      ? `by road, about ${leg.hours} h`
      : leg.mode === "train"
        ? `by train, about ${leg.hours} h${leg.hours >= 9 ? " (an overnight train saves a day)" : ""}`
        : "by air, around 5 h door to door including transfers";
  return `Travel ${from} → ${to}: ~${leg.km.toLocaleString("en-IN")} km ${how}`;
}

export type PlanResult = { ok: true; itinerary: Itinerary } | { ok: false; error: string };

export function planTrip(input: PlannerInput): PlanResult {
  const month = new Date(input.startDate + "T00:00:00").getMonth() + 1;
  const season = seasonForMonth(month);
  const { pool, anchor } = candidates(input);
  if (pool.length === 0)
    return {
      ok: false,
      error: "We couldn't find places for that destination yet. Try a state or a nearby region.",
    };

  const homeState = input.destination.startsWith("state:")
    ? input.destination.slice(6)
    : anchor?.stateId;
  const ranked = pool
    .filter((d) => d !== anchor)
    .map((d) => ({ d, score: scoreDestination(d, input, season, homeState) }))
    .sort((a, b) => b.score - a.score);

  // Choose stops until the trip's days are used up.
  const chosen: Destination[] = anchor ? [anchor] : [];
  let used = anchor ? daysAt(anchor, input.pace) : 0;
  for (const { d, score } of ranked) {
    if (used >= input.days) break;
    if (score < 0 && chosen.length > 0) continue;
    // Travelling far for a one-day stop wastes the trip; prefer places near what's chosen.
    const near =
      chosen.length === 0 ||
      chosen.some((c) => distanceKm(destinationCoords(c), destinationCoords(d)) < 450);
    if (!near && input.days < 8) continue;
    chosen.push(d);
    used += daysAt(d, input.pace);
  }
  const top = ranked[0];
  if (chosen.length === 0 && top) chosen.push(top.d);
  const start = chosen[0];
  if (!start)
    return {
      ok: false,
      error: "We couldn't find places for that destination yet. Try a state or a nearby region.",
    };

  // Route nearest-first from the anchor (or the top-ranked stop).
  const route: Destination[] = [start];
  const rest = chosen.slice(1);
  let last = start;
  while (rest.length) {
    const from = destinationCoords(last);
    rest.sort(
      (a, b) => distanceKm(from, destinationCoords(a)) - distanceKm(from, destinationCoords(b)),
    );
    last = rest.shift()!;
    route.push(last);
  }

  // Share out the days, trimming the last stops first if we overshot.
  const allotted = route.map((d) => daysAt(d, input.pace));
  let total = allotted.reduce((a, b) => a + b, 0);
  for (let i = allotted.length - 1; total > input.days && i >= 0;) {
    if ((allotted[i] ?? 0) > 1) {
      allotted[i] = (allotted[i] ?? 1) - 1;
      total--;
    } else if (allotted.length > 1 && i > 0) {
      allotted.splice(i, 1);
      route.splice(i, 1);
      total--;
      i--;
    } else i--;
  }
  for (let i = 0; total < input.days; i = (i + 1) % allotted.length) {
    allotted[i] = (allotted[i] ?? 0) + 1;
    total++;
  }

  const legs = route.slice(1).map((d, i) => buildLeg(route[i]!, d, input.comfort));
  const perDay = ACTIVITIES_PER_DAY[input.pace];
  const days: ItineraryDay[] = [];

  route.forEach((dest, stopIndex) => {
    const activities = [...dest.activities];
    const nearby = destinations
      .filter(
        (d) =>
          !route.includes(d) && distanceKm(destinationCoords(d), destinationCoords(dest)) < 150,
      )
      .slice(0, 3);
    for (let n = 0; n < (allotted[stopIndex] ?? 1); n++) {
      const items: DayItem[] = [];
      const leg = stopIndex > 0 ? legs[stopIndex - 1] : undefined;
      if (n === 0 && leg) items.push({ id: newId(), kind: "travel", text: describeLeg(leg) });
      if (n === 0 && stopIndex === 0)
        items.push({ id: newId(), kind: "travel", text: `Arrive in ${dest.name} and settle in` });
      const slots = n === 0 && stopIndex > 0 ? Math.max(1, perDay - 1) : perDay;
      for (let s = 0; s < slots && activities.length; s++)
        items.push({ id: newId(), kind: "activity", text: activities.shift()! });
      if (activities.length === 0 && n > 0) {
        const trip = nearby.shift();
        if (trip)
          items.push({
            id: newId(),
            kind: "nearby",
            text: `Day trip: ${trip.name} — ${trip.tagline.toLowerCase()}`,
          });
        else if (items.length < 2)
          items.push({ id: newId(), kind: "custom", text: "Free time to wander, shop or rest" });
      }
      const dish = dest.food[n % dest.food.length];
      if (dish) items.push({ id: newId(), kind: "food", text: `Try: ${dish}` });
      days.push({
        id: newId(),
        destId: dest.id,
        title: n === 0 ? dest.name : `${dest.name}, day ${n + 1}`,
        items,
        note: n === 0 && dest.tip ? dest.tip : "",
      });
    }
  });

  const first = start;
  const placeName = input.destination.startsWith("state:")
    ? stateById.get(input.destination.slice(6))?.name
    : input.destination.startsWith("region:")
      ? `${input.destination.slice(7)} India`
      : first.name;

  const itinerary: Itinerary = {
    id: crypto.randomUUID?.() ?? newId(),
    title: `${input.days} days in ${placeName}`,
    createdAt: new Date().toISOString(),
    input,
    days,
    legs,
    food: route.map((d) => ({
      destId: d.id,
      dishes: [...d.food, ...dishes.filter((x) => x.stateId === d.stateId).map((x) => x.name)]
        .filter((v, i, a) => a.indexOf(v) === i)
        .slice(0, 5),
    })),
    stays: route.map((d) => ({ destId: d.id, text: stayAdvice(d, input.comfort) })),
  };
  return { ok: true, itinerary };
}

function stayAdvice(d: Destination, comfort: Comfort) {
  const tier =
    comfort === "budget"
      ? "Look for guesthouses, hostels or government tourism lodges"
      : comfort === "mid"
        ? "Boutique hotels and well-reviewed homestays fit this budget"
        : "Heritage and luxury properties are worth it here";
  return `${d.stay} ${tier}.`;
}

/** Costs are recomputed from the current days and legs, so edits keep the estimate honest. */
export function estimate(it: Itinerary): Estimate {
  const { travellers, comfort, budget } = it.input;
  const rooms = Math.ceil(travellers / 2);
  let stay = 0;
  // The last day is the departure day: no hotel night.
  it.days.forEach((day, i) => {
    if (i === it.days.length - 1 && it.days.length > 1) return;
    const level = destinationById.get(day.destId)?.costLevel ?? 2;
    stay += RATES.room[comfort] * RATES.costLevel[level] * rooms;
  });
  const food = RATES.food[comfort] * travellers * it.days.length;
  const local = RATES.local[comfort] * travellers * it.days.length;
  const travel = it.legs.reduce((sum, leg) => sum + leg.costPerPerson * travellers, 0);
  const total = Math.round(stay + food + local + travel);
  const budgetStatus = total <= budget * 0.9 ? "within" : total <= budget * 1.05 ? "tight" : "over";
  return {
    stay: Math.round(stay),
    food: Math.round(food),
    local: Math.round(local),
    travel: Math.round(travel),
    total,
    perPerson: Math.round(total / travellers),
    budgetStatus,
  };
}

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export function dayDate(it: Itinerary, index: number) {
  const d = new Date(it.input.startDate + "T00:00:00");
  d.setDate(d.getDate() + index);
  return d;
}
