import type { AuthError, RealtimeChannel, Session, User } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { fetchJournal, importJournal, remote } from "./journal-remote";
import { photoStore } from "./photo-store";
import type { Itinerary } from "./planner";
import { backendConfigured, getSupabase, type Db } from "./supabase";

/**
 * The Travel Journal store.
 *
 * - Guests: everything is kept in this browser (localStorage, photos in IndexedDB).
 * - Signed-in users: the journal lives in their Supabase account and syncs between devices.
 *   Changes show at once, are written to the server in order, and if a write fails the journal
 *   reloads from the server so the screen never shows something that wasn't saved.
 *   A copy is cached in this browser so the journal opens instantly.
 * - Signing in moves anything saved as a guest into the account.
 */

export type Ref = string; // "<kind>:<id>", e.g. "dest:taj-mahal" — see catalog.ts

export type JournalNote = {
  id: string;
  title: string;
  body: string;
  place?: string | undefined;
  date?: string | undefined;
  createdAt: string;
};

export type Collection = {
  id: string;
  name: string;
  description?: string | undefined;
  items: Ref[];
  createdAt: string;
};

export type PhotoMeta = {
  id: string;
  caption: string;
  place?: string | undefined;
  createdAt: string;
};

export type JournalData = {
  favourites: Ref[];
  wishlist: Ref[];
  visited: Ref[];
  itineraries: Itinerary[];
  collections: Collection[];
  notes: JournalNote[];
  photos: PhotoMeta[];
};

export type Profile = { id: string; name: string; email: string; createdAt: string };

/** guest: browser only · loading: fetching the account · synced · error: last sync failed */
export type SyncStatus = "guest" | "loading" | "synced" | "error";

type State = {
  account: Profile | null;
  /** True once Supabase has said whether someone is signed in. */
  authReady: boolean;
  /** True after arriving from a password-reset email link. */
  recovering: boolean;
  sync: SyncStatus;
  data: JournalData;
};

const GUEST_KEY = "bd:journal:guest";
const ACCOUNT_KEY = "bd:account";
const accountDataKey = (userId: string) => `bd:journal:user:${userId}`;
/** How long the tab may be away before returning to it fetches changes made on other devices. */
const REFRESH_AFTER_MS = 30_000;
/** Changes from another device arrive as a burst of signals; reload once they settle. */
const SIGNAL_SETTLE_MS = 600;
/** Show the page anyway if Supabase hasn't answered by then (e.g. offline). */
const AUTH_TIMEOUT_MS = 5_000;

export const emptyJournal = (): JournalData => ({
  favourites: [],
  wishlist: [],
  visited: [],
  itineraries: [],
  collections: [],
  notes: [],
  photos: [],
});

export const journalSize = (d: JournalData) =>
  d.favourites.length +
  d.wishlist.length +
  d.visited.length +
  d.itineraries.length +
  d.collections.length +
  d.notes.length +
  d.photos.length;

const SERVER_STATE: State = {
  account: null,
  authReady: false,
  recovering: false,
  sync: "guest",
  data: emptyJournal(),
};

let state: State | null = null;
const listeners = new Set<() => void>();

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const readData = (key: string): JournalData => ({ ...emptyJournal(), ...read(key, {}) });
const dataKeyFor = (account: Profile | null) => (account ? accountDataKey(account.id) : GUEST_KEY);

function initialState(): State {
  // A remembered account opens straight from the local cache; Supabase confirms it shortly after.
  const account = backendConfigured ? read<Profile | null>(ACCOUNT_KEY, null) : null;
  return {
    account,
    authReady: !backendConfigured,
    recovering: false,
    sync: account ? "loading" : "guest",
    data: readData(dataKeyFor(account)),
  };
}

function getState(): State {
  if (typeof window === "undefined") return SERVER_STATE;
  if (!state) {
    state = initialState();
    queueMicrotask(startAuth);
  }
  return state;
}

let storageError: string | null = null;

