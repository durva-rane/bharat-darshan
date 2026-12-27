// The explore page's search params. Kept apart from the page itself because routes read this on
// every page load, while the page's code should only load when it is opened.

import { categoryLabels } from "@/content/labels";
import { regions } from "@/content/states";
import type { Category } from "@/content/types";

export type ExploreSearch = {
  q?: string | undefined;
  cat?: Category | undefined;
  region?: string | undefined;
};

export const EXPLORE_CATEGORIES = Object.keys(categoryLabels) as Category[];

/** Reads the explore page's search params from the URL, dropping anything unknown. */
export function validateExploreSearch(search: Record<string, unknown>): ExploreSearch {
  return {
    q: typeof search["q"] === "string" && search["q"] ? search["q"] : undefined,
    cat: EXPLORE_CATEGORIES.includes(search["cat"] as Category)
      ? (search["cat"] as Category)
      : undefined,
    region: regions.includes(search["region"] as (typeof regions)[number])
      ? (search["region"] as string)
      : undefined,
  };
}
