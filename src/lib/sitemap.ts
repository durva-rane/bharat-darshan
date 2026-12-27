// The sitemap and robots.txt, built from the content in src/content. Used by the server routes
// src/routes/sitemap[.]xml.ts and src/routes/robots[.]txt.ts only.

import { cultureEntries } from "@/content/culture";
import { destinations } from "@/content/destinations";
import { experiences } from "@/content/experiences";
import { states } from "@/content/states";
import { photoWalks } from "@/content/virtual";

/** Pages listed in the sitemap that have no path parameters. */
const STATIC_PATHS = [
  "/",
  "/explore",
  "/hi",
  "/hi/explore",
  "/heritage",
  "/hidden-gems",
  "/experiences",
  "/virtual",
  "/culture",
  "/culture/festivals",
  "/culture/food",
  "/culture/languages",
  "/plan",
  "/plan/seasons",
  "/plan/quiz",
  "/plan/companion",
];

/** Every public, indexable page path. Personal pages (journal, login, shared trips) are left out. */
export function sitemapPaths(): string[] {
  const walkIds = new Set(photoWalks);
  return [
    ...STATIC_PATHS,
    ...states.map((s) => `/explore/${s.id}`),
    ...destinations.map((d) => `/destinations/${d.id}`),
    ...destinations.filter((d) => walkIds.has(d.id)).map((d) => `/virtual/${d.id}`),
    ...cultureEntries.map((c) => `/culture/${c.id}`),
    ...experiences.map((e) => `/experiences/${e.id}`),
  ];
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sitemapXml(origin: string): string {
  const urls = sitemapPaths()
    .map((p) => `  <url><loc>${escapeXml(origin + p)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(origin: string): string {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /journal",
    "Disallow: /login",
    "Disallow: /reset-password",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}