function setState(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

function persist(next: State) {
  try {
    window.localStorage.setItem(dataKeyFor(next.account), JSON.stringify(next.data));
    if (next.account) window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(next.account));
    else window.localStorage.removeItem(ACCOUNT_KEY);
    storageError = null;
  } catch {
    storageError = "Your browser refused to save. Storage may be full or disabled.";
  }
  setState(next);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    // Another tab changed this journal's cache.
    if (state && event.key === dataKeyFor(state.account)) {
      state = { ...state, data: readData(event.key) };
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useJournalState() {
  return useSyncExternalStore(subscribe, getState, () => SERVER_STATE);
}

/** True once the browser store has been read, so pages can avoid flashing empty states. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}
const subscribeNoop = () => () => {};

export function lastStorageError() {
  return storageError;
}

/* ---------- Server sync ---------- */

// Writes and fetches run one at a time, in order, so a fetch never overtakes a pending write.
let queue: Promise<void> = Promise.resolve();
let pending = 0;
let refreshQueued = false;
let lastFetch = 0;

function enqueue(task: () => Promise<void>) {
  pending++;
  queue = queue
    .then(task)
    .catch(() => undefined)
    .finally(() => {
      pending--;
      if (pending === 0 && refreshQueued) {
        refreshQueued = false;
        refresh();
      }
    });
}

/** Runs a server call after the writes already queued, and hands back its result. */
function runQueued<T>(task: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => enqueue(() => task().then(resolve, reject)));
}

/** Replace the local copy with what the server has, once queued writes have finished. */
function refresh() {
  const account = getState().account;
  if (!backendConfigured || !account) return;
  enqueue(async () => {
    try {
      const data = await fetchJournal(await requireDb());
      lastFetch = Date.now();
      const current = getState();
      if (current.account?.id !== account.id) return; // signed out or switched meanwhile
      if (pending > 1) {
        // The user changed something while we were fetching; fetch again after that's saved.
        refreshQueued = true;
        return;
      }
      persist({ ...current, data, sync: "synced" });
    } catch {
      const current = getState();
      if (current.account?.id === account.id) setState({ ...current, sync: "error" });
    }
  });
}

function update(
  mutator: (data: JournalData) => JournalData,
  sync?: (db: Db, userId: string) => Promise<unknown>,
) {
  const current = getState();
  persist({ ...current, data: mutator(current.data) });
  const account = current.account;
  if (!account || !backendConfigured || !sync) return;
  enqueue(async () => {
    try {
      await sync(await requireDb(), account.id);
    } catch (error) {
      toast.error("That change couldn't be saved to your account", {
        description: isOffline(error)
          ? "You seem to be offline. Your journal has been reloaded."
          : "Your journal has been reloaded from your account. Please try again.",
      });
      refreshQueued = true;
    }
  });
}

const isOffline = (error: unknown) =>
  (typeof navigator !== "undefined" && !navigator.onLine) ||
  (error instanceof Error && /fetch|network/i.test(error.message));

/* ---------- Live updates from the user's other devices ---------- */

// The database sends a contentless "changed" signal on the private topic journal:<user id>
// (only that user may listen); this device then reloads the journal from the server.
let channel: RealtimeChannel | null = null;
let channelDb: Db | null = null;
let channelUser: string | null = null;
let signalTimer: ReturnType<typeof setTimeout> | undefined;

async function listenForChanges(db: Db, userId: string) {
  if (channelUser === userId) return;
  stopListening();
  channelUser = userId;
  try {
    await db.realtime.setAuth();
  } catch {
    // Without live updates the journal still refreshes when the tab regains focus.
  }
  if (channelUser !== userId) return; // signed out meanwhile
  channelDb = db;
  channel = db
    .channel(`journal:${userId}`, { config: { private: true } })
    .on("broadcast", { event: "changed" }, () => {
      clearTimeout(signalTimer);
      signalTimer = setTimeout(refresh, SIGNAL_SETTLE_MS);
    })
    .subscribe();
}

function stopListening() {
  clearTimeout(signalTimer);
  if (channel && channelDb) void channelDb.removeChannel(channel);
  channel = null;
  channelUser = null;
}

/* ---------- Auth ---------- */

let authStarted = false;

function toProfile(user: User): Profile {
  const meta = user.user_metadata as { name?: unknown };
  const email = user.email ?? "";
  return {
    id: user.id,
    name:
      typeof meta.name === "string" && meta.name ? meta.name : email.split("@")[0] || "Traveller",
    email,
    createdAt: user.created_at,
  };
}

/** Where Supabase keeps a signed-in session: sb-<project>-auth-token. */
const SESSION_KEY = /^sb-.+-auth-token/;

/**
 * Whether an account may be involved: someone is remembered here, or the page was opened from a
 * sign-in, confirmation or password-reset link. Otherwise the visitor is a guest, and the
 * account library isn't downloaded until they go to sign in.
 */
function mayBeSignedIn(): boolean {
  if (getState().account) return true;
  if (/[#&]access_token=/.test(window.location.hash)) return true;
  if (new URLSearchParams(window.location.search).has("code")) return true;
  try {
    return Object.keys(window.localStorage).some((key) => SESSION_KEY.test(key));
  } catch {
    return false; // storage unavailable, so no session could have been kept
  }
}

let connection: Promise<Db | null> | null = null;

/** Loads the account library and starts following sign-ins and sign-outs, once. */
function connect(): Promise<Db | null> {
  connection ??= getSupabase().then(
    (db) => {
      db?.auth.onAuthStateChange((event, session) => {
        // Supabase asks that no other Supabase call runs inside this callback.
        setTimeout(() => onAuthChange(db, event, session), 0);
      });
      return db;
    },
    (error: unknown) => {
      connection = null; // try again next time
      throw error;
    },
  );
  return connection;
}

/** Connect for someone who may be signed in; if that fails, show the copy saved here. */
function connectAccount() {
  connect().catch(() => {
    const current = getState();
    setState({ ...current, authReady: true, sync: current.account ? "error" : "guest" });
  });
}

function startAuth() {
  if (authStarted || !backendConfigured) return;
  authStarted = true;
  reportReturnedAuthError();
  if (mayBeSignedIn()) {
    connectAccount();
    window.setTimeout(() => {
      if (!getState().authReady) setState({ ...getState(), authReady: true });
    }, AUTH_TIMEOUT_MS);
  } else {
    setState({ ...getState(), authReady: true });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - lastFetch > REFRESH_AFTER_MS)
      refresh();
  });
  window.addEventListener("online", () => {
    if (mayBeSignedIn()) connectAccount();
    refresh();
  });
  // Someone signed in from another tab.
  window.addEventListener("storage", (event) => {
    if (event.newValue && event.key && SESSION_KEY.test(event.key)) connectAccount();
  });
}

function onAuthChange(db: Db, event: string, session: Session | null) {
  const current = getState();
  const recovering = current.recovering || event === "PASSWORD_RECOVERY";
  const user = session?.user ?? null;

  if (!user) {
    if (current.account) leaveAccount(current.account);
    else setState({ ...current, authReady: true, recovering: false });
    return;
  }

  const profile = toProfile(user);
  const sameAccount = current.account?.id === profile.id;
  if (!sameAccount) {
    // Signed in as someone new (or switched): show their cached journal while it loads.
    persist({
      account: profile,
      authReady: true,
      recovering,
      sync: "loading",
      data: readData(accountDataKey(profile.id)),
    });
  } else {
    persist({ ...current, account: profile, authReady: true, recovering });
  }

  void listenForChanges(db, profile.id);
  if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || !sameAccount) {
    void moveGuestJournal(db, profile).then(refresh);
  }
}

