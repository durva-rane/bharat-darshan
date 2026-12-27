import type { Json } from "./database.types";
import type { Collection, JournalData, JournalNote, ListName, PhotoMeta, Ref } from "./journal";
import type { Itinerary } from "./planner";
import { PHOTO_BUCKET, type Db } from "./supabase";

/**
 * Reads and writes a signed-in user's journal in Supabase. Every row carries the user's id;
 * row-level security rejects anything that isn't theirs.
 */

const LISTS: ListName[] = ["favourites", "wishlist", "visited"];

/** Throws the Supabase error so callers can roll back and tell the user. */
function check<T extends { error: { message: string } | null }>(result: T): T {
  if (result.error) throw new Error(result.error.message);
  return result;
}

export const photoPath = (userId: string, photoId: string) => `${userId}/${photoId}`;

export async function fetchJournal(db: Db): Promise<JournalData> {
  const [saved, itineraries, collections, items, notes, photos] = await Promise.all([
    db.from("saved_items").select("list, ref").order("created_at", { ascending: false }),
    db.from("itineraries").select("data, share_id").order("updated_at", { ascending: false }),
    db
      .from("collections")
      .select("id, name, description, created_at")
      .order("created_at", { ascending: false }),
    db.from("collection_items").select("collection_id, ref").order("position").order("created_at"),
    db
      .from("notes")
      .select("id, title, body, place, date, created_at")
      .order("created_at", { ascending: false }),
    db
      .from("photos")
      .select("id, caption, place, created_at")
      .order("created_at", { ascending: false }),
  ]);
  for (const result of [saved, itineraries, collections, items, notes, photos]) check(result);

  const list = (name: ListName) =>
    (saved.data ?? []).filter((row) => row.list === name).map((row) => row.ref);

  return {
    favourites: list("favourites"),
    wishlist: list("wishlist"),
    visited: list("visited"),
    itineraries: (itineraries.data ?? []).map((row): Itinerary => ({
      ...(row.data as unknown as Itinerary),
      shareId: row.share_id ?? undefined,
    })),
    collections: (collections.data ?? []).map((row): Collection => ({
      id: row.id,
      name: row.name,
      description: row.description ?? undefined,
      createdAt: row.created_at,
      items: (items.data ?? [])
        .filter((item) => item.collection_id === row.id)
        .map((item) => item.ref),
    })),
    notes: (notes.data ?? []).map((row): JournalNote => ({
      id: row.id,
      title: row.title,
      body: row.body,
      place: row.place ?? undefined,
      date: row.date ?? undefined,
      createdAt: row.created_at,
    })),
    photos: (photos.data ?? []).map((row): PhotoMeta => ({
      id: row.id,
      caption: row.caption,
      place: row.place ?? undefined,
      createdAt: row.created_at,
    })),
  };
}

const noteRow = (userId: string, note: JournalNote) => ({
  user_id: userId,
  id: note.id,
  title: note.title,
  body: note.body,
  place: note.place || null,
  date: note.date || null,
  created_at: note.createdAt,
});

const itineraryRow = (userId: string, { shareId: _shareId, ...itinerary }: Itinerary) => ({
  user_id: userId,
  id: itinerary.id,
  // The link lives in its own column, set only by share_itinerary.
  data: itinerary as unknown as Json,
  created_at: itinerary.createdAt,
  updated_at: itinerary.updatedAt ?? itinerary.createdAt,
});

/**
 * Copies a guest journal into the account. Existing rows win, so importing twice (or from two
 * devices) never duplicates or overwrites anything.
 */
export async function importJournal(db: Db, userId: string, data: JournalData) {
  const ignore = { ignoreDuplicates: true } as const;
  const saved = LISTS.flatMap((list) => data[list].map((ref) => ({ user_id: userId, list, ref })));
  if (saved.length) check(await db.from("saved_items").upsert(saved, ignore));
  if (data.itineraries.length)
    check(
      await db.from("itineraries").upsert(
        data.itineraries.map((it) => itineraryRow(userId, it)),
        ignore,
      ),
    );
  if (data.collections.length) {
    check(
      await db.from("collections").upsert(
        data.collections.map((c) => ({
          user_id: userId,
          id: c.id,
          name: c.name,
          description: c.description || null,
          created_at: c.createdAt,
        })),
        ignore,
      ),
    );
    const items = data.collections.flatMap((c) =>
      c.items.map((ref, position) => ({ user_id: userId, collection_id: c.id, ref, position })),
    );
    if (items.length) check(await db.from("collection_items").upsert(items, ignore));
  }
  if (data.notes.length)
    check(
      await db.from("notes").upsert(
        data.notes.map((n) => noteRow(userId, n)),
        ignore,
      ),
    );
}

