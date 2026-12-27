// Builds src/content/media.gen.ts and src/content/gallery.gen.ts from Wikipedia / Wikimedia Commons.
//
// Every `wiki: "Article title"` in src/content/*.ts gets the article's lead photo, coordinates and
// (for destinations) a small gallery, each with the photographer credit and licence from Commons.
// Run with: node scripts/fetch-media.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const contentDir = path.join(root, "src/content");
const UA = "BharatDarshanContentBuild/1.0 (static site build script)";
const STEPS = [250, 330, 500, 960, 1280];
const GALLERY_SIZE = 8;

const titles = new Set();
const galleryTitles = new Set();
const contentFiles = fs
  .readdirSync(contentDir, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".ts") && !file.endsWith(".gen.ts"));
for (const file of contentFiles) {
  const text = fs.readFileSync(path.join(contentDir, file), "utf8");
  // Places (destinations.ts and places/*) also get a gallery.
  const isPlace = file === "destinations.ts" || file.startsWith(`places${path.sep}`);
  for (const m of text.matchAll(/wiki: "([^"]+)"/g)) {
    titles.add(m[1]);
    if (isPlace) galleryTitles.add(m[1]);
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, attempt = 0) {
  let res;
  try {
    res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  } catch {
    res = null;
  }
  if ((!res || res.status === 429 || res.status >= 500) && attempt < 6) {
    await sleep(1500 * 2 ** attempt);
    return getJson(url, attempt + 1);
  }
  if (!res || !res.ok) return null;
  return res.json();
}

// Reuse what earlier runs fetched, so a rerun only asks for what is missing.
function readPrevious(file) {
  try {
    const text = fs.readFileSync(path.join(contentDir, file), "utf8");
    return JSON.parse(text.slice(text.indexOf("= ") + 2).replace(/;\s*$/, ""));
  } catch {
    return {};
  }
}
const previousMedia = readPrevious("media.gen.ts");
const previousGallery = readPrevious("gallery.gen.ts");

async function pool(items, size, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const item = items[i++];
        out.push(await fn(item));
        await sleep(60);
      }
    }),
  );
  return out;
}

/** "File:Foo bar.jpg" from any upload/thumb URL. */
function fileFromUrl(url) {
  const clean = url.split("?")[0];
  const m = clean.match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/);
  return m ? "File:" + decodeURIComponent(m[1]).replace(/_/g, " ") : null;
}

function hashPath(url) {
  const clean = url.split("?")[0].replace(/^\/\//, "https://");
  const m = clean.match(/\/commons\/(?:thumb\/)?([0-9a-f]\/[0-9a-f]{2}\/[^/]+)/);
  return m ? m[1] : null;
}

function sizedUrl(hp, width, originalWidth, isSvg) {
  const name = hp.split("/").pop();
  const step = [...STEPS].reverse().find((s) => s <= width && s < originalWidth);
  if (!step && !isSvg) return `https://upload.wikimedia.org/wikipedia/commons/${hp}`;
  const suffix = isSvg ? ".png" : "";
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hp}/${step ?? 500}px-${name}${suffix}`;
}

const stripHtml = (s) =>
  (s || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const summaries = new Map();
console.log(`Fetching ${needSummaryCount()} articles…`);
function needSummaryCount() {
  return [...titles].filter((t) => !previousMedia[t]?.src).length;
}
const needSummary = [...titles].filter((t) => !previousMedia[t]?.src);
await pool(needSummary, 2, async (title) => {
  const data = await getJson(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`,
  );
  if (!data || data.type === "not_found") {
    console.warn("  missing article:", title);
    return;
  }
  summaries.set(title, data);
});

const galleries = new Map();
const needGallery = [...galleryTitles].filter((t) => !previousGallery[t]?.length);
await pool(needGallery, 2, async (title) => {
  const data = await getJson(
    `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, "_"))}`,
  );
  if (!data) return;
  const items = data.items
    .filter((it) => it.type === "image" && it.showInGallery && /\.(jpe?g)$/i.test(it.title))
    .slice(0, GALLERY_SIZE + 1)
    .map((it) => ({
      file: it.title.replace(/_/g, " "),
      hp: hashPath(it.srcset?.[0]?.src ?? ""),
      caption: stripHtml(it.caption?.text ?? ""),
    }))
    .filter((it) => it.hp);
  galleries.set(title, items);
});