let moving: Promise<void> | null = null;

/** Copy anything saved as a guest into the account, then clear the guest copy. */
function moveGuestJournal(db: Db, account: Profile) {
  moving ??= moveGuestJournalOnce(db, account).finally(() => (moving = null));
  return moving;
}

async function moveGuestJournalOnce(db: Db, account: Profile) {
  const guest = readData(GUEST_KEY);
  const count = journalSize(guest);
  if (count === 0) return;
  try {
    await importJournal(db, account.id, guest);
    for (const meta of guest.photos) {
      const blob = await photoStore.get(meta.id).catch(() => undefined);
      if (!blob) continue;
      await remote.uploadPhoto(db, account.id, meta.id, blob);
      await remote.addPhoto(db, account.id, meta);
    }
    window.localStorage.removeItem(GUEST_KEY);
    toast(
      `Moved ${count} ${count === 1 ? "item" : "items"} you saved as a guest into your account`,
    );
  } catch {
    toast.error("Some things you saved as a guest couldn't be moved yet", {
      description: "They're still in this browser and will be moved next time you sign in.",
    });
  }
}

function leaveAccount(account: Profile) {
  stopListening();
  // Don't leave someone's journal behind on a shared device.
  const cached = readData(accountDataKey(account.id));
  for (const photo of cached.photos) void photoStore.remove(photo.id).catch(() => undefined);
  try {
    window.localStorage.removeItem(accountDataKey(account.id));
  } catch {
    // Storage unavailable; nothing to clean up.
  }
  persist({
    account: null,
    authReady: true,
    recovering: false,
    sync: "guest",
    data: readData(GUEST_KEY),
  });
}

