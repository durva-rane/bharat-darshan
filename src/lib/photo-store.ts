/**
 * Personal travel photos live in IndexedDB (localStorage is too small for images).
 * Each blob is keyed by its photo id (unique per upload); the caption and place live with the
 * rest of the profile's journal, so a guest's photos move with them when they create a profile.
 */

const DB_NAME = "bharat-darshan";
const STORE = "photos";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("This browser can't store photos (IndexedDB is unavailable)."));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Couldn't open photo storage."));
  });
}

async function tx<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await open();
  return new Promise<T>((resolve, reject) => {
    const req = run(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Photo storage failed."));
  });
}

export const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const MAX_EDGE = 1600;

/** Downscale large photos before storing, to keep the browser's quota healthy. */
export async function shrink(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1_500_000) return file;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? file), "image/jpeg", 0.85));
}

export const photoStore = {
  put: (id: string, blob: Blob) => tx("readwrite", (s) => s.put(blob, id)),
  get: (id: string) =>
    tx<Blob | undefined>("readonly", (s) => s.get(id) as IDBRequest<Blob | undefined>),
  remove: (id: string) => tx("readwrite", (s) => s.delete(id)),
};
