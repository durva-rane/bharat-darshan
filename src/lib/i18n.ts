// The site's two languages. English pages live at their usual paths; the Hindi versions of the
// main pages live under /hi. The language is read from the URL, so it is the same on the server
// and in the browser, and each language has its own address for search engines.

import { useRouterState } from "@tanstack/react-router";

import {
  categoryLabelsHi,
  monthNamesHi,
  navHi,
  regionLabelsHi,
  seasonLabelsHi,
  stateNamesHi,
  uiText,
} from "@/content/hindi";
import { categoryLabels, monthNames, seasonLabels } from "@/content/labels";
import { stateById } from "@/content/states";
import type { Category, Season } from "@/content/types";

export type Locale = "en" | "hi";

/** English paths that have a Hindi version, and that version's path. */
export const hindiPaths: Record<string, string> = {
  "/": "/hi",
  "/explore": "/hi/explore",
};

export function localeFromPath(pathname: string): Locale {
  return pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";
}

export function useLocale(): Locale {
  return useRouterState({ select: (s) => localeFromPath(s.location.pathname) });
}

/**
 * The path of this page in the other language. Pages with no Hindi version link to the Hindi
 * home page, and Hindi pages link back to their English page.
 */
export function otherLanguagePath(pathname: string): string {
  const path = pathname.replace(/\/$/, "") || "/";
  if (localeFromPath(path) === "hi") {
    return Object.keys(hindiPaths).find((en) => hindiPaths[en] === path) ?? "/";
  }
  return hindiPaths[path] ?? "/hi";
}

/** A link target in the current language: the Hindi page when there is one. */
export function localisedTo<T extends string>(to: T, locale: Locale): T {
  return (locale === "hi" ? (hindiPaths[to] ?? to) : to) as T;
}

export const ui = (locale: Locale) => uiText[locale];

export const navLabel = (label: string, locale: Locale) =>
  locale === "hi" ? (navHi[label] ?? label) : label;

export const stateName = (id: string, locale: Locale) =>
  (locale === "hi" ? stateNamesHi[id] : undefined) ?? stateById.get(id)?.name ?? id;

export const regionLabel = (region: string, locale: Locale) =>
  locale === "hi" ? (regionLabelsHi[region] ?? region) : region;

export const categoryLabel = (c: Category, locale: Locale) =>
  locale === "hi" ? categoryLabelsHi[c] : categoryLabels[c];

export const seasonLabel = (s: Season, locale: Locale) =>
  locale === "hi" ? seasonLabelsHi[s] : seasonLabels[s];

export const monthName = (month: number, locale: Locale) =>
  (locale === "hi" ? monthNamesHi : monthNames)[month - 1] ?? "";
