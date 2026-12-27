import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  BedDouble,
  Car,
  Copy,
  Landmark,
  Plane,
  Plus,
  Save,
  Sparkles,
  TrainFront,
  Trash2,
  Utensils,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { destinationById } from "@/content/destinations";
import { journal, useJournal } from "@/lib/journal";
import {
  buildLeg,
  dayDate,
  describeLeg,
  estimate,
  formatINR,
  type DayItem,
  type Itinerary,
} from "@/lib/planner";
import { cn } from "@/lib/utils";

const itemIcon: Record<DayItem["kind"], typeof Car> = {
  activity: Sparkles,
  travel: Car,
  food: Utensils,
  nearby: Landmark,
  custom: Sparkles,
};

const legIcon = { road: Car, train: TrainFront, flight: Plane } as const;

const newId = () => Math.random().toString(36).slice(2, 10);

/** Rebuild travel legs from the order of stops in the days, so reordering keeps routes honest. */
function withLegs(it: Itinerary): Itinerary {
  const stops = it.days.map((d) => d.destId).filter((id, i, all) => i === 0 || all[i - 1] !== id);
  const legs = stops.slice(1).flatMap((id, i) => {
    const from = destinationById.get(stops[i] ?? "");
    const to = destinationById.get(id);
    return from && to ? [buildLeg(from, to, it.input.comfort)] : [];
  });
  return { ...it, legs };
}

