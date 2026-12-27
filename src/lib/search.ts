import { allItems, type CatalogItem, type CatalogKind } from "./catalog";

/** Lower-case and strip accents so "Dzükou" matches "dzukou". */
export function normalise(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

type Indexed = { item: CatalogItem; title: string; subtitle: string; keywords: string };

let index: Indexed[] | null = null;

function getIndex() {
  if (!index) {
    index = allItems().map((item) => ({
      item,
      title: normalise(item.title),
      subtitle: normalise(item.subtitle),
      keywords: normalise(item.keywords),
    }));
  }
  return index;
}

function scoreTerm(entry: Indexed, term: string): number {
  if (entry.title === term) return 100;
  if (entry.title.startsWith(term)) return 60;
  if (new RegExp(`\\b${escape(term)}`).test(entry.title)) return 45;
  if (entry.title.includes(term)) return 30;
  if (new RegExp(`\\b${escape(term)}`).test(entry.subtitle)) return 20;
  if (new RegExp(`\\b${escape(term)}`).test(entry.keywords)) return 10;
  return 0;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Every term must match somewhere; items whose title matches rank first.
 * Kind order breaks ties so places come before dishes for the same score.
 */
export function search(query: string, kinds?: CatalogKind[], limit = 60): CatalogItem[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const kindRank: CatalogKind[] = [
    "dest",
    "state",
    "culture",
    "festival",
    "dish",
    "exp",
    "dynasty",
    "lang",
  ];
  return getIndex()
    .filter((entry) => !kinds || kinds.includes(entry.item.kind))
    .map((entry) => {
      let total = 0;
      for (const term of terms) {
        const s = scoreTerm(entry, term);
        if (s === 0) return { entry, total: 0 };
        total += s;
      }
      return { entry, total };
    })
    .filter((r) => r.total > 0)
    .sort(
      (a, b) =>
        b.total - a.total ||
        kindRank.indexOf(a.entry.item.kind) - kindRank.indexOf(b.entry.item.kind) ||
        a.entry.item.title.localeCompare(b.entry.item.title),
    )
    .slice(0, limit)
    .map((r) => r.entry.item);
}
