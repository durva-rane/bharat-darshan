import { createFileRoute, Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Bookmark,
  CalendarDays,
  Camera,
  CheckCircle2,
  Copy,
  ExternalLink,
  Link2,
  Link2Off,
  Share2,
  Cloud,
  CloudOff,
  FolderOpen,
  Heart,
  ImageOff,
  Loader2,
  NotebookPen,
  Pencil,
  Plus,
  Route as RouteIcon,
  Trash2,
  Upload,
  UserRound,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { ItemRow } from "@/components/site/Cards";
import { Container, EmptyState, PageHeader } from "@/components/site/Layout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { photoFor } from "@/content/media";
import { resolveRef } from "@/lib/catalog";
import {
  journal,
  journalPhotos,
  uid,
  useAccountStatus,
  useCurrentProfile,
  useHydrated,
  useJournal,
  type Collection,
  type JournalNote,
  type ListName,
  type PhotoMeta,
} from "@/lib/journal";
import { useOnline } from "@/lib/offline";
import { MAX_PHOTO_BYTES, shrink } from "@/lib/photo-store";
import { cn } from "@/lib/utils";
import { dayDate, estimate, formatINR, type Itinerary } from "@/lib/planner";

const TABS = ["saved", "itineraries", "collections", "notes", "photos"] as const;
type Tab = (typeof TABS)[number];

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "My travel journal — favourites, itineraries, notes and photos | Bharat Darshan" },
      {
        name: "description",
        content:
          "Your saved places, wishlist, visited list, itineraries, collections, notes and travel photos.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  const hydrated = useHydrated();
  const data = useJournal();
  const profile = useCurrentProfile();
  const location = useLocation();
  const navigate = useNavigate();
  const hashTab = (TABS as readonly string[]).includes(location.hash)
    ? (location.hash as Tab)
    : "saved";

  const counts: Record<Tab, number> = {
    saved: data.favourites.length + data.wishlist.length + data.visited.length,
    itineraries: data.itineraries.length,
    collections: data.collections.length,
    notes: data.notes.length,
    photos: data.photos.length,
  };
  const labels: Record<Tab, { label: string; icon: typeof Heart }> = {
    saved: { label: "Saved places", icon: Heart },
    itineraries: { label: "Itineraries", icon: RouteIcon },
    collections: { label: "Collections", icon: FolderOpen },
    notes: { label: "Notes", icon: NotebookPen },
    photos: { label: "Photos", icon: Camera },
  };

  return (
    <>
      <PageHeader
        eyebrow="My travel journal"
        title={hydrated && profile ? `${profile.name}'s India` : "Your India, kept in one place"}
        text="Favourites, wishlist, places you've been, saved trips, collections, notes and your own photos."
        photo={photoFor("Pangong Tso")}
        crumbs={[{ label: "My travel journal" }]}
      >
        <ProfileStatus />
      </PageHeader>

      <Container className="py-12">
        {!hydrated ? (
          <div className="grid gap-4" aria-busy="true" aria-label="Loading your journal">
            <Skeleton className="h-10 w-full max-w-xl" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <Tabs
            value={hashTab}
            onValueChange={(value) =>
              navigate({ to: "/journal", hash: value, replace: true, resetScroll: false })
            }
          >
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-card/60 p-1">
              {TABS.map((tab) => {
                const Icon = labels[tab].icon;
                return (
                  <TabsTrigger key={tab} value={tab} className="gap-2 px-3 py-2">
                    <Icon className="size-4" aria-hidden="true" />
                    {labels[tab].label}
                    <span className="rounded-full bg-background/60 px-1.5 text-xs tabular-nums">
                      {counts[tab]}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
            <TabsContent value="saved" className="mt-8">
              <SavedLists />
            </TabsContent>
            <TabsContent value="itineraries" className="mt-8">
              <Itineraries items={data.itineraries} />
            </TabsContent>
            <TabsContent value="collections" className="mt-8">
              <Collections items={data.collections} />
            </TabsContent>
            <TabsContent value="notes" className="mt-8">
              <Notes items={data.notes} />
            </TabsContent>
            <TabsContent value="photos" className="mt-8">
              <Photos items={data.photos} />
            </TabsContent>
          </Tabs>
        )}
      </Container>
    </>
  );
}

function ProfileStatus() {
  const hydrated = useHydrated();
  const profile = useCurrentProfile();
  const { configured, sync } = useAccountStatus();
  const online = useOnline();
  if (!hydrated) return <Skeleton className="h-12 w-80 max-w-full" />;
  const status = {
    guest: null,
    loading: { icon: Loader2, text: "Syncing…", spin: true },
    synced: { icon: Cloud, text: "Saved to your account", spin: false },
    error: {
      icon: CloudOff,
      text: "Couldn't reach your account. Showing your last saved copy.",
      spin: false,
    },
  }[sync];
  return (
    <div
      className="inline-flex max-w-xl flex-wrap items-center gap-3 rounded-lg border border-border bg-background/70 px-4 py-3 text-sm backdrop-blur"
      role="status"
    >
      {!online && (
        <span className="inline-flex w-full items-center gap-1.5 font-medium text-primary">
          <WifiOff className="size-4" aria-hidden="true" /> You're offline. Your saved places and
          trips on this device are still here; changes need a connection to sync.
        </span>
      )}
      <UserRound className="size-4 text-primary" aria-hidden="true" />
      {profile ? (
        <>
          <span>
            Signed in as <strong>{profile.name}</strong>.
          </span>
          {status && (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <status.icon
                className={cn("size-3.5", status.spin && "animate-spin")}
                aria-hidden="true"
              />
              {status.text}
            </span>
          )}
        </>
      ) : configured ? (
        <>
          <span>You're using the journal as a guest. Everything is saved in this browser.</span>
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in to sync it
          </Link>
        </>
      ) : (
        <span>Your journal is saved in this browser.</span>
      )}
    </div>
  );
}

/* ---------- Saved lists ---------- */

const LISTS: { list: ListName; title: string; icon: typeof Heart; empty: string }[] = [
  {
    list: "favourites",
    title: "Favourites",
    icon: Heart,
    empty: "Tap the heart on any place, festival or dish to keep it here.",
  },
  {
    list: "wishlist",
    title: "Wishlist",
    icon: Bookmark,
    empty: "Add places you'd like to go from any destination page.",
  },
  {
    list: "visited",
    title: "Visited",
    icon: CheckCircle2,
    empty: "Mark places you've been to build your own map of India.",
  },
];

function SavedLists() {
  const data = useJournal();
  const total = data.favourites.length + data.wishlist.length + data.visited.length;
  if (total === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Nothing saved yet"
        text="Save places, festivals, dishes and experiences as you explore, and they'll appear here."
        action={
          <Button asChild>
            <Link to="/explore">Start exploring</Link>
          </Button>
        }
      />
    );
  }
  return (
    <div className="grid gap-10 lg:grid-cols-3">
      {LISTS.map(({ list, title, icon: Icon, empty }) => {
        const refs = data[list];
        return (
          <section key={list} aria-labelledby={`list-${list}`}>
            <h2 id={`list-${list}`} className="flex items-center gap-2 font-display text-2xl">
              <Icon className="size-5 text-primary" aria-hidden="true" /> {title}
              <span className="text-base text-muted-foreground">({refs.length})</span>
            </h2>
            {refs.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-border p-5 text-sm text-muted-foreground">
                {empty}
              </p>
            ) : (
              <ul className="mt-4 grid gap-3">
                {refs.map((ref) => {
                  const item = resolveRef(ref);
                  return (
                    <li key={ref}>
                      {item ? (
                        <ItemRow
                          item={item}
                          action={
                            <RemoveButton
                              label={`Remove ${item.title} from ${title.toLowerCase()}`}
                              onClick={() => {
                                journal.remove(list, ref);
                                toast(`${item.title} removed from ${title.toLowerCase()}`, {
                                  action: {
                                    label: "Undo",
                                    onClick: () => journal.toggle(list, ref),
                                  },
                                });
                              }}
                            />
                          }
                        />
                      ) : (
                        <MissingRow onRemove={() => journal.remove(list, ref)} />
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button size="icon" variant="ghost" aria-label={label} title={label} onClick={onClick}>
      <X className="size-4" />
    </Button>
  );
}

function MissingRow({ onRemove }: { onRemove: () => void }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
      This item is no longer in the guide.
      <Button size="sm" variant="ghost" onClick={onRemove}>
        Remove
      </Button>
    </div>
  );
}

/* ---------- Itineraries ---------- */

function Itineraries({ items }: { items: Itinerary[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={RouteIcon}
        title="No saved itineraries"
        text="Plan a trip with the trip planner, then save it to edit later."
        action={
          <Button asChild>
            <Link to="/plan">Plan a trip</Link>
          </Button>
        }
      />
    );
  }
  const dateFormat = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((it) => {
        const cost = estimate(it);
        const start = dayDate(it, 0);
        const end = dayDate(it, Math.max(0, it.days.length - 1));
        return (
          <li key={it.id} className="flex flex-col rounded-lg border border-border bg-card p-5">
            <p className="text-[11px] tracking-[0.2em] text-primary uppercase">
              {it.days.length} days · {it.input.travellers}{" "}
              {it.input.travellers === 1 ? "traveller" : "travellers"}
            </p>
            <h3 className="mt-1 font-display text-2xl">{it.title}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="size-4" aria-hidden="true" />
              {Number.isNaN(start.getTime())
                ? "Dates not set"
                : `${dateFormat.format(start)} – ${dateFormat.format(end)}`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Estimated {formatINR(cost.total)} in total ({formatINR(cost.perPerson)} per person)
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/plan" search={{ edit: it.id }}>
                  <Pencil className="size-4" /> Open and edit
                </Link>
              </Button>
              <ShareTrip trip={it} />
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  journal.deleteItinerary(it.id);
                  toast(`Deleted "${it.title}"`, {
                    // Deleting ends the share link; a restored trip starts unshared.
                    action: {
                      label: "Undo",
                      onClick: () => journal.saveItinerary({ ...it, shareId: undefined }),
                    },
                  });
                }}
              >
                <Trash2 className="size-4" /> Delete
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function ShareTrip({ trip }: { trip: Itinerary }) {
  const signedIn = Boolean(useCurrentProfile());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url =
    trip.shareId && typeof window !== "undefined"
      ? `${window.location.origin}/trip/${trip.shareId}`
      : null;

  const run = async (action: () => Promise<{ ok: boolean; error?: string }>) => {
    setBusy(true);
    setError(null);
    const result = await action();
    setBusy(false);
    if (!result.ok) setError(result.error ?? "Something went wrong.");
    return result.ok;
  };

  return (
    <Dialog onOpenChange={() => setError(null)}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Share2 className="size-4" /> {trip.shareId ? "Shared" : "Share"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share "{trip.title}"</DialogTitle>
          <DialogDescription>
            Anyone with the link can view this trip without signing in. They can't change it or see
            anything else in your journal.
          </DialogDescription>
        </DialogHeader>
        {!signedIn ? (
          <div className="grid gap-3">
            <p className="text-sm text-muted-foreground">
              Sharing needs an account, so the trip can be read from anywhere.
            </p>
            <Button asChild className="justify-self-start">
              <Link to="/login">Sign in to share</Link>
            </Button>
          </div>
        ) : url ? (
          <div className="grid gap-3">
            <Label htmlFor={`share-${trip.id}`}>Link to this trip</Label>
            <div className="flex gap-2">
              <Input
                id={`share-${trip.id}`}
                value={url}
                readOnly
                onFocus={(e) => e.target.select()}
              />
              <Button
                type="button"
                onClick={() =>
                  navigator.clipboard
                    .writeText(url)
                    .then(() => toast("Link copied"))
                    .catch(() => setError("Couldn't copy. Select the link and copy it yourself."))
                }
              >
                <Copy className="size-4" /> Copy
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="ghost" size="sm">
                <a href={url} target="_blank" rel="noreferrer">
                  <ExternalLink className="size-4" /> Open
                </a>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                disabled={busy}
                onClick={() =>
                  void run(() => journal.stopSharing(trip.id)).then(
                    (ok) => ok && toast("Sharing stopped. The old link no longer works."),
                  )
                }
              >
                {busy ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Link2Off className="size-4" />
                )}
                Stop sharing
              </Button>
            </div>
          </div>
        ) : (
          <Button
            className="justify-self-start"
            disabled={busy}
            onClick={() => void run(() => journal.shareItinerary(trip.id))}
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Link2 className="size-4" />}
            Create a link
          </Button>
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ---------- Collections ---------- */

const collectionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Give the collection a name.")
    .max(60, "Keep the name under 60 characters."),
  description: z.string().trim().max(200, "Keep the description under 200 characters."),
});

function Collections({ items }: { items: Collection[] }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = collectionSchema.safeParse({ name, description });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form.");
      return;
    }
    journal.addCollection(parsed.data.name, parsed.data.description || undefined);
    toast(`Created "${parsed.data.name}"`);
    setName("");
    setDescription("");
    setError(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
      <form
        onSubmit={create}
        noValidate
        className="h-fit rounded-lg border border-border bg-card p-5"
        aria-labelledby="new-collection"
      >
        <h2 id="new-collection" className="font-display text-xl">
          New collection
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Group places for a theme or a trip, such as "Monsoon in the Ghats".
        </p>
        <div className="mt-4 grid gap-2">
          <Label htmlFor="collection-name">Name</Label>
          <Input
            id="collection-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "collection-error" : undefined}
            maxLength={80}
          />
        </div>
        <div className="mt-3 grid gap-2">
          <Label htmlFor="collection-description">Description (optional)</Label>
          <Textarea
            id="collection-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={240}
          />
        </div>
        {error && (
          <p id="collection-error" role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" className="mt-4 w-full">
          <Plus className="size-4" /> Create collection
        </Button>
      </form>

      {items.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="No collections yet"
          text="Create one here, then add places to it from any destination page with the Collections button."
        />
      ) : (
        <ul className="grid gap-6">
          {items.map((c) => (
            <li key={c.id}>
              <CollectionCard collection={c} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CollectionCard({ collection: c }: { collection: Collection }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(c.name);
  const [description, setDescription] = useState(c.description ?? "");
  const [error, setError] = useState<string | null>(null);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = collectionSchema.safeParse({ name, description });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form.");
      return;
    }
    journal.renameCollection(c.id, parsed.data.name, parsed.data.description || undefined);
    setEditing(false);
    setError(null);
  };

  return (
    <section className="rounded-lg border border-border bg-card p-5" aria-label={c.name}>
      {editing ? (
        <form onSubmit={save} noValidate className="grid gap-3">
          <Label htmlFor={`name-${c.id}`}>Name</Label>
          <Input
            id={`name-${c.id}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(error)}
          />
          <Label htmlFor={`desc-${c.id}`}>Description</Label>
          <Textarea
            id={`desc-${c.id}`}
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <Button type="submit" size="sm">
              Save
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                setEditing(false);
                setName(c.name);
                setDescription(c.description ?? "");
                setError(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl">{c.name}</h3>
            {c.description && <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>}
            <p className="mt-1 text-xs text-muted-foreground">
              {c.items.length} {c.items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <div className="flex gap-1">
            <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
              <Pencil className="size-4" /> Rename
            </Button>
            <ConfirmDelete
              title={`Delete "${c.name}"?`}
              text="The collection is removed. The places in it stay in the guide and in your other lists."
              onConfirm={() => {
                journal.deleteCollection(c.id);
                toast(`Deleted "${c.name}"`);
              }}
            />
          </div>
        </div>
      )}
      {c.items.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Empty for now. Open a place and use <strong>Collections</strong> to add it.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {c.items.map((ref) => {
            const item = resolveRef(ref);
            return (
              <li key={ref}>
                {item ? (
                  <ItemRow
                    item={item}
                    action={
                      <RemoveButton
                        label={`Remove ${item.title} from ${c.name}`}
                        onClick={() => journal.toggleInCollection(c.id, ref)}
                      />
                    }
                  />
                ) : (
                  <MissingRow onRemove={() => journal.toggleInCollection(c.id, ref)} />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function ConfirmDelete({
  title,
  text,
  onConfirm,
  trigger,
}: {
  title: string;
  text: string;
  onConfirm: () => void;
  trigger?: ReactNode;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {trigger ?? (
          <Button size="sm" variant="ghost">
            <Trash2 className="size-4" /> Delete
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{text}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ---------- Notes ---------- */

const noteSchema = z.object({
  title: z.string().trim().min(1, "Add a title.").max(80, "Keep the title under 80 characters."),
  body: z
    .string()
    .trim()
    .min(1, "Write something in the note.")
    .max(4000, "Keep the note under 4,000 characters."),
  place: z.string().trim().max(80, "Keep the place under 80 characters."),
  date: z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, "Use a valid date."),
});

type NoteDraft = z.input<typeof noteSchema> & { id?: string };
const blankNote: NoteDraft = { title: "", body: "", place: "", date: "" };

function Notes({ items }: { items: JournalNote[] }) {
  const [draft, setDraft] = useState<NoteDraft>(blankNote);
  const [errors, setErrors] = useState<Partial<Record<keyof NoteDraft, string>>>({});
  const titleRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = noteSchema.safeParse(draft);
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof NoteDraft;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    const { title, body, place, date } = parsed.data;
    journal.saveNote({
      ...(draft.id ? { id: draft.id } : {}),
      title,
      body,
      ...(place ? { place } : {}),
      ...(date ? { date } : {}),
    });
    toast(draft.id ? "Note updated" : "Note saved");
    setDraft(blankNote);
    setErrors({});
  };

  const field = (key: keyof NoteDraft) => ({
    value: draft[key] ?? "",
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `note-${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDraft((d) => ({ ...d, [key]: e.target.value })),
  });
  const fieldError = (key: keyof NoteDraft) =>
    errors[key] ? (
      <p id={`note-${key}-error`} className="text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  const sorted = useMemo(
    () => [...items].sort((a, b) => (b.date || b.createdAt).localeCompare(a.date || a.createdAt)),
    [items],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[24rem_1fr]">
      <form
        onSubmit={submit}
        noValidate
        className="h-fit rounded-lg border border-border bg-card p-5"
        aria-labelledby="note-form-title"
      >
        <h2 id="note-form-title" className="font-display text-xl">
          {draft.id ? "Edit note" : "New note"}
        </h2>
        <div className="mt-4 grid gap-2">
          <Label htmlFor="note-title">Title</Label>
          <Input id="note-title" ref={titleRef} {...field("title")} />
          {fieldError("title")}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label htmlFor="note-place">Place (optional)</Label>
            <Input id="note-place" {...field("place")} />
            {fieldError("place")}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="note-date">Date (optional)</Label>
            <Input id="note-date" type="date" {...field("date")} />
            {fieldError("date")}
          </div>
        </div>
        <div className="mt-3 grid gap-2">
          <Label htmlFor="note-body">Note</Label>
          <Textarea id="note-body" rows={6} {...field("body")} />
          {fieldError("body")}
        </div>
        <div className="mt-4 flex gap-2">
          <Button type="submit">{draft.id ? "Save changes" : "Save note"}</Button>
          {draft.id && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setDraft(blankNote);
                setErrors({});
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      {sorted.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No notes yet"
          text="Jot down tips, memories, a recipe from a homestay or a list of things to pack."
        />
      ) : (
        <ul className="grid gap-4">
          {sorted.map((n) => (
            <li key={n.id} className="rounded-lg border border-border bg-paper p-5 text-ink">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl">{n.title}</h3>
                  <p className="text-xs text-ink/60">
                    {[
                      n.place,
                      n.date
                        ? new Date(n.date + "T00:00:00").toLocaleDateString("en-IN", {
                            dateStyle: "medium",
                          })
                        : null,
                    ]
                      .filter(Boolean)
                      .join(" · ") ||
                      `Written ${new Date(n.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}`}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-ink hover:bg-ink/10 hover:text-ink"
                    onClick={() => {
                      setDraft({
                        id: n.id,
                        title: n.title,
                        body: n.body,
                        place: n.place ?? "",
                        date: n.date ?? "",
                      });
                      setErrors({});
                      titleRef.current?.focus();
                    }}
                  >
                    <Pencil className="size-4" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-ink hover:bg-ink/10 hover:text-ink"
                    onClick={() => {
                      journal.deleteNote(n.id);
                      toast(`Deleted "${n.title}"`, {
                        action: {
                          label: "Undo",
                          onClick: () =>
                            journal.saveNote({
                              title: n.title,
                              body: n.body,
                              ...(n.place ? { place: n.place } : {}),
                              ...(n.date ? { date: n.date } : {}),
                            }),
                        },
                      });
                    }}
                  >
                    <Trash2 className="size-4" /> Delete
                  </Button>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-ink/85">
                {n.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Photos ---------- */

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function Photos({ items }: { items: PhotoMeta[] }) {
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [place, setPlace] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const signedIn = Boolean(useCurrentProfile());

  const pick = (f: File | undefined) => {
    setError(null);
    if (!f) return setFile(null);
    if (!ACCEPTED.includes(f.type)) {
      setFile(null);
      setError("Choose a JPEG, PNG, WebP or GIF image.");
      return;
    }
    if (f.size > MAX_PHOTO_BYTES) {
      setFile(null);
      setError(
        `That photo is ${(f.size / 1024 / 1024).toFixed(1)} MB. The limit is ${MAX_PHOTO_BYTES / 1024 / 1024} MB.`,
      );
      return;
    }
    setFile(f);
    if (!caption)
      setCaption(
        f.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]+/g, " ")
          .slice(0, 80),
      );
  };

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Choose a photo first.");
      return;
    }
    if (caption.trim().length > 120) {
      setError("Keep the caption under 120 characters.");
      return;
    }
    setBusy(true);
    try {
      const id = uid();
      await journalPhotos.save(id, await shrink(file));
      journal.addPhotoMeta({
        id,
        caption: caption.trim() || "Untitled photo",
        ...(place.trim() ? { place: place.trim() } : {}),
        createdAt: new Date().toISOString(),
      });
      toast("Photo added to your journal");
      setFile(null);
      setCaption("");
      setPlace("");
      if (input.current) input.current.value = "";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "The photo couldn't be saved. Your browser storage may be full.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
      <form
        onSubmit={upload}
        noValidate
        className="h-fit rounded-lg border border-border bg-card p-5"
        aria-labelledby="photo-form-title"
      >
        <h2 id="photo-form-title" className="font-display text-xl">
          Add a photo
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {signedIn
            ? "Photos are uploaded privately to your account, so only you can see them. Large photos are resized first."
            : "As a guest, photos stay in this browser and aren't uploaded. Large photos are resized to save space."}
        </p>
        <div className="mt-4 grid gap-2">
          <Label htmlFor="photo-file">Photo</Label>
          <Input
            id="photo-file"
            ref={input}
            type="file"
            accept={ACCEPTED.join(",")}
            onChange={(e) => pick(e.target.files?.[0])}
            aria-invalid={Boolean(error)}
            aria-describedby="photo-help"
          />
          <p id="photo-help" className="text-xs text-muted-foreground">
            JPEG, PNG, WebP or GIF, up to {MAX_PHOTO_BYTES / 1024 / 1024} MB.
          </p>
        </div>
        <div className="mt-3 grid gap-2">
          <Label htmlFor="photo-caption">Caption</Label>
          <Input
            id="photo-caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            maxLength={140}
          />
        </div>
        <div className="mt-3 grid gap-2">
          <Label htmlFor="photo-place">Place (optional)</Label>
          <Input
            id="photo-place"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            maxLength={80}
          />
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" className="mt-4 w-full" disabled={busy}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
          {busy ? "Saving…" : "Add photo"}
        </Button>
      </form>

      {items.length === 0 ? (
        <EmptyState
          icon={Camera}
          title="No photos yet"
          text="Add your own travel photos with a caption and place."
        />
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((p) => (
            <li key={p.id}>
              <PhotoTile meta={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PhotoTile({ meta }: { meta: PhotoMeta }) {
  const [url, setUrl] = useState<string | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState(meta.caption);
  const signedIn = Boolean(useCurrentProfile());

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    journalPhotos
      .load(meta.id)
      .then((blob) => {
        if (cancelled) return;
        if (!blob) return setState("missing");
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
        setState("ready");
      })
      .catch(() => !cancelled && setState("missing"));
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [meta.id]);

  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-square bg-muted">
        {state === "loading" && <Skeleton className="absolute inset-0 rounded-none" />}
        {state === "missing" && (
          <div className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-muted-foreground">
            <div>
              <ImageOff className="mx-auto mb-2 size-5" aria-hidden="true" />
              {signedIn
                ? "This photo couldn't be loaded."
                : "The image isn't stored in this browser."}
            </div>
          </div>
        )}
        {state === "ready" && url && (
          <img src={url} alt={meta.caption} className="absolute inset-0 size-full object-cover" />
        )}
      </div>
      <figcaption className="p-3">
        {editing ? (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const next = caption.trim();
              if (!next) return;
              journal.updatePhotoMeta(meta.id, { caption: next.slice(0, 120) });
              setEditing(false);
            }}
          >
            <Input
              aria-label="Caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="h-8"
              autoFocus
            />
            <Button type="submit" size="sm">
              Save
            </Button>
          </form>
        ) : (
          <>
            <p className="truncate text-sm font-medium">{meta.caption}</p>
            <p className="truncate text-xs text-muted-foreground">
              {meta.place ? `${meta.place} · ` : ""}
              {new Date(meta.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
            </p>
            <div className="mt-2 flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 px-2"
                onClick={() => setEditing(true)}
              >
                <Pencil className="size-3.5" /> Caption
              </Button>
              <ConfirmDelete
                title="Delete this photo?"
                text="It is deleted for good and can't be recovered."
                onConfirm={() => {
                  journal.removePhotoMeta(meta.id);
                  void journalPhotos.remove(meta.id);
                  toast("Photo deleted");
                }}
                trigger={
                  <Button size="sm" variant="ghost" className="h-8 px-2">
                    <Trash2 className="size-3.5" /> Delete
                  </Button>
                }
              />
            </div>
          </>
        )}
      </figcaption>
    </figure>
  );
}
