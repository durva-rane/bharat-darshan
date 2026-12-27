import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Compass, Info, Loader2, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";

import { ItineraryEditor } from "@/components/planner/ItineraryEditor";
import { Container, EmptyState, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categoryLabels, destinations } from "@/content/destinations";
import { regions, states } from "@/content/states";
import type { Category } from "@/content/types";
import { useHydrated, useJournal } from "@/lib/journal";
import {
  estimate,
  formatINR,
  planTrip,
  type Comfort,
  type Itinerary,
  type Pace,
  type PlannerInput,
} from "@/lib/planner";
import { cn } from "@/lib/utils";

type PlanSearch = { to?: string | undefined; edit?: string | undefined };

export const Route = createFileRoute("/plan/")({
  validateSearch: (s: Record<string, unknown>): PlanSearch => ({
    to: typeof s["to"] === "string" ? s["to"] : undefined,
    edit: typeof s["edit"] === "string" ? s["edit"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Smart trip planner — day-by-day India itineraries | Bharat Darshan" },
      {
        name: "description",
        content:
          "Choose a destination, dates, budget and interests to get an editable day-wise itinerary with routes, costs, food and stays.",
      },
    ],
  }),
  component: PlannerPage,
});

const PACES: { value: Pace; label: string; text: string }[] = [
  { value: "relaxed", label: "Relaxed", text: "Two things a day, long lunches" },
  { value: "balanced", label: "Balanced", text: "Three highlights a day" },
  { value: "packed", label: "Packed", text: "See as much as possible" },
];

const COMFORTS: { value: Comfort; label: string; text: string }[] = [
  { value: "budget", label: "Budget", text: "Guesthouses, trains, street food" },
  { value: "mid", label: "Mid-range", text: "Boutique stays, cabs, good restaurants" },
  { value: "luxury", label: "Luxury", text: "Heritage hotels, private cars, flights" },
];

const today = () => new Date().toISOString().slice(0, 10);

const schema = z.object({
  destination: z.string().min(1, "Choose where you'd like to go."),
  startDate: z
    .string()
    .min(1, "Pick a start date.")
    .refine((v) => v >= today(), "The start date can't be in the past."),
  days: z
    .number({ message: "Enter a number of days." })
    .int()
    .min(1, "At least one day.")
    .max(21, "Plans can be up to 21 days."),
  travellers: z
    .number({ message: "Enter how many people are travelling." })
    .int()
    .min(1, "At least one traveller.")
    .max(20, "Up to 20 travellers."),
  budget: z
    .number({ message: "Enter a budget in rupees." })
    .min(1000, "Budgets start at ₹1,000.")
    .max(10_000_000, "That budget is beyond our estimates."),
  interests: z.array(z.string()).min(1, "Pick at least one interest."),
  pace: z.enum(["relaxed", "balanced", "packed"]),
  comfort: z.enum(["budget", "mid", "luxury"]),
});

type FormState = Omit<PlannerInput, "days" | "travellers" | "budget"> & {
  days: string;
  travellers: string;
  budget: string;
};

