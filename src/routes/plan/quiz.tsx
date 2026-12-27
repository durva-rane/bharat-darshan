import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, RotateCcw, Route as RouteIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { DestinationCard } from "@/components/site/Cards";
import { Container, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { destinations } from "@/content/destinations";
import { quiz, type QuizWeights } from "@/content/quiz";
import { stateById } from "@/content/states";
import type { Destination } from "@/content/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plan/quiz")({
  head: () => ({
    meta: [
      { title: "Travel quiz — which part of India suits you? | Bharat Darshan" },
      {
        name: "description",
        content:
          "Six quick questions match you with Indian destinations that fit your interests, season and budget.",
      },
    ],
  }),
  component: QuizPage,
});

function scoreAll(answers: QuizWeights[]) {
  const total: Required<Omit<QuizWeights, "season">> & { season?: QuizWeights["season"] } = {
    categories: {},
    regions: {},
    offbeat: 0,
    thrift: 0,
  };
  for (const w of answers) {
    for (const [k, v] of Object.entries(w.categories ?? {}))
      total.categories[k as keyof typeof total.categories] =
        (total.categories[k as keyof typeof total.categories] ?? 0) + v;
    for (const [k, v] of Object.entries(w.regions ?? {}))
      total.regions[k as keyof typeof total.regions] =
        (total.regions[k as keyof typeof total.regions] ?? 0) + v;
    if (w.season) total.season = w.season;
    total.offbeat += w.offbeat ?? 0;
    total.thrift += w.thrift ?? 0;
  }

  const score = (d: Destination) => {
    let s = 0;
    for (const c of d.categories) s += total.categories[c] ?? 0;
    s += total.regions[stateById.get(d.stateId)!.region] ?? 0;
    if (total.season) s += d.seasons.includes(total.season) ? 3 : -4;
    s += d.gem ? total.offbeat : -total.offbeat / 2;
    s += total.thrift * (2 - d.costLevel);
    if (d.heritage?.kind === "museum") s -= 3;
    return s;
  };

  const ranked = destinations.map((d) => ({ d, s: score(d) })).sort((a, b) => b.s - a.s);
  const best = ranked[0]?.s || 1;
  return ranked
    .slice(0, 6)
    .map(({ d, s }) => ({ d, match: Math.max(40, Math.round((s / best) * 97)) }));
}

function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const done = step >= quiz.length;

  const results = useMemo(
    () =>
      done ? scoreAll(answers.map((a, i) => (a === null ? {} : quiz[i]!.options[a]!.weights))) : [],
    [done, answers],
  );

  const q = quiz[Math.min(step, quiz.length - 1)]!;
  const chosen = answers[step];

  return (
    <>
      <PageHeader
        eyebrow="Travel quiz"
        title={done ? "Your India, matched" : "Where in India should you go?"}
        text={
          done
            ? "Based on your answers, these places are a great fit. Open one, save it, or plan a trip around it."
            : "Six quick questions. No sign-up, no wrong answers."
        }
        crumbs={[{ label: "Plan your trip", to: "/plan" }, { label: "Travel quiz" }]}
      />
      <Container className="py-14">
        {!done ? (
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Question {step + 1} of {quiz.length}
              </span>
              <span>{Math.round((step / quiz.length) * 100)}%</span>
            </div>
            <Progress
              value={(step / quiz.length) * 100}
              className="mt-2 h-1.5"
              aria-label="Quiz progress"
            />
            <fieldset key={q.id} className="page-enter mt-10">
              <legend className="font-display text-3xl text-balance md:text-4xl">
                {q.question}
              </legend>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {q.options.map((o, i) => (
                  <label
                    key={o.label}
                    className={cn(
                      "flex cursor-pointer flex-col rounded-xl border p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                      chosen === i
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/60",
                    )}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={chosen === i}
                      onChange={() => setAnswers((a) => a.map((v, j) => (j === step ? i : v)))}
                      className="sr-only"
                    />
                    <span className="font-display text-xl">{o.label}</span>
                    {o.detail && (
                      <span className="mt-1 text-sm text-muted-foreground">{o.detail}</span>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-10 flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
              >
                <ArrowLeft aria-hidden="true" /> Back
              </Button>
              <Button
                className="rounded-full"
                onClick={() => setStep((s) => s + 1)}
                disabled={chosen === null}
              >
                {step === quiz.length - 1 ? "See my matches" : "Next"}{" "}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map(({ d, match }, i) => (
                <li key={d.id} className="relative">
                  <span className="absolute top-3 left-3 z-20 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {i === 0 ? "Best match · " : ""}
                    {match}%
                  </span>
                  <DestinationCard destination={d} />
                  <Link
                    to="/plan"
                    search={{ to: `dest:${d.id}` }}
                    className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <RouteIcon className="size-4" aria-hidden="true" /> Plan a trip around {d.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-3">
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => {
                  setAnswers(quiz.map(() => null));
                  setStep(0);
                }}
              >
                <RotateCcw aria-hidden="true" /> Retake the quiz
              </Button>
              <Button asChild className="rounded-full">
                <Link to="/plan/companion">Ask the travel companion</Link>
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Matches are calculated from your answers with a simple scoring rule, not AI.
            </p>
          </>
        )}
      </Container>
    </>
  );
}
