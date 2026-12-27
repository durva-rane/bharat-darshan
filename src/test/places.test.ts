import { describe, expect, it } from "vitest";

import { destinationById, destinations } from "@/content/destinations";
import { distanceKm, destinationCoords, placeCoordsFor, stateCentre } from "@/lib/geo";
import { planTrip } from "@/lib/planner";

// The planner offers day trips within 150 km.
const DAY_TRIP_KM = 150;
// No place is further than this from the middle of its own state, so a larger gap means the
// photo script matched an article about somewhere else.
const FARTHEST_FROM_CENTRE_KM = 520;

describe("place coordinates", () => {
  it("knows where every place is, inside or near its own state", () => {
    const missing = destinations.filter((d) => !placeCoordsFor(d)).map((d) => d.id);
    expect(missing).toEqual([]);
    const far = destinations
      .map((d) => ({ id: d.id, km: distanceKm(destinationCoords(d), stateCentre(d.stateId)) }))
      .filter((p) => p.km > FARTHEST_FROM_CENTRE_KM);
    expect(far).toEqual([]);
  });

  it("only suggests day trips that are close enough", () => {
    const tooFar: string[] = [];
    let trips = 0;
    for (const d of destinations) {
      const result = planTrip({
        destination: `dest:${d.id}`,
        startDate: "2027-01-10",
        days: 6,
        travellers: 2,
        budget: 200000,
        interests: [],
        pace: "balanced",
        comfort: "mid",
      });
      if (!result.ok) throw new Error(`${d.id}: ${result.error}`);
      for (const { item, from } of result.itinerary.days.flatMap((day) =>
        day.items.map((item) => ({ item, from: destinationById.get(day.destId)! })),
      )) {
        const name = item.text.match(/^Day trip: (.+?) — /)?.[1];
        const trip = destinations.find((x) => x.name === name);
        if (!trip) continue;
        trips++;
        const km = distanceKm(destinationCoords(from), destinationCoords(trip));
        if (km > DAY_TRIP_KM) tooFar.push(`${from.id} to ${trip.id}: ${Math.round(km)} km`);
      }
    }
    expect(trips).toBeGreaterThan(0);
    expect(tooFar).toEqual([]);
  });
});
