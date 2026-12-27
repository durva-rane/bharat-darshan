import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

/**
 * Browser-only Supabase client. It uses the project's publishable key, which is safe to ship:
 * row-level security in the database decides what each signed-in user can read or change.
 * Secret and service-role keys must never be used here.
 *
 * The library is large, so it is only downloaded when an account is involved (see journal.ts).
 */

const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

export const PHOTO_BUCKET = "journal-photos";

/** False when the site is built without the Supabase settings; accounts are then unavailable. */
export const backendConfigured = Boolean(url && key);

export type Db = SupabaseClient<Database>;

let client: Promise<Db> | null = null;

/** The shared client, or null on the server and when the backend isn't configured. */
export function getSupabase(): Promise<Db | null> {
  if (typeof window === "undefined" || !url || !key) return Promise.resolve(null);
  client ??= import("@supabase/supabase-js").then(
    ({ createClient }) =>
      createClient<Database>(url, key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      }),
    () => {
      client = null; // try again next time
      throw new Error("Network error: the account library couldn't be loaded.");
    },
  );
  return client;
}