export function ItineraryEditor({
  initial,
  onDiscard,
}: {
  initial: Itinerary;
  onDiscard?: () => void;
}) {
  const [it, setIt] = useState<Itinerary>(initial);
  const navigate = useNavigate();
  const [dirty, setDirty] = useState(false);
  const saved = useJournal().itineraries.some((x) => x.id === it.id);
  const cost = useMemo(() => estimate(it), [it]);

  const change = (next: Itinerary) => {
    setIt(next);
    setDirty(true);
  };
  const updateDay = (dayId: string, patch: Partial<Itinerary["days"][number]>) =>
    change({ ...it, days: it.days.map((d) => (d.id === dayId ? { ...d, ...patch } : d)) });

  const moveDay = (index: number, delta: number) => {
    const days = [...it.days];
    const [day] = days.splice(index, 1);
    if (!day) return;
    days.splice(index + delta, 0, day);
    change(withLegs({ ...it, days }));
  };

  const save = () => {
    if (!it.title.trim()) {
      toast.error("Give your itinerary a name before saving.");
      return;
    }
    journal.saveItinerary(it);
    setDirty(false);
    toast.success(saved ? "Itinerary updated" : "Itinerary saved to your travel journal", {
      action: {
        label: "Open journal",
        onClick: () => navigate({ to: "/journal", hash: "itineraries" }),
      },
    });
  };

  const budgetTone =
    cost.budgetStatus === "within"
      ? "text-peacock"
      : cost.budgetStatus === "tight"
        ? "text-primary"
        : "text-vermilion-bright";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div>
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1">
            <label htmlFor="it-title" className="text-xs tracking-[0.2em] text-primary uppercase">
              Itinerary name
            </label>
            <Input
              id="it-title"
              value={it.title}
              maxLength={80}
              onChange={(e) => change({ ...it, title: e.target.value })}
              className="mt-2 h-auto border-0 border-b border-border bg-transparent px-0 py-2 font-display text-3xl shadow-none focus-visible:ring-0 md:text-4xl"
            />
          </div>
          <div className="flex gap-2">
            {onDiscard && (
              <Button variant="ghost" onClick={onDiscard}>
                Start over
              </Button>
            )}
            <Button onClick={save} className="rounded-full" disabled={saved && !dirty}>
              <Save aria-hidden="true" />
              {saved ? (dirty ? "Save changes" : "Saved") : "Save itinerary"}
            </Button>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {it.days.length} days · {it.input.travellers}{" "}
          {it.input.travellers === 1 ? "traveller" : "travellers"} · from{" "}
          {dayDate(it, 0).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          {dirty && <span className="ml-2 text-primary">· unsaved changes</span>}
        </p>

        <ol className="mt-8 grid gap-5">
          {it.days.map((day, index) => {
            const dest = destinationById.get(day.destId);
            return (
              <li key={day.id} className="rounded-xl border border-border bg-card/50 p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs tracking-[0.2em] text-primary uppercase">
                      Day {index + 1} ·{" "}
                      {dayDate(it, index).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                    <Input
                      aria-label={`Day ${index + 1} title`}
                      value={day.title}
                      maxLength={80}
                      onChange={(e) => updateDay(day.id, { title: e.target.value })}
                      className="mt-1 h-auto border-0 bg-transparent px-0 py-1 font-display text-2xl shadow-none focus-visible:ring-0"
                    />
                    {dest && (
                      <Link
                        to="/destinations/$id"
                        params={{ id: dest.id }}
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        About {dest.name}
                      </Link>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={index === 0}
                      onClick={() => moveDay(index, -1)}
                      aria-label={`Move day ${index + 1} earlier`}
                    >
                      <ArrowUp aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={index === it.days.length - 1}
                      onClick={() => moveDay(index, 1)}
                      aria-label={`Move day ${index + 1} later`}
                    >
                      <ArrowDown aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={it.days.length >= 30}
                      onClick={() => {
                        const copy = {
                          ...day,
                          id: newId(),
                          title: `${dest?.name ?? day.title}, extra day`,
                          items: [],
                          note: "",
                        };
                        const days = [...it.days];
                        days.splice(index + 1, 0, copy);
                        change(withLegs({ ...it, days }));
                      }}
                      aria-label={`Add an extra day after day ${index + 1}`}
                    >
                      <Copy aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={it.days.length <= 1}
                      onClick={() => {
                        const removed = it;
                        change(withLegs({ ...it, days: it.days.filter((d) => d.id !== day.id) }));
                        toast(`Removed day ${index + 1}`, {
                          action: { label: "Undo", onClick: () => setIt(removed) },
                        });
                      }}
                      aria-label={`Remove day ${index + 1}`}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <ul className="mt-4 grid gap-2">
                  {day.items.map((item, i) => {
                    const Icon = itemIcon[item.kind];
                    return (
                      <li key={item.id} className="group flex items-start gap-3">
                        <Icon
                          className={cn(
                            "mt-2.5 size-4 shrink-0",
                            item.kind === "food" ? "text-vermilion-bright" : "text-primary",
                          )}
                          aria-hidden="true"
                        />
                        <Input
                          aria-label={`Day ${index + 1}, item ${i + 1}`}
                          value={item.text}
                          maxLength={200}
                          onChange={(e) =>
                            updateDay(day.id, {
                              items: day.items.map((x) =>
                                x.id === item.id ? { ...x, text: e.target.value } : x,
                              ),
                            })
                          }
                          className="h-auto min-h-9 border-transparent bg-transparent py-1.5 shadow-none hover:border-border focus-visible:border-border"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 opacity-60 group-hover:opacity-100"
                          onClick={() =>
                            updateDay(day.id, { items: day.items.filter((x) => x.id !== item.id) })
                          }
                          aria-label={`Remove “${item.text}”`}
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
                <AddItem
                  onAdd={(text) =>
                    updateDay(day.id, {
                      items: [...day.items, { id: newId(), kind: "custom", text }],
                    })
                  }
                />
                <label className="mt-4 block">
                  <span className="text-xs text-muted-foreground">Notes for this day</span>
                  <Textarea
                    value={day.note}
                    maxLength={600}
                    onChange={(e) => updateDay(day.id, { note: e.target.value })}
                    placeholder="Bookings, reminders, who's cooking dinner…"
                    className="mt-1 min-h-16 bg-transparent"
                  />
                </label>
              </li>
            );
          })}
        </ol>
      </div>

      <aside className="grid content-start gap-6 lg:sticky lg:top-24">
        <section
          aria-labelledby="cost-title"
          className="rounded-xl border border-border bg-card/60 p-6"
        >
          <h2 id="cost-title" className="flex items-center gap-2 font-display text-2xl">
            <Wallet className="size-5 text-primary" aria-hidden="true" /> Estimated cost
          </h2>
          <p className="mt-4 font-display text-4xl text-primary">{formatINR(cost.total)}</p>
          <p className="text-sm text-muted-foreground">{formatINR(cost.perPerson)} per person</p>
          <dl className="mt-5 grid gap-2 text-sm">
            {(
              [
                ["Stays", cost.stay],
                ["Food", cost.food],
                ["Local transport & entry", cost.local],
                ["Travel between stops", cost.travel],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-border pb-2">
                <dt className="text-foreground/80">{label}</dt>
                <dd>{formatINR(value)}</dd>
              </div>
            ))}
          </dl>
          <p className={cn("mt-4 text-sm", budgetTone)} role="status">
            {cost.budgetStatus === "within" &&
              `Comfortably within your ${formatINR(it.input.budget)} budget.`}
            {cost.budgetStatus === "tight" &&
              `Close to your ${formatINR(it.input.budget)} budget. Leave a margin for surprises.`}
            {cost.budgetStatus === "over" &&
              `About ${formatINR(cost.total - it.input.budget)} over your ${formatINR(it.input.budget)} budget. Try a lower comfort level, fewer days or fewer long-distance hops.`}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Indicative rule-based estimate for{" "}
            {it.input.comfort === "mid" ? "mid-range" : it.input.comfort} travel, excluding getting
            to and from your first and last stop. Prices vary by season.
          </p>
        </section>

        {it.legs.length > 0 && (
          <section
            aria-labelledby="route-title"
            className="rounded-xl border border-border bg-card/60 p-6"
          >
            <h2 id="route-title" className="font-display text-2xl">
              Suggested route
            </h2>
            <ol className="mt-4 grid gap-3 text-sm">
              {it.legs.map((leg) => {
                const Icon = legIcon[leg.mode];
                return (
                  <li key={`${leg.from}-${leg.to}`} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      {describeLeg(leg).replace(/^Travel /, "")}
                      <span className="block text-xs text-muted-foreground">
                        ≈ {formatINR(leg.costPerPerson)} per person
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        <section
          aria-labelledby="eat-title"
          className="rounded-xl border border-border bg-card/60 p-6"
        >
          <h2 id="eat-title" className="flex items-center gap-2 font-display text-2xl">
            <Utensils className="size-5 text-primary" aria-hidden="true" /> Food to try
          </h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {it.food.map((f) => (
              <li key={f.destId}>
                <span className="font-medium">{destinationById.get(f.destId)?.name}:</span>{" "}
                <span className="text-foreground/80">{f.dishes.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="stay-title"
          className="rounded-xl border border-border bg-card/60 p-6"
        >
          <h2 id="stay-title" className="flex items-center gap-2 font-display text-2xl">
            <BedDouble className="size-5 text-primary" aria-hidden="true" /> Where to stay
          </h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {it.stays.map((s) => (
              <li key={s.destId}>
                <span className="font-medium">{destinationById.get(s.destId)?.name}:</span>{" "}
                <span className="text-foreground/80">{s.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}

function AddItem({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form
      className="mt-3 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const t = text.trim();
        if (!t) return;
        onAdd(t);
        setText("");
      }}
    >
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add an activity, booking or reminder"
        maxLength={200}
        aria-label="New item"
        className="h-9"
      />
      <Button
        type="submit"
        variant="outline"
        size="sm"
        className="h-9 shrink-0"
        disabled={!text.trim()}
      >
        <Plus aria-hidden="true" /> Add
      </Button>
    </form>
  );
}
