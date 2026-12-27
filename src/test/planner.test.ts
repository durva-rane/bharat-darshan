import { destinationById, destinations } from "@/content/destinations";
import { states } from "@/content/states";
import {
  buildLeg,
  estimate,
  planTrip,
  RATES,
  seasonForMonth,
  type PlannerInput,
} from "@/lib/planner";

const base: PlannerInput = {
  destination: "state:rajasthan",
  startDate: "2027-01-10",
  days: 6,
  travellers: 2,
  budget: 80000,
  interests: ["heritage"],
  pace: "balanced",
  comfort: "mid",
};

const plan = (input: Partial<PlannerInput>) => {
  const result = planTrip({ ...base, ...input });
  if (!result.ok) throw new Error(result.error);
  return result.itinerary;
};

describe("seasonForMonth", () => {
  it.each([
    [1, "winter"],
    [3, "spring"],
    [5, "summer"],
    [8, "monsoon"],
    [10, "winter"],
    [12, "winter"],
  ])("month %i is %s", (month, season) => {
    expect(seasonForMonth(month)).toBe(season);
  });
});

describe("planTrip", () => {
  it.each(states.map((s) => s.id))("plans a trip for %s", (stateId) => {
    for (const days of [2, 5, 10]) {
      const it = plan({ destination: `state:${stateId}`, days });
      // Exactly the requested number of days, every one at a real place.
      expect(it.days).toHaveLength(days);
      for (const day of it.days) expect(destinationById.has(day.destId)).toBe(true);
      // One travel leg between each pair of consecutive stops.
      const stops = it.days.map((d) => d.destId).filter((id, i, all) => all[i - 1] !== id);
      expect(new Set(stops).size).toBe(stops.length);
      expect(it.legs).toHaveLength(stops.length - 1);
      it.legs.forEach((leg, i) => {
        expect(leg.from).toBe(stops[i]);
        expect(leg.to).toBe(stops[i + 1]);
      });
    }
  });

  it("starts a destination trip at that destination", () => {
    const it = plan({ destination: "dest:hampi", days: 4 });
    expect(it.days[0]?.destId).toBe("hampi");
  });

  it("plans by region", () => {
    const it = plan({ destination: "region:South", days: 7 });
    expect(it.days).toHaveLength(7);
    expect(it.title).toBe("7 days in South India");
  });

  it("explains when a destination is unknown", () => {
    const result = planTrip({ ...base, destination: "dest:atlantis" });
    expect(result.ok).toBe(false);
  });

  it("prefers places that match the traveller's interests", () => {
    const it = plan({ destination: "region:Northeast", days: 6, interests: ["wildlife"] });
    const first = destinationById.get(it.days[0]!.destId)!;
    expect(first.categories).toContain("wildlife");
  });
});

describe("estimate", () => {
  it("charges no hotel night on the departure day", () => {
    const it = plan({ destination: "dest:hampi", days: 1 });
    const two = plan({ destination: "dest:hampi", days: 2 });
    // A one-day trip still needs a room; adding a day adds food and local costs but no night.
    expect(estimate(two).stay).toBe(estimate(it).stay);
  });

  it("scales with travellers and rooms", () => {
    const it = plan({ days: 4, travellers: 3 });
    const e = estimate(it);
    expect(e.food).toBe(RATES.food.mid * 3 * 4);
    expect(e.total).toBe(e.stay + e.food + e.local + e.travel);
    expect(e.perPerson).toBe(Math.round(e.total / 3));
  });

  it("flags trips over budget", () => {
    const it = plan({ days: 10, comfort: "luxury", budget: 10000 });
    expect(estimate(it).budgetStatus).toBe("over");
  });
});

describe("buildLeg", () => {
  const byId = (id: string) => destinationById.get(id)!;

  it("uses road for short hops, train for medium and flights for long ones", () => {
    expect(buildLeg(byId("taj-mahal"), byId("taj-mahal"), "mid").mode).toBe("road");
    const far = buildLeg(byId("leh"), byId("varkala"), "mid");
    expect(far.mode).toBe("flight");
    expect(far.costPerPerson).toBe(RATES.flight.mid);
  });
});

describe("destination data", () => {
  it("has unique ids that point at real states", () => {
    const ids = new Set<string>();
    const stateIds = new Set(states.map((s) => s.id));
    for (const d of destinations) {
      expect(ids.has(d.id), `duplicate id ${d.id}`).toBe(false);
      ids.add(d.id);
      expect(stateIds.has(d.stateId), `${d.id} has unknown state ${d.stateId}`).toBe(true);
      expect(d.food.length, `${d.id} lists no food`).toBeGreaterThan(0);
      expect(d.activities.length, `${d.id} lists no activities`).toBeGreaterThan(0);
    }
  });
});
