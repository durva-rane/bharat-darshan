// Bharat Darshan service worker: keeps the journal (saved places and trips) usable offline.
//
// - The journal and planner pages (a saved trip opens in the planner) and every script and style
//   they need, following imports from file to file, are stored when the worker installs, and
//   again when either is opened online.
// - Other pages are fetched from the network first; a copy of each page visited is kept, so it
//   (including shared trips a friend sent) opens offline later.
// - Built files under /assets/ have content hashes in their names, so a stored copy is reused.
// - Only this site's own GET requests are handled. Account data (Supabase) and photos
//   (Wikimedia) always go to the network; the journal keeps its own copy in localStorage.
//
// Change VERSION to drop everything stored by earlier versions.
const VERSION = "v1";
const SHELL = `bd-shell-${VERSION}`; // offline pages and their files; replaced whole, never trimmed
const PAGES = `bd-pages-${VERSION}`;
const ASSETS = `bd-assets-${VERSION}`;
const SHELL_PAGES = ["/journal", "/plan"];
const SHELL_REFRESH_MS = 10 * 60 * 1000;
let shellStoredAt = 0;
const MAX_PAGES = 40;
const MAX_ASSETS = 300;
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await storeShell(); // if offline now, it's stored the next time the journal is opened
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL, PAGES, ASSETS]);
      for (const key of await caches.keys()) {
        if (key.startsWith("bd-") && !keep.has(key)) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(page(event, request, url.pathname));
  } else if (url.pathname.startsWith("/assets/")) {
    event.respondWith(asset(request));
  }
});

async function page(event, request, path) {
  try {
    const res = await withTimeout(fetch(request), NETWORK_TIMEOUT_MS);
    const isHtml = (res.headers.get("content-type") || "").includes("text/html");
    if (res.ok && isHtml) {
      if (SHELL_PAGES.includes(path)) {
        if (Date.now() - shellStoredAt > SHELL_REFRESH_MS) event.waitUntil(storeShell());
      } else {
        const cache = await caches.open(PAGES);
        await cache.put(path, res.clone());
        event.waitUntil(trim(cache, MAX_PAGES));
      }
    }
    return res;
  } catch {
    return (await caches.match(path)) || offlinePage();
  }
}

async function asset(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) {
    const cache = await caches.open(ASSETS);
    await cache.put(request, res.clone());
    trim(cache, MAX_ASSETS);
  }
  return res;
}

/**
 * Store the offline pages and all files they need, following static imports between scripts.
 * The shell cache is rebuilt from scratch so files from older builds don't pile up; if anything
 * fails (for example the connection drops) the previous shell is kept.
 */
async function storeShell() {
  shellStoredAt = Date.now();
  const pages = new Map(); // path -> Response
  const queue = [];
  for (const path of SHELL_PAGES) {
    let res;
    try {
      res = await fetch(path, { credentials: "same-origin" });
    } catch {
      return;
    }
    if (!res.ok) return;
    pages.set(path, res.clone());
    const html = await res.text();
    for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) queue.push(m[1]);
  }
  const files = new Map(); // path -> Response
  while (queue.length) {
    const path = queue.pop();
    if (files.has(path)) continue;
    let file = await caches.match(path);
    if (!file) {
      try {
        file = await fetch(path);
      } catch {
        return; // went offline mid-way: keep the previous shell
      }
      if (!file.ok) return;
    }
    files.set(path, file.clone());
    if (path.endsWith(".js")) {
      const code = await file.text();
      // Static imports only (`from"./x.js"`, `import"./x.js"`); lazy `import("./x.js")` chunks
      // belong to other pages.
      for (const m of code.matchAll(/(?:from|import)\s*["'](\.{1,2}\/[^"']+\.js)["']/g)) {
        queue.push(new URL(m[1], self.location.origin + path).pathname);
      }
    }
  }
  await caches.delete(SHELL);
  const shell = await caches.open(SHELL);
  await Promise.all([...pages, ...files].map(([path, file]) => shell.put(path, file)));
}

/** Drop the oldest entries beyond the limit. */
async function trim(cache, max) {
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key);
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function offlinePage() {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>You're offline | Bharat Darshan</title>
    <style>
      body { font: 16px/1.6 system-ui, sans-serif; background: #f7f1e6; color: #2a1d12;
        display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      main { max-width: 26rem; text-align: center; }
      a { color: #b3471d; font-weight: 600; }
    </style>
  </head>
  <body>
    <main>
      <h1>You're offline</h1>
      <p>This page hasn't been saved on this device yet.</p>
      <p><a href="/journal">Open your journal</a> to see your saved places and trips.</p>
    </main>
  </body>
</html>`;
  return new Response(html, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