/** One write per journal action; each mirrors the local change made in journal.ts. */
export const remote = {
  async setSaved(db: Db, userId: string, list: ListName, ref: Ref, saved: boolean) {
    if (saved)
      check(
        await db
          .from("saved_items")
          .upsert({ user_id: userId, list, ref }, { ignoreDuplicates: true }),
      );
    else check(await db.from("saved_items").delete().eq("list", list).eq("ref", ref));
  },

  async saveItinerary(db: Db, userId: string, itinerary: Itinerary) {
    check(await db.from("itineraries").upsert(itineraryRow(userId, itinerary)));
  },
  async deleteItinerary(db: Db, id: string) {
    check(await db.from("itineraries").delete().eq("id", id));
  },
  async shareItinerary(db: Db, id: string): Promise<string> {
    const { data, error } = await db.rpc("share_itinerary", { trip_id: id });
    if (error) throw new Error(error.message);
    if (!data) throw new Error("This trip isn't saved to your account yet.");
    return data;
  },
  async unshareItinerary(db: Db, id: string) {
    check(await db.rpc("unshare_itinerary", { trip_id: id }));
  },

  async addCollection(db: Db, userId: string, c: Collection) {
    check(
      await db.from("collections").insert({
        user_id: userId,
        id: c.id,
        name: c.name,
        description: c.description || null,
        created_at: c.createdAt,
      }),
    );
  },
  async renameCollection(db: Db, id: string, name: string, description: string | undefined) {
    check(
      await db
        .from("collections")
        .update({ name, description: description || null })
        .eq("id", id),
    );
  },
  async deleteCollection(db: Db, id: string) {
    check(await db.from("collections").delete().eq("id", id));
  },
  async setInCollection(
    db: Db,
    userId: string,
    id: string,
    ref: Ref,
    included: boolean,
    position: number,
  ) {
    if (included)
      check(
        await db
          .from("collection_items")
          .upsert(
            { user_id: userId, collection_id: id, ref, position },
            { ignoreDuplicates: true },
          ),
      );
    else check(await db.from("collection_items").delete().eq("collection_id", id).eq("ref", ref));
  },

  async saveNote(db: Db, userId: string, note: JournalNote) {
    check(await db.from("notes").upsert(noteRow(userId, note)));
  },
  async deleteNote(db: Db, id: string) {
    check(await db.from("notes").delete().eq("id", id));
  },

  async uploadPhoto(db: Db, userId: string, id: string, blob: Blob) {
    check(
      await db.storage.from(PHOTO_BUCKET).upload(photoPath(userId, id), blob, {
        contentType: blob.type || "image/jpeg",
        upsert: true,
      }),
    );
  },
  async downloadPhoto(db: Db, userId: string, id: string): Promise<Blob | undefined> {
    const { data, error } = await db.storage.from(PHOTO_BUCKET).download(photoPath(userId, id));
    if (error) return undefined;
    return data;
  },
  async addPhoto(db: Db, userId: string, meta: PhotoMeta) {
    check(
      await db.from("photos").upsert(
        {
          user_id: userId,
          id: meta.id,
          caption: meta.caption,
          place: meta.place || null,
          storage_path: photoPath(userId, meta.id),
          created_at: meta.createdAt,
        },
        { ignoreDuplicates: true },
      ),
    );
  },
  async updatePhoto(db: Db, id: string, patch: { caption?: string; place?: string | undefined }) {
    const row: { caption?: string; place?: string | null } = {};
    if (patch.caption !== undefined) row.caption = patch.caption;
    if ("place" in patch) row.place = patch.place || null;
    check(await db.from("photos").update(row).eq("id", id));
  },
  async deletePhoto(db: Db, userId: string, id: string) {
    check(await db.from("photos").delete().eq("id", id));
    // The row is what the journal shows; a leftover file is harmless, so this can't fail the action.
    await db.storage.from(PHOTO_BUCKET).remove([photoPath(userId, id)]);
  },
};

export const SHARE_ID = /^[0-9a-f]{32}$/;

/**
 * Reads a trip shared by link. Uses plain fetch with the publishable key so it also works while
 * the page is rendered on the server (for link previews). Null when the link isn't valid.
 */
export async function fetchSharedTrip(shareId: string): Promise<Itinerary | null> {
  const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
  const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;
  if (!url || !key || !SHARE_ID.test(shareId)) return null;
  const response = await fetch(`${url}/rest/v1/rpc/get_shared_trip`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ share: shareId }),
  });
  if (!response.ok) throw new Error(`Couldn't load the trip (${response.status}).`);
  const data = (await response.json()) as Itinerary | null;
  return data && Array.isArray(data.days) ? data : null;
}
