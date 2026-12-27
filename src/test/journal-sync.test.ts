/**
 * The journal store against a fake Supabase: guests stay local, signed-in changes are written
 * to the server in order, failed writes roll back to the server's copy, guest data moves into
 * the account on sign-in, and signing out leaves nothing behind.
 */
import { act } from "@testing-library/react";
import { vi } from "vitest";

type Call = { table: string; op: string; args: unknown[]; filters: [string, unknown][] };
type Row = Record<string, unknown>;

const server = {
  calls: [] as Call[],
  tables: {} as Record<string, Row[]>,
  failNext: null as string | null,
};
let authCallback: ((event: string, session: unknown) => void) | null = null;
let signal: (() => void) | null = null;
const channelTopics: string[] = [];

function builder(table: string) {
  const call: Call = { table, op: "select", args: [], filters: [] };
  const result = () => {
    if (call.op !== "select") server.calls.push(call);
    if (server.failNext && call.op === server.failNext) {
      server.failNext = null;
      return { data: null, error: { message: "boom" } };
    }
    return { data: call.op === "select" ? (server.tables[table] ?? []) : null, error: null };
  };
  const chain: Record<string, unknown> = {
    then: (resolve: (v: unknown) => void, reject: (e: unknown) => void) =>
      Promise.resolve(result()).then(resolve, reject),
  };
  for (const op of ["select", "insert", "upsert", "update", "delete"])
    chain[op] = (...args: unknown[]) => {
      if (op !== "select" || call.op === "select") call.op = op;
      call.args = args;
      return chain;
    };
  chain["eq"] = (col: string, value: unknown) => {
    call.filters.push([col, value]);
    return chain;
  };
  chain["order"] = () => chain;
  return chain;
}

const fakeClient = {
  from: builder,
  realtime: { setAuth: async () => {} },
  channel: (topic: string, options: unknown) => {
    channelTopics.push(`${topic} ${JSON.stringify(options)}`);
    const ch = {
      on: (_type: string, _filter: unknown, cb: () => void) => {
        signal = cb;
        return ch;
      },
      subscribe: () => ch,
    };
    return ch;
  },
  removeChannel: vi.fn(async () => "ok"),
  auth: {
    onAuthStateChange: (cb: (event: string, session: unknown) => void) => {
      authCallback = cb;
      return { data: { subscription: { unsubscribe() {} } } };
    },
    signOut: vi.fn(async () => ({ error: null })),
    signInWithPassword: vi.fn(async () => ({ data: {}, error: null })),
  },
  storage: {
    from: () => ({
      upload: async () => ({ error: null }),
      download: async () => ({ data: null, error: { message: "missing" } }),
      remove: async () => ({ error: null }),
    }),
  },
};

const getSupabase = vi.fn(async (): Promise<unknown> => fakeClient);
vi.mock("@/lib/supabase", () => ({
  backendConfigured: true,
  PHOTO_BUCKET: "journal-photos",
  getSupabase: () => getSupabase(),
}));

const toastError = vi.fn();
vi.mock("sonner", () => ({ toast: Object.assign(vi.fn(), { error: toastError }) }));

const user = {
  id: "user-1",
  email: "traveller@example.test",
  created_at: "2026-01-01T00:00:00Z",
  user_metadata: { name: "Asha" },
};

const settle = async () => {
  for (let i = 0; i < 10; i++) await new Promise((r) => setTimeout(r, 0));
};

/** Opens the site: as a guest, or on a device that holds a signed-in session. */
async function loadStore({ guest = false } = {}) {
  vi.resetModules();
  if (!guest) localStorage.setItem("sb-test-auth-token", "{}");
  const mod = await import("@/lib/journal");
  void mod.journal; // the module is ready; reading state starts auth
  return mod;
}

/** Reads the store the way a component would. */
async function snapshot(mod: Awaited<ReturnType<typeof loadStore>>) {
  const { renderHook } = await import("@testing-library/react");
  return renderHook(() => mod.useJournalState()).result;
}

