import { Link } from "@tanstack/react-router";
import {
  BedDouble,
  Car,
  Landmark,
  Plane,
  Sparkles,
  TrainFront,
  Utensils,
  Wallet,
} from "lucide-react";

import { destinationById } from "@/content/destinations";
import {
  dayDate,
  describeLeg,
  estimate,
  formatINR,
  type DayItem,
  type Itinerary,
} from "@/lib/planner";

const itemIcon: Record<DayItem["kind"], typeof Car> = {
  activity: Sparkles,
  travel: Car,
  food: Utensils,
  nearby: Landmark,
  custom: Sparkles,
};
const legIcon = { road: Car, train: TrainFront, flight: Plane } as const;

/** A read-only itinerary, for trips opened from a shared link. */
export function TripView({ trip }: { trip: Itinerary }) {
  const cost = estimate(trip);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <ol className="grid content-start gap-5">
        {trip.days.map((day, index) => {
          const dest = destinationById.get(day.destId);
          return (
            <li key={day.id} className="rounded-xl border border-border bg-card/50 p-5 md:p-6">
              <p className="text-xs tracking-[0.2em] text-primary uppercase">
                Day {index + 1} ·{" "}
                {dayDate(trip, index).toLocaleDateString("en-IN", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </p>
              <h2 className="mt-1 font-display text-2xl">{day.title}</h2>
              {dest && (
                <Link
                  to="/destinations/$id"
                  params={{ id: dest.id }}
                  className="text-xs text-muted-foreground hover:text-primary"
                >
                  About {dest.name} →
                </Link>
              )}
              <ul className="mt-4 grid gap-2.5">
                {day.items.map((item) => {
                  const Icon = itemIcon[item.kind];
                  return (
                    <li key={item.id} className="flex gap-3 text-sm leading-relaxed">
                      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>
              {day.note && (
                <p className="mt-4 rounded-lg bg-background/60 p-3 text-sm text-muted-foreground">
                  {day.note}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <aside className="grid content-start gap-6 lg:sticky lg:top-24">
        <section className="rounded-xl border border-border bg-card/60 p-6">
          <h2 className="flex items-center gap-2 font-display text-2xl">
            <Wallet className="size-5 text-primary" aria-hidden="true" /> Estimated cost
          </h2>
          <p className="mt-4 font-display text-4xl text-primary">{formatINR(cost.total)}</p>
          <p className="text-sm text-muted-foreground">
            {formatINR(cost.perPerson)} per person, {trip.input.travellers}{" "}
            {trip.input.travellers === 1 ? "traveller" : "travellers"}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Indicative rule-based estimate for{" "}
            {trip.input.comfort === "mid" ? "mid-range" : trip.input.comfort} travel, excluding
            getting to the first stop. Prices vary by season.
          </p>
        </section>

        {trip.legs.length > 0 && (
          <section className="rounded-xl border border-border bg-card/60 p-6">
            <h2 className="font-display text-2xl">Route</h2>
            <ol className="mt-4 grid gap-3 text-sm">
              {trip.legs.map((leg) => {
                const Icon = legIcon[leg.mode];
                return (
                  <li key={`${leg.from}-${leg.to}`} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{describeLeg(leg).replace(/^Travel /, "")}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {trip.food.length > 0 && (
          <section className="rounded-xl border border-border bg-card/60 p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl">
              <Utensils className="size-5 text-primary" aria-hidden="true" /> Food to try
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {trip.food.map((f) => (
                <li key={f.destId}>
                  <span className="font-medium">{destinationById.get(f.destId)?.name}:</span>{" "}
                  <span className="text-foreground/80">{f.dishes.join(", ")}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {trip.stays.length > 0 && (
          <section className="rounded-xl border border-border bg-card/60 p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl">
              <BedDouble className="size-5 text-primary" aria-hidden="true" /> Where to stay
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {trip.stays.map((s) => (
                <li key={s.destId}>
                  <span className="font-medium">{destinationById.get(s.destId)?.name}:</span>{" "}
                  <span className="text-foreground/80">{s.text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}