// Commons metadata (size, author, licence) for every file we will show.
const files = new Set();
for (const s of summaries.values()) {
  const f = s.originalimage?.source && fileFromUrl(s.originalimage.source);
  if (f) files.add(f);
}
for (const g of galleries.values()) for (const it of g) files.add(it.file);

const meta = new Map();
const fileList = [...files];
for (let i = 0; i < fileList.length; i += 40) {
  const batch = fileList.slice(i, i + 40);
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=size|extmetadata&iiextmetadatafilter=Artist|LicenseShortName&titles=" +
    encodeURIComponent(batch.join("|"));
  const data = await getJson(url);
  const norm = new Map((data?.query?.normalized ?? []).map((n) => [n.to, n.from]));
  for (const page of Object.values(data?.query?.pages ?? {})) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    const key = norm.get(page.title) ?? page.title;
    const value = {
      width: info.width,
      height: info.height,
      artist: stripHtml(info.extmetadata?.Artist?.value).slice(0, 80) || "Unknown",
      license: stripHtml(info.extmetadata?.LicenseShortName?.value) || "See source",
    };
    meta.set(key, value);
    meta.set(page.title, value);
  }
  await sleep(200);
}

const media = {};
for (const title of [...titles].sort()) {
  if (previousMedia[title]?.src) {
    media[title] = previousMedia[title];
    continue;
  }
  const s = summaries.get(title);
  if (!s) continue;
  const entry = {};
  if (s.coordinates) {
    entry.lat = +s.coordinates.lat.toFixed(4);
    entry.lng = +s.coordinates.lon.toFixed(4);
  }
  const original = s.originalimage?.source;
  const file = original && fileFromUrl(original);
  const hp = original && hashPath(original);
  const m = file && meta.get(file);
  if (hp && m) {
    const isSvg = /\.svg$/i.test(file);
    entry.src = sizedUrl(hp, 1280, m.width, isSvg);
    entry.thumb = sizedUrl(hp, 500, m.width, isSvg);
    entry.w = m.width;
    entry.h = m.height;
    entry.file = file;
    entry.credit = m.artist;
    entry.license = m.license;
  }
  media[title] = entry;
}

const gallery = {};
for (const title of galleryTitles)
  if (previousGallery[title]?.length) gallery[title] = previousGallery[title];
for (const [title, items] of galleries) {
  const leadFile = media[title]?.file;
  gallery[title] = items
    .filter((it) => it.file !== leadFile && meta.has(it.file))
    .slice(0, GALLERY_SIZE)
    .map((it) => {
      const m = meta.get(it.file);
      return {
        src: sizedUrl(it.hp, 1280, m.width, false),
        thumb: sizedUrl(it.hp, 500, m.width, false),
        w: m.width,
        h: m.height,
        file: it.file,
        caption: it.caption,
        credit: m.artist,
        license: m.license,
      };
    });
}

const header = (what) =>
  `// Generated by scripts/fetch-media.mjs from Wikipedia and Wikimedia Commons (${what}).\n// Do not edit by hand: rerun the script after changing a \`wiki\` title in src/content.\n`;

fs.writeFileSync(
  path.join(contentDir, "media.gen.ts"),
  header("lead photos and coordinates") +
    `import type { MediaEntry } from "./media";\n\nexport const media: Record<string, MediaEntry> = ${JSON.stringify(media, null, 1)};\n`,
);
fs.writeFileSync(
  path.join(contentDir, "gallery.gen.ts"),
  header("photo galleries") +
    `import type { Photo } from "./media";\n\nexport const galleries: Record<string, Photo[]> = ${JSON.stringify(gallery, null, 1)};\n`,
);

const withImage = Object.values(media).filter((m) => m.src).length;
console.log(
  `Wrote ${Object.keys(media).length} entries (${withImage} with photos), ${Object.keys(gallery).length} galleries.`,
);
