import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

import { Container, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { languageById, languages, type Language } from "@/content/languages";
import { stateById } from "@/content/states";
import { idParam } from "@/lib/search-params";
import { cn } from "@/lib/utils";

type LangSearch = { lang?: string | undefined };

export const Route = createFileRoute("/culture/languages")({
  validateSearch: (s: Record<string, unknown>): LangSearch => ({
    lang: idParam(s["lang"]),
  }),
  head: () => ({
    meta: [
      { title: "Language explorer — say hello in Indian languages | Bharat Darshan" },
      {
        name: "description",
        content:
          "Greetings and everyday phrases in Hindi, Tamil, Bengali, Telugu and more, with scripts and pronunciation guides.",
      },
    ],
  }),
  component: LanguagesPage,
});

/** Which speech-synthesis languages the browser can actually voice. Empty until voices load. */
function useVoices() {
  const [langs, setLangs] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () =>
      setLangs(new Set(window.speechSynthesis.getVoices().map((v) => v.lang.replace("_", "-"))));
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);
  return langs;
}

function speak(text: string, lang: string) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === lang);
  if (voice) u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function LanguagesPage() {
  const { lang } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const current: Language = (lang && languageById.get(lang)) || languages[0]!;
  const voices = useVoices();
  const canSpeak = voices.has(current.speechLang);
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  useEffect(() => {
    setRevealed(new Set());
  }, [current.id, practice]);

  return (
    <>
      <PageHeader
        eyebrow="Language explorer"
        title="Say it like a local"
        text="India has 22 scheduled languages and hundreds more. A few words in the local language go a long way — here are greetings and everyday phrases, with a sound guide (capitals show the stressed syllable)."
        crumbs={[{ label: "Culture", to: "/culture" }, { label: "Languages" }]}
      />
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="Languages">
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {languages.map((l) => (
                <li key={l.id} className="shrink-0">
                  <button
                    type="button"
                    aria-current={current.id === l.id ? "true" : undefined}
                    onClick={() =>
                      navigate({ search: { lang: l.id }, replace: true, resetScroll: false })
                    }
                    className={cn(
                      "flex w-full items-baseline justify-between gap-4 rounded-lg border px-4 py-3 text-left transition-colors",
                      current.id === l.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/60",
                    )}
                  >
                    <span className="font-display text-lg">{l.name}</span>
                    <span className="text-lg text-foreground/70" lang={l.speechLang}>
                      {l.nativeName}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="lang-title">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="lang-title" className="font-display text-4xl">
                  {current.name}{" "}
                  <span className="text-foreground/70" lang={current.speechLang}>
                    {current.nativeName}
                  </span>
                </h2>
                <p className="mt-2 text-foreground/85">{current.intro}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {current.script} script · {current.speakers} · Spoken in{" "}
                  {current.stateIds.slice(0, 4).map((id, i) => (
                    <span key={id}>
                      {i > 0 && ", "}
                      <Link
                        to="/explore/$stateId"
                        params={{ stateId: id }}
                        className="hover:text-primary"
                      >
                        {stateById.get(id)?.name}
                      </Link>
                    </span>
                  ))}
                  {current.stateIds.length > 4 && " and more"}
                </p>
              </div>
              <Button
                variant={practice ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setPractice((p) => !p)}
                aria-pressed={practice}
              >
                {practice ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                {practice ? "Practice mode on" : "Practice mode"}
              </Button>
            </div>

            {!canSpeak && voices.size > 0 && (
              <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <VolumeX className="size-4" aria-hidden="true" /> Your browser has no {current.name}{" "}
                voice installed, so use the sound guide below.
              </p>
            )}

            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {current.phrases.map((p, i) => {
                const hidden = practice && !revealed.has(i);
                return (
                  <li key={p.meaning} className="rounded-xl border border-border bg-card/50 p-6">
                    <p className="text-xs tracking-[0.2em] text-primary uppercase">{p.meaning}</p>
                    <p className="mt-3 font-display text-3xl" lang={current.speechLang}>
                      {p.native}
                    </p>
                    {hidden ? (
                      <button
                        type="button"
                        onClick={() => setRevealed((r) => new Set(r).add(i))}
                        className="mt-3 rounded-full border border-dashed border-border px-4 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary"
                      >
                        Say it, then reveal
                      </button>
                    ) : (
                      <>
                        <p className="mt-2 text-lg">{p.roman}</p>
                        <p className="text-sm text-muted-foreground">Sounds like: {p.sounds}</p>
                      </>
                    )}
                    {canSpeak && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-3 -ml-2"
                        onClick={() => speak(p.native, current.speechLang)}
                        aria-label={`Listen to “${p.meaning}” in ${current.name}`}
                      >
                        <Volume2 aria-hidden="true" /> Listen
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              Listening uses your device's built-in text-to-speech voice, when one is available for
              this language. Sound guides are approximate.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