beforeEach(() => {
  localStorage.clear();
  server.calls = [];
  server.tables = {};
  server.failNext = null;
  authCallback = null;
  signal = null;
  channelTopics.length = 0;
  toastError.mockReset();
  getSupabase.mockReset();
  getSupabase.mockImplementation(async () => fakeClient);
});

describe("journal sync", () => {
  it("keeps a guest's journal in the browser only", async () => {
    const mod = await loadStore({ guest: true });
    const state = await snapshot(mod);
    await act(settle);
    expect(state.current.authReady).toBe(true);

    let added = false;
    act(() => {
      added = mod.journal.toggle("favourites", "dest:hampi");
    });
    expect(added).toBe(true);
    expect(state.current.data.favourites).toEqual(["dest:hampi"]);
    expect(JSON.parse(localStorage.getItem("bd:journal:guest")!).favourites).toEqual([
      "dest:hampi",
    ]);
    expect(server.calls).toHaveLength(0);
    // Guests never download the account library.
    expect(getSupabase).not.toHaveBeenCalled();
  });

  it("connects when a guest signs in, and moves their journal", async () => {
    const mod = await loadStore({ guest: true });
    const state = await snapshot(mod);
    await act(settle);
    act(() => {
      mod.journal.toggle("favourites", "dest:hampi");
    });
    expect(authCallback).toBeNull();

    const result = await mod.auth.signIn(user.email, "test-password");
    expect(result).toEqual({ ok: true });
    authCallback?.("SIGNED_IN", { user });
    await act(settle);

    expect(state.current.account?.id).toBe("user-1");
    expect(server.calls.map((c) => `${c.op} ${c.table}`)).toEqual(["upsert saved_items"]);
    expect(localStorage.getItem("bd:journal:guest")).toBeNull();
  });

  it("connects when opened from a link in a confirmation or reset email", async () => {
    window.history.replaceState(null, "", "/reset-password#access_token=x&type=recovery");
    const mod = await loadStore({ guest: true });
    await snapshot(mod);
    await settle();
    window.history.replaceState(null, "", "/");
    expect(authCallback).not.toBeNull();
  });

  it("connects when someone signs in from another tab", async () => {
    const mod = await loadStore({ guest: true });
    await snapshot(mod);
    await settle();
    expect(authCallback).toBeNull();
    window.dispatchEvent(
      new StorageEvent("storage", { key: "sb-test-auth-token", newValue: "{}" }),
    );
    await settle();
    expect(authCallback).not.toBeNull();
  });

  it("shows the saved copy when the account library can't load, then recovers", async () => {
    localStorage.setItem("bd:account", JSON.stringify({ ...user, name: "Asha", createdAt: "x" }));
    localStorage.setItem(
      "bd:journal:user:user-1",
      JSON.stringify({ favourites: ["dest:goa"], notes: [] }),
    );
    getSupabase.mockRejectedValue(new Error("Network error"));
    const mod = await loadStore();
    const state = await snapshot(mod);
    await act(settle);
    expect(state.current).toMatchObject({ authReady: true, sync: "error" });
    expect(state.current.data.favourites).toEqual(["dest:goa"]);

    getSupabase.mockImplementation(async () => fakeClient);
    server.tables["saved_items"] = [{ list: "favourites", ref: "dest:goa" }];
    window.dispatchEvent(new Event("online"));
    await act(settle);
    authCallback?.("INITIAL_SESSION", { user });
    await act(settle);
    expect(state.current.sync).toBe("synced");
    expect(state.current.data.favourites).toEqual(["dest:goa"]);
  });

  it("loads the account's journal from the server when signed in", async () => {
    server.tables["saved_items"] = [{ list: "wishlist", ref: "dest:goa" }];
    server.tables["notes"] = [
      { id: "n1", title: "Hello", body: "World", place: null, date: null, created_at: "x" },
    ];
    const mod = await loadStore();
    const state = await snapshot(mod);
    await settle();
    authCallback?.("INITIAL_SESSION", { user });
    await settle();

    expect(state.current.account?.name).toBe("Asha");
    expect(state.current.sync).toBe("synced");
    expect(state.current.data.wishlist).toEqual(["dest:goa"]);
    expect(state.current.data.notes[0]).toMatchObject({ id: "n1", place: undefined });
  });

  it("writes each change to the server, in order", async () => {
    const mod = await loadStore();
    await snapshot(mod);
    await settle();
    authCallback?.("INITIAL_SESSION", { user });
    await settle();

    mod.journal.toggle("favourites", "dest:hampi");
    mod.journal.toggle("favourites", "dest:hampi");
    mod.journal.saveNote({ title: "Plan", body: "Go in winter" });
    await settle();

    const writes = server.calls.map((c) => `${c.op} ${c.table}`);
    expect(writes).toEqual(["upsert saved_items", "delete saved_items", "upsert notes"]);
    expect(server.calls[0]?.args[0]).toMatchObject({
      user_id: "user-1",
      list: "favourites",
      ref: "dest:hampi",
    });
    expect(server.calls[1]?.filters).toEqual([
      ["list", "favourites"],
      ["ref", "dest:hampi"],
    ]);
  });

  it("rolls back to the server's copy when a write fails", async () => {
    const mod = await loadStore();
    const state = await snapshot(mod);
    await settle();
    authCallback?.("INITIAL_SESSION", { user });
    await settle();

    server.failNext = "upsert";
    act(() => {
      mod.journal.toggle("visited", "dest:goa");
    });
    expect(state.current.data.visited).toEqual(["dest:goa"]); // shown at once
    await act(settle);

    expect(toastError).toHaveBeenCalledOnce();
    expect(state.current.data.visited).toEqual([]); // the server never saved it
  });

  it("moves a guest's journal into the account on sign-in", async () => {
    localStorage.setItem(
      "bd:journal:guest",
      JSON.stringify({ favourites: ["dest:hampi"], notes: [] }),
    );
    const mod = await loadStore();
    await snapshot(mod);
    await settle();
    authCallback?.("SIGNED_IN", { user });
    await settle();

    const imported = server.calls.find((c) => c.table === "saved_items" && c.op === "upsert");
    expect(imported?.args[0]).toEqual([
      { user_id: "user-1", list: "favourites", ref: "dest:hampi" },
    ]);
    expect(imported?.args[1]).toEqual({ ignoreDuplicates: true });
    expect(localStorage.getItem("bd:journal:guest")).toBeNull();
  });

  it("forgets the account's journal on this device after signing out", async () => {
    server.tables["saved_items"] = [{ list: "favourites", ref: "dest:goa" }];
    const mod = await loadStore();
    const state = await snapshot(mod);
    await settle();
    authCallback?.("INITIAL_SESSION", { user });
    await settle();
    expect(localStorage.getItem("bd:journal:user:user-1")).not.toBeNull();

    await mod.auth.signOut();
    await settle();

    expect(state.current.account).toBeNull();
    expect(state.current.data.favourites).toEqual([]);
    expect(localStorage.getItem("bd:journal:user:user-1")).toBeNull();
    expect(localStorage.getItem("bd:account")).toBeNull();
  });

  it("reloads when another device signals a change, on the user's private topic only", async () => {
    const mod = await loadStore();
    const state = await snapshot(mod);
    await settle();
    authCallback?.("INITIAL_SESSION", { user });
    await settle();
    expect(channelTopics).toEqual(['journal:user-1 {"config":{"private":true}}']);

    // Another device adds a note.
    server.tables["notes"] = [
      { id: "n9", title: "From phone", body: "Hi", place: null, date: null, created_at: "x" },
    ];
    vi.useFakeTimers();
    signal?.();
    signal?.();
    await vi.advanceTimersByTimeAsync(1000);
    vi.useRealTimers();
    await act(settle);

    expect(state.current.data.notes.map((n) => n.id)).toEqual(["n9"]);
  });
});