function PlannerPage() {
  const { to, edit } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const hydrated = useHydrated();
  const saved = useJournal().itineraries;
  const [plan, setPlan] = useState<Itinerary | null>(null);

  const editing = edit ? saved.find((x) => x.id === edit) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Plan your trip"
        title="A day-by-day plan, built around you"
        text="Tell us where, when and how you like to travel. The planner picks places that suit your interests and the season, routes them sensibly and estimates costs. Every line is editable."
        crumbs={[{ label: "Plan your trip" }]}
      />
      <Container className="py-12">
        <p className="mb-10 flex items-start gap-3 rounded-lg border border-border bg-card/50 p-4 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          This planner is rule-based, not AI: it scores our {destinations.length} destinations
          against your choices and uses indicative prices. Always check opening days, permits and
          fares before booking.
        </p>

        {edit && !hydrated ? (
          <div className="flex items-center gap-3 text-muted-foreground" role="status">
            <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Loading your itinerary…
          </div>
        ) : edit && !editing ? (
          <EmptyState
            title="We couldn't find that itinerary"
            text="It may have been deleted, or saved under a different profile on this device."
            action={
              <Button onClick={() => navigate({ search: {} })} className="rounded-full">
                Plan a new trip
              </Button>
            }
          />
        ) : editing ? (
          <ItineraryEditor
            key={editing.id}
            initial={editing}
            onDiscard={() => navigate({ search: {} })}
          />
        ) : plan ? (
          <ItineraryEditor key={plan.id} initial={plan} onDiscard={() => setPlan(null)} />
        ) : (
          <PlannerForm
            initialDestination={to}
            onPlanned={(itinerary) => {
              setPlan(itinerary);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {!plan && !editing && hydrated && saved.length > 0 && (
          <section aria-labelledby="saved-title" className="mt-20">
            <h2 id="saved-title" className="font-display text-3xl">
              Your saved itineraries
            </h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {saved.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/plan"
                    search={{ edit: s.id }}
                    className="flex items-center justify-between gap-4 rounded-lg border border-border p-4 hover:border-primary"
                  >
                    <span>
                      <span className="block font-display text-xl">{s.title}</span>
                      <span className="text-sm text-muted-foreground">
                        {s.days.length} days · {formatINR(estimate(s).total)}
                      </span>
                    </span>
                    <span className="text-sm text-primary">Edit</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}

function PlannerForm({
  initialDestination,
  onPlanned,
}: {
  initialDestination?: string | undefined;
  onPlanned: (itinerary: Itinerary) => void;
}) {
  const [form, setForm] = useState<FormState>({
    destination: initialDestination ?? "",
    startDate: "",
    days: "5",
    travellers: "2",
    budget: "60000",
    interests: ["heritage"],
    pace: "balanced",
    comfort: "mid",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  // Default the start date on the client to avoid a server/client date mismatch.
  useEffect(() => {
    setForm((f) =>
      f.startDate
        ? f
        : { ...f, startDate: new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10) },
    );
  }, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const parsed = useMemo(() => {
    const candidate = {
      ...form,
      days: Number(form.days),
      travellers: Number(form.travellers),
      budget: Number(form.budget),
    };
    return schema.safeParse(candidate);
  }, [form]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = document.getElementById(`field-${Object.keys(next)[0]}`);
      first?.focus();
      return;
    }
    const result = planTrip(parsed.data as PlannerInput);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    onPlanned(result.itinerary);
  };

  const err = (key: string) =>
    errors[key] ? (
      <p id={`err-${key}`} className="mt-1.5 text-sm text-vermilion-bright">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="grid gap-10">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="md:col-span-2">
          <Label htmlFor="field-destination">Where to?</Label>
          <select
            id="field-destination"
            value={form.destination}
            onChange={(e) => set("destination", e.target.value)}
            aria-invalid={Boolean(errors["destination"])}
            aria-describedby={errors["destination"] ? "err-destination" : undefined}
            className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
          >
            <option value="">Choose a state, region or place…</option>
            <optgroup label="Regions">
              {regions.map((r) => (
                <option key={r} value={`region:${r}`}>
                  {r} India
                </option>
              ))}
            </optgroup>
            <optgroup label="States & union territories">
              {states.map((s) => (
                <option key={s.id} value={`state:${s.id}`}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Start from a place">
              {[...destinations]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((d) => (
                  <option key={d.id} value={`dest:${d.id}`}>
                    {d.name}
                  </option>
                ))}
            </optgroup>
          </select>
          {err("destination")}
        </div>
        <div>
          <Label htmlFor="field-startDate">Start date</Label>
          <Input
            id="field-startDate"
            type="date"
            min={today()}
            value={form.startDate}
            onChange={(e) => set("startDate", e.target.value)}
            aria-invalid={Boolean(errors["startDate"])}
            className="mt-2 h-11"
          />
          {err("startDate")}
        </div>
        <div>
          <Label htmlFor="field-days">Number of days</Label>
          <Input
            id="field-days"
            type="number"
            inputMode="numeric"
            min={1}
            max={21}
            value={form.days}
            onChange={(e) => set("days", e.target.value)}
            aria-invalid={Boolean(errors["days"])}
            className="mt-2 h-11"
          />
          {err("days")}
        </div>
        <div>
          <Label htmlFor="field-travellers">Travellers</Label>
          <Input
            id="field-travellers"
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            value={form.travellers}
            onChange={(e) => set("travellers", e.target.value)}
            aria-invalid={Boolean(errors["travellers"])}
            className="mt-2 h-11"
          />
          {err("travellers")}
        </div>
        <div>
          <Label htmlFor="field-budget">Total budget (₹)</Label>
          <Input
            id="field-budget"
            type="number"
            inputMode="numeric"
            min={1000}
            step={1000}
            value={form.budget}
            onChange={(e) => set("budget", e.target.value)}
            aria-invalid={Boolean(errors["budget"])}
            className="mt-2 h-11"
          />
          {err("budget")}
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">What are you into?</legend>
        <div id="field-interests" tabIndex={-1} className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(categoryLabels) as Category[]).map((c) => {
            const on = form.interests.includes(c);
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  set(
                    "interests",
                    on ? form.interests.filter((x) => x !== c) : [...form.interests, c],
                  )
                }
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  on
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary",
                )}
              >
                {categoryLabels[c]}
              </button>
            );
          })}
        </div>
        {err("interests")}
      </fieldset>

      <div className="grid gap-8 md:grid-cols-2">
        <ChoiceGroup
          legend="Travel pace"
          name="pace"
          options={PACES}
          value={form.pace}
          onChange={(v) => set("pace", v)}
        />
        <ChoiceGroup
          legend="Travel style"
          name="comfort"
          options={COMFORTS}
          value={form.comfort}
          onChange={(v) => set("comfort", v)}
        />
      </div>

      {formError && (
        <p
          role="alert"
          className="rounded-lg border border-vermilion-bright/50 bg-vermilion/10 p-4 text-sm"
        >
          {formError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" className="rounded-full">
          <Wand2 aria-hidden="true" />
          Build my itinerary
        </Button>
        <Link
          to="/plan/quiz"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <Compass className="size-4" aria-hidden="true" /> Not sure where? Take the travel quiz
        </Link>
      </div>
    </form>
  );
}

function ChoiceGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string; text: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer flex-col rounded-lg border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
              value === o.value
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/60",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <span className="font-display text-lg">{o.label}</span>
            <span className="text-xs text-muted-foreground">{o.text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