type AuthFailure = { ok: false; error: string };
export type AuthResult = { ok: true } | AuthFailure;

function friendly(error: AuthError | Error): string {
  const message = error.message;
  const status = "status" in error ? error.status : undefined;
  if (/invalid login credentials/i.test(message)) return "That email and password don't match.";
  if (/email not confirmed/i.test(message))
    return "Confirm your email first. Check your inbox for the link we sent.";
  if (/already registered|already exists/i.test(message))
    return "An account with this email already exists. Sign in instead.";
  if (status === 429 || /rate limit|too many/i.test(message))
    return "Too many attempts. Please wait a minute and try again.";
  if (/fetch|network/i.test(message))
    return "Couldn't reach the server. Check your connection and try again.";
  return message;
}

const site = () => window.location.origin;

let providersRequest: Promise<{ google: boolean }> | null = null;

async function fetchProviders(): Promise<{ google: boolean }> {
  const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
  const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;
  if (!url || !key) return { google: false };
  try {
    const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    const settings = (await response.json()) as { external?: { google?: boolean } };
    return { google: Boolean(settings.external?.google) };
  } catch {
    providersRequest = null; // try again next time
    return { google: false };
  }
}

/** Sign-in providers report failures back in the address; show them and tidy the URL. */
function reportReturnedAuthError() {
  const params = new URLSearchParams(
    window.location.hash.slice(1) || window.location.search.slice(1),
  );
  const description = params.get("error_description");
  if (!description) return;
  toast.error("Sign-in didn't complete", { description: description.replace(/\+/g, " ") });
  window.history.replaceState(null, "", window.location.pathname);
}

async function requireDb(): Promise<Db> {
  const db = await connect();
  if (!db) throw new Error("Accounts aren't available on this copy of the site.");
  return db;
}

async function attempt(run: () => Promise<{ error: AuthError | null }>): Promise<AuthResult> {
  try {
    const { error } = await run();
    return error ? { ok: false, error: friendly(error) } : { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: friendly(error instanceof Error ? error : new Error("Something went wrong.")),
    };
  }
}

