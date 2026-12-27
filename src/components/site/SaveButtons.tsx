import { Link } from "@tanstack/react-router";
import { Bookmark, CheckCircle2, FolderPlus, Heart, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { journal, useHydrated, useJournal, type ListName } from "@/lib/journal";
import { cn } from "@/lib/utils";

const LISTS: {
  list: ListName;
  icon: typeof Heart;
  on: string;
  off: string;
  added: string;
  removed: string;
}[] = [
  {
    list: "favourites",
    icon: Heart,
    on: "Favourite",
    off: "Favourite",
    added: "added to favourites",
    removed: "removed from favourites",
  },
  {
    list: "wishlist",
    icon: Bookmark,
    on: "On wishlist",
    off: "Wishlist",
    added: "added to your wishlist",
    removed: "removed from your wishlist",
  },
  {
    list: "visited",
    icon: CheckCircle2,
    on: "Visited",
    off: "Mark visited",
    added: "marked as visited",
    removed: "no longer marked visited",
  },
];

/** Compact heart for cards. */
export function FavouriteToggle({
  refId,
  name,
  className,
}: {
  refId: string;
  name: string;
  className?: string;
}) {
  const data = useJournal();
  const hydrated = useHydrated();
  const active = hydrated && data.favourites.includes(refId);
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const added = journal.toggle("favourites", refId);
        toast(added ? `${name} added to favourites` : `${name} removed from favourites`, {
          action: { label: "Undo", onClick: () => journal.toggle("favourites", refId) },
        });
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className={cn(
        "grid size-9 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition hover:scale-105 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        active && "text-vermilion-bright",
        className,
      )}
    >
      <Heart className={cn("size-4", active && "fill-current")} aria-hidden="true" />
    </button>
  );
}

/** Full row of save actions for detail pages. */
export function SaveBar({
  refId,
  name,
  className,
}: {
  refId: string;
  name: string;
  className?: string;
}) {
  const data = useJournal();
  const hydrated = useHydrated();
  const [newName, setNewName] = useState("");

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {LISTS.map(({ list, icon: Icon, on, off, added, removed }) => {
        const active = hydrated && data[list].includes(refId);
        return (
          <Button
            key={list}
            type="button"
            variant={active ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            aria-pressed={active}
            onClick={() => {
              const nowAdded = journal.toggle(list, refId);
              toast(`${name} ${nowAdded ? added : removed}`, {
                action: { label: "Undo", onClick: () => journal.toggle(list, refId) },
              });
            }}
          >
            <Icon
              className={cn(active && list === "favourites" && "fill-current")}
              aria-hidden="true"
            />
            {active ? on : off}
          </Button>
        );
      })}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="outline" size="sm" className="rounded-full">
            <FolderPlus aria-hidden="true" />
            Collections
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuLabel>Save {name} to…</DropdownMenuLabel>
          {data.collections.length === 0 && (
            <p className="px-2 py-1.5 text-xs text-muted-foreground">
              No collections yet. Create one below.
            </p>
          )}
          {data.collections.map((c) => (
            <DropdownMenuCheckboxItem
              key={c.id}
              checked={c.items.includes(refId)}
              onCheckedChange={() => {
                journal.toggleInCollection(c.id, refId);
                toast(`${c.items.includes(refId) ? "Removed from" : "Added to"} “${c.name}”`);
              }}
              onSelect={(e) => e.preventDefault()}
            >
              {c.name}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuSeparator />
          <form
            className="flex items-center gap-1 p-1"
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = newName.trim();
              if (!trimmed) return;
              const c = journal.addCollection(trimmed);
              journal.toggleInCollection(c.id, refId);
              setNewName("");
              toast(`Created “${trimmed}” and added ${name}`);
            }}
          >
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
              placeholder="New collection name"
              aria-label="New collection name"
              maxLength={60}
              className="h-8 min-w-0 flex-1 rounded-md border border-input bg-transparent px-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
            />
            <Button type="submit" size="icon" className="size-8" aria-label="Create collection">
              <Plus aria-hidden="true" />
            </Button>
          </form>
          <DropdownMenuItem asChild>
            <Link to="/journal" hash="collections" className="text-xs text-muted-foreground">
              Manage collections in your journal
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
