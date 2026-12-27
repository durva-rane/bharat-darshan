import { createFileRoute } from "@tanstack/react-router";
import { Bot, Info, SendHorizontal, Trash2, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AppLink } from "@/components/site/AppLink";
import { ItemRow } from "@/components/site/Cards";
import { Container, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { resolveRef } from "@/lib/catalog";
import { reply, type CompanionReply } from "@/lib/companion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plan/companion")({
  head: () => ({
    meta: [
      { title: "Travel companion (demo) — ideas for your India trip | Bharat Darshan" },
      {
        name: "description",
        content:
          "A rule-based chat that suggests destinations, festivals, food and trip outlines from the Bharat Darshan guide.",
      },
    ],
  }),
  component: CompanionPage,
});

type Message = { id: number; from: "you" | "guide"; text: string; reply?: CompanionReply };

const STARTERS = [
  "Beaches in December",
  "Plan 5 days in Rajasthan for 2 people under 60k",
  "Offbeat mountains in summer",
  "What should I eat in Kerala?",
  "Festivals in October",
  "How do I say thank you in Tamil?",
];

const WELCOME: Message = {
  id: 0,
  from: "guide",
  text: "Namaste! Tell me what you're in the mood for — a place, a month, an interest or a budget — and I'll point you to places, festivals, food and trip outlines from this guide.",
};

function CompanionPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLLIElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, thinking]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "you", text: trimmed }]);
    setDraft("");
    setThinking(true);
    // A short pause so the reply reads as a reply; the answer itself is computed instantly.
    window.setTimeout(() => {
      const r = reply(trimmed);
      setMessages((m) => [...m, { id: nextId.current++, from: "guide", text: r.text, reply: r }]);
      setThinking(false);
    }, 350);
  };

  return (
    <>
      <PageHeader
        eyebrow="Travel companion"
        title="Ask for ideas, get a starting point"
        crumbs={[{ label: "Plan your trip", to: "/plan" }, { label: "Travel companion" }]}
      />
      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          <p className="flex items-start gap-3 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong>Demo, not AI.</strong> This companion matches keywords in your message against
              the guide's own data (places, months, interests, budgets). It doesn't understand
              free-form questions the way an AI assistant would, and it never sends your messages
              anywhere.
            </span>
          </p>

          <div className="mt-6 rounded-xl border border-border bg-card/40">
            <ol
              className="grid max-h-[60vh] min-h-[22rem] gap-5 overflow-y-auto p-5 md:p-6"
              aria-live="polite"
              aria-label="Conversation"
            >
              {messages.map((m) => (
                <li key={m.id} className={cn("flex gap-3", m.from === "you" && "flex-row-reverse")}>
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full",
                      m.from === "you" ? "bg-secondary" : "bg-primary text-primary-foreground",
                    )}
                    aria-hidden="true"
                  >
                    {m.from === "you" ? (
                      <UserRound className="size-4" />
                    ) : (
                      <Bot className="size-4" />
                    )}
                  </span>
                  <div className={cn("max-w-[85%]", m.from === "you" && "text-right")}>
                    <span className="sr-only">
                      {m.from === "you" ? "You said:" : "Guide replied:"}
                    </span>
                    <p
                      className={cn(
                        "inline-block rounded-2xl px-4 py-3 text-left text-sm leading-relaxed",
                        m.from === "you"
                          ? "rounded-tr-sm bg-secondary"
                          : "rounded-tl-sm bg-background/70",
                      )}
                    >
                      {m.text}
                    </p>
                    {m.reply?.refs && m.reply.refs.length > 0 && (
                      <ul className="mt-3 grid gap-2">
                        {m.reply.refs.map((ref) => {
                          const item = resolveRef(ref);
                          return item ? (
                            <li key={ref}>
                              <ItemRow item={item} />
                            </li>
                          ) : null;
                        })}
                      </ul>
                    )}
                    {m.reply?.actions && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.reply.actions.map((a) => (
                          <AppLink
                            key={a.label}
                            link={a.link}
                            className="rounded-full border border-primary/60 px-3 py-1.5 text-xs text-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            {a.label}
                          </AppLink>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
              {thinking && (
                <li className="flex gap-3" role="status">
                  <span
                    className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground"
                    aria-hidden="true"
                  >
                    <Bot className="size-4" />
                  </span>
                  <span className="rounded-2xl rounded-tl-sm bg-background/70 px-4 py-3 text-sm text-muted-foreground">
                    Looking through the guide…
                  </span>
                </li>
              )}
              <li ref={endRef} aria-hidden="true" />
            </ol>
            <div className="border-t border-border p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-border px-3 py-1 text-xs text-foreground/85 hover:border-primary hover:text-primary"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(draft);
                }}
              >
                <label htmlFor="companion-input" className="sr-only">
                  Your message
                </label>
                <input
                  id="companion-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={300}
                  placeholder="e.g. Wildlife in March, or 7 days in Kerala"
                  className="h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="size-11 rounded-full"
                  disabled={!draft.trim() || thinking}
                  aria-label="Send"
                >
                  <SendHorizontal aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-11 rounded-full"
                  onClick={() => setMessages([WELCOME])}
                  disabled={messages.length <= 1}
                  aria-label="Clear conversation"
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
