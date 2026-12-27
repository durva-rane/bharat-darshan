import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { kindLabels, type CatalogItem, type CatalogKind } from "@/lib/catalog";
import { useNavigateTo } from "@/lib/navigate";
import { search } from "@/lib/search";

import { Photo } from "./Photo";

const SUGGESTIONS = ["Taj Mahal", "Kerala", "Diwali", "Biryani", "Waterfalls", "Monsoon", "Tamil"];

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const navigateTo = useNavigateTo();
  const results = useMemo(() => search(query, undefined, 24), [query]);

  const grouped = useMemo(() => {
    const groups = new Map<CatalogKind, CatalogItem[]>();
    for (const item of results) {
      const list = groups.get(item.kind) ?? [];
      if (list.length < 5) list.push(item);
      groups.set(item.kind, list);
    }
    return [...groups.entries()];
  }, [results]);

  const go = (item: CatalogItem) => {
    onOpenChange(false);
    navigateTo(item.link);
  };

  const seeAll = () => {
    onOpenChange(false);
    navigate({ to: "/search", search: { q: query.trim() } });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setQuery("");
      }}
    >
      <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden border-border p-0">
        <DialogTitle className="sr-only">Search Bharat Darshan</DialogTitle>
        <Command
          shouldFilter={false}
          className="bg-popover"
          label="Search destinations, festivals, food and more"
        >
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim() && (e.metaKey || e.ctrlKey)) seeAll();
              }}
              placeholder="Search places, states, festivals, food…"
              aria-label="Search"
              className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>
          <CommandList className="max-h-[60vh]">
            {query.trim() === "" ? (
              <div className="p-4">
                <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Try</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setQuery(s)}
                      className="rounded-full border border-border px-3 py-1 text-sm hover:border-primary hover:text-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <CommandEmpty>
                  No matches for “{query}”. Try a state, a city or a festival name.
                </CommandEmpty>
                {grouped.map(([kind, items]) => (
                  <CommandGroup key={kind} heading={kindLabels[kind]}>
                    {items.map((item) => (
                      <CommandItem
                        key={item.ref}
                        value={item.ref}
                        onSelect={() => go(item)}
                        className="gap-3"
                      >
                        <span className="relative size-10 shrink-0 overflow-hidden rounded bg-muted">
                          <Photo
                            photo={item.photo}
                            alt=""
                            sizes="40px"
                            fallbackLabel={item.title.slice(0, 1)}
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate">{item.title}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {item.subtitle}
                          </span>
                        </span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
                {results.length > 0 && (
                  <CommandGroup>
                    <CommandItem
                      value="__all"
                      onSelect={seeAll}
                      className="justify-between text-primary"
                    >
                      See all results for “{query.trim()}”
                      <ArrowRight aria-hidden="true" />
                    </CommandItem>
                  </CommandGroup>
                )}
              </>
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