export const auth = {
  configured: backendConfigured,

  /** Starts loading the account library, so the sign-in form doesn't wait for it on submit. */
  prepare() {
    if (backendConfigured) void connect().catch(() => undefined);
  },

  /** Creates an account. Usually a confirmation email must be opened before signing in. */
  async signUp(
    name: string,
    email: string,
    password: string,
  ): Promise<{ ok: true; needsConfirmation: boolean } | { ok: false; error: string }> {
    let needsConfirmation = false;
    const result = await attempt(async () => {
      const { data, error } = await (
        await requireDb()
      ).auth.signUp({
        email,
        password,
        options: { data: { name }, emailRedirectTo: `${site()}/journal` },
      });
      if (error) return { error };
      // With email confirmation on, an address that's already registered comes back with no
      // identities instead of an error (so accounts can't be discovered); say so plainly.
      if (data.user && data.user.identities?.length === 0)
        return { error: new Error("User already registered") as AuthError };
      needsConfirmation = !data.session;
      return { error: null };
    });
    return result.ok ? { ok: true, needsConfirmation } : result;
  },

  signIn: (email: string, password: string) =>
    attempt(async () => (await requireDb()).auth.signInWithPassword({ email, password })),

  /** Leaves the site for Google's sign-in page, then returns to the journal. */
  signInWithGoogle: () =>
    attempt(async () =>
      (await requireDb()).auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${site()}/journal` },
      }),
    ),

  /** Which sign-in methods are switched on in Supabase (public settings, cached). */
  providers(): Promise<{ google: boolean }> {
    providersRequest ??= fetchProviders();
    return providersRequest;
  },

  resendConfirmation: (email: string) =>
    attempt(async () =>
      (await requireDb()).auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: `${site()}/journal` },
      }),
    ),

  sendPasswordReset: (email: string) =>
    attempt(async () =>
      (await requireDb()).auth.resetPasswordForEmail(email, {
        redirectTo: `${site()}/reset-password`,
      }),
    ),

  async updatePassword(password: string): Promise<AuthResult> {
    const result = await attempt(async () => (await requireDb()).auth.updateUser({ password }));
    if (result.ok) setState({ ...getState(), recovering: false });
    return result;
  },

  async signOut(): Promise<AuthResult> {
    const account = getState().account;
    const result = await attempt(async () => (await requireDb()).auth.signOut({ scope: "local" }));
    // Even if the server can't be reached, forget the session on this device.
    if (account && getState().account) leaveAccount(account);
    return result.ok ? result : { ok: true };
  },
};

/* ---------- Journal actions ---------- */

export const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export type ListName = "favourites" | "wishlist" | "visited";

/** Local-only: the server already holds the link. */
function setShareId(id: string, shareId: string | undefined) {
  const current = getState();
  persist({
    ...current,
    data: {
      ...current.data,
      itineraries: current.data.itineraries.map((it) => (it.id === id ? { ...it, shareId } : it)),
    },
  });
}

export const journal = {
  toggle(list: ListName, ref: Ref): boolean {
    const added = !getState().data[list].includes(ref);
    update(
      (data) => ({
        ...data,
        [list]: added ? [ref, ...data[list]] : data[list].filter((r) => r !== ref),
      }),
      (db, userId) => remote.setSaved(db, userId, list, ref, added),
    );
    return added;
  },
  remove(list: ListName, ref: Ref) {
    update(
      (data) => ({ ...data, [list]: data[list].filter((r) => r !== ref) }),
      (db, userId) => remote.setSaved(db, userId, list, ref, false),
    );
  },

  saveItinerary(itinerary: Itinerary) {
    const stamped = { ...itinerary, updatedAt: new Date().toISOString() };
    update(
      (data) => {
        const exists = data.itineraries.some((it) => it.id === itinerary.id);
        return {
          ...data,
          itineraries: exists
            ? data.itineraries.map((it) => (it.id === itinerary.id ? stamped : it))
            : [stamped, ...data.itineraries],
        };
      },
      (db, userId) => remote.saveItinerary(db, userId, stamped),
    );
  },
  deleteItinerary(id: string) {
    update(
      (data) => ({ ...data, itineraries: data.itineraries.filter((it) => it.id !== id) }),
      (db) => remote.deleteItinerary(db, id),
    );
  },

  /** Creates (or returns) the trip's public read-only link. Accounts only. */
  async shareItinerary(id: string): Promise<{ ok: true; shareId: string } | AuthFailure> {
    if (!backendConfigured || !getState().account)
      return { ok: false, error: "Sign in to share your trips." };
    try {
      const shareId = await runQueued(async () => remote.shareItinerary(await requireDb(), id));
      setShareId(id, shareId);
      return { ok: true, shareId };
    } catch (error) {
      return {
        ok: false,
        error: isOffline(error)
          ? "You seem to be offline. Try again when you're connected."
          : "The link couldn't be created. Please try again.",
      };
    }
  },
  async stopSharing(id: string): Promise<AuthResult> {
    if (!backendConfigured || !getState().account)
      return { ok: false, error: "Sign in to manage sharing." };
    try {
      await runQueued(async () => remote.unshareItinerary(await requireDb(), id));
      setShareId(id, undefined);
      return { ok: true };
    } catch {
      return { ok: false, error: "Sharing couldn't be switched off. Please try again." };
    }
  },

  addCollection(name: string, description?: string): Collection {
    const collection: Collection = {
      id: uid(),
      name,
      description,
      items: [],
      createdAt: new Date().toISOString(),
    };
    update(
      (data) => ({ ...data, collections: [collection, ...data.collections] }),
      (db, userId) => remote.addCollection(db, userId, collection),
    );
    return collection;
  },
  renameCollection(id: string, name: string, description?: string) {
    update(
      (data) => ({
        ...data,
        collections: data.collections.map((c) => (c.id === id ? { ...c, name, description } : c)),
      }),
      (db) => remote.renameCollection(db, id, name, description),
    );
  },
  deleteCollection(id: string) {
    update(
      (data) => ({ ...data, collections: data.collections.filter((c) => c.id !== id) }),
      (db) => remote.deleteCollection(db, id),
    );
  },
  toggleInCollection(id: string, ref: Ref) {
    const items = getState().data.collections.find((c) => c.id === id)?.items ?? [];
    const included = !items.includes(ref);
    update(
      (data) => ({
        ...data,
        collections: data.collections.map((c) =>
          c.id !== id
            ? c
            : { ...c, items: included ? [...c.items, ref] : c.items.filter((r) => r !== ref) },
        ),
      }),
      (db, userId) => remote.setInCollection(db, userId, id, ref, included, items.length),
    );
  },

  saveNote(note: Omit<JournalNote, "id" | "createdAt"> & { id?: string }) {
    const existing = note.id ? getState().data.notes.find((n) => n.id === note.id) : undefined;
    const saved: JournalNote = existing
      ? ({ ...existing, ...note } as JournalNote)
      : { ...note, id: uid(), createdAt: new Date().toISOString() };
    update(
      (data) => ({
        ...data,
        notes: existing
          ? data.notes.map((n) => (n.id === saved.id ? saved : n))
          : [saved, ...data.notes],
      }),
      (db, userId) => remote.saveNote(db, userId, saved),
    );
  },
  deleteNote(id: string) {
    update(
      (data) => ({ ...data, notes: data.notes.filter((n) => n.id !== id) }),
      (db) => remote.deleteNote(db, id),
    );
  },

  addPhotoMeta(meta: PhotoMeta) {
    update(
      (data) => ({ ...data, photos: [meta, ...data.photos] }),
      (db, userId) => remote.addPhoto(db, userId, meta),
    );
  },
  updatePhotoMeta(id: string, patch: Partial<Omit<PhotoMeta, "id">>) {
    update(
      (data) => ({
        ...data,
        photos: data.photos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }),
      (db) => remote.updatePhoto(db, id, patch),
    );
  },
  removePhotoMeta(id: string) {
    update(
      (data) => ({ ...data, photos: data.photos.filter((p) => p.id !== id) }),
      (db, userId) => remote.deletePhoto(db, userId, id),
    );
  },
};

/**
 * Photo files. Guests keep them in this browser; for signed-in users they are uploaded to the
 * private "journal-photos" bucket and cached in this browser.
 */
export const journalPhotos = {
  async save(id: string, blob: Blob) {
    const account = getState().account;
    if (account && backendConfigured) {
      try {
        await remote.uploadPhoto(await requireDb(), account.id, id, blob);
      } catch (error) {
        throw new Error(
          isOffline(error)
            ? "You seem to be offline. The photo wasn't uploaded."
            : "The photo couldn't be uploaded to your account. Please try again.",
        );
      }
      await photoStore.put(id, blob).catch(() => undefined); // the cache is optional
      return;
    }
    await photoStore.put(id, blob);
  },
  async load(id: string): Promise<Blob | undefined> {
    const cached = await photoStore.get(id).catch(() => undefined);
    if (cached) return cached;
    const account = getState().account;
    if (!account || !backendConfigured) return undefined;
    const db = await requireDb().catch(() => null);
    if (!db) return undefined;
    const blob = await remote.downloadPhoto(db, account.id, id);
    if (blob) void photoStore.put(id, blob).catch(() => undefined);
    return blob;
  },
  remove(id: string) {
    return photoStore.remove(id).catch(() => undefined);
  },
};

export function useCurrentProfile() {
  return useJournalState().account;
}

export function useAccountStatus() {
  const s = useJournalState();
  return {
    configured: backendConfigured,
    authReady: s.authReady,
    recovering: s.recovering,
    sync: s.sync,
  };
}

export function useJournal() {
  return useJournalState().data;
}
