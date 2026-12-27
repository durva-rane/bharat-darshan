// Helpers for page heads. Routes read these on every page load, so nothing here may import places,
// photos or other content; the schemas that need content are in content-schema.ts.

import { hindiPaths } from "@/lib/i18n";

const SITE_NAME = "Bharat Darshan";

/**
 * The public site address (for example https://bharatdarshan.in), used to make structured-data
 * URLs absolute. Optional: without it they stay relative to the page, which crawlers resolve.
 */
const SITE_URL = String(import.meta.env["VITE_SITE_URL"] ?? "").replace(/\/$/, "");
export const abs = (path: string) => SITE_URL + path;

/**
 * hreflang links that tie an English page to its Hindi version, for the head of both pages.
 * `enPath` is the English path. Absolute when VITE_SITE_URL is set, as search engines expect.
 */
export function alternateLinks(enPath: string) {
  const hiPath = hindiPaths[enPath];
  if (!hiPath) return [];
  return [
    { rel: "alternate", hrefLang: "en", href: abs(enPath) },
    { rel: "alternate", hrefLang: "hi", href: abs(hiPath) },
    { rel: "alternate", hrefLang: "x-default", href: abs(enPath) },
  ];
}

export type JsonLd = Record<string, unknown>;

/**
 * A head script entry carrying JSON-LD. "<" is escaped so content can never close the script tag.
 */
export function jsonLdScript(data: JsonLd | JsonLd[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function withContext(data: JsonLd): JsonLd {
  return { "@context": "https://schema.org", ...data };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return withContext({
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  });
}

export function websiteSchema(): JsonLd {
  return withContext({
    "@type": "WebSite",
    name: SITE_NAME,
    url: abs("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: abs("/search?q={query}"),
      "query-input": "required name=query",
    },
  });
}
