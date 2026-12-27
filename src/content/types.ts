// Shared shapes for everything under src/content. Copy lives in the data files, never in routes.

export type Category =
  "beach" | "mountain" | "wildlife" | "heritage" | "adventure" | "spiritual" | "city";

export type Season = "winter" | "spring" | "summer" | "monsoon";

export type Region = "North" | "South" | "East" | "West" | "Central" | "Northeast" | "Islands";

export type IndianState = {
  id: string;
  name: string;
  type: "State" | "Union Territory";
  capital: string;
  region: Region;
  tagline: string;
  description: string;
  languages: string[];
  bestTime: string;
};

export type HeritageKind =
  "fort" | "palace" | "temple" | "monument" | "museum" | "archaeological" | "natural";

export type HeritageInfo = {
  kind: HeritageKind;
  /** Year of UNESCO World Heritage inscription, when inscribed. */
  unesco?: number;
  era: string;
  /** Matches a dynasty id in src/content/history.ts when one applies. */
  dynasty?: string;
  history: string;
  architecture: string;
  facts: string[];
};

export type GemType = "village" | "waterfall" | "mountain" | "nature" | "history";

export type Destination = {
  id: string;
  name: string;
  stateId: string;
  categories: Category[];
  /** Lesser-known places surface in Hidden Gems. */
  gem?: GemType;
  tagline: string;
  description: string;
  /** English Wikipedia article title: the source of the photo, gallery and coordinates. */
  wiki: string;
  seasons: Season[];
  idealDays: number;
  /** 1 = easy on the wallet, 3 = expensive to visit. */
  costLevel: 1 | 2 | 3;
  activities: string[];
  food: string[];
  stay: string;
  tip?: string;
  heritage?: HeritageInfo;
  /** Why the place matters: its history and significance. */
  history?: string;
  /** The people, crafts, festivals and customs that shape the place. */
  culture?: string;
};

export type CultureCategory =
  "festivals" | "cuisine" | "clothing" | "dance" | "music" | "crafts" | "languages" | "customs";

export type CultureEntry = {
  id: string;
  name: string;
  category: CultureCategory;
  region: Region;
  stateIds: string[];
  summary: string;
  description: string;
  facts: string[];
  wiki: string;
};

export type Festival = {
  id: string;
  name: string;
  /** 1–12. Lunar festivals list each month they commonly fall in. */
  months: number[];
  stateIds: string[];
  /** Empty stateIds plus nationwide = celebrated across India. */
  nationwide?: boolean;
  religion?: string;
  summary: string;
  description: string;
  wiki: string;
};

export type Dish = {
  id: string;
  name: string;
  stateId: string;
  kind: "main" | "snack" | "sweet" | "drink" | "bread";
  veg: boolean;
  ingredients: string[];
  significance: string;
  wiki: string;
};

export type ExperienceCategory =
  "food" | "market" | "workshop" | "village" | "festival" | "homestay" | "guided";

export type Experience = {
  id: string;
  name: string;
  category: ExperienceCategory;
  stateId: string;
  place: string;
  duration: string;
  /** Typical price band per person, in rupees. Indicative only. */
  priceBand: string;
  summary: string;
  description: string;
  whatToExpect: string[];
  goodToKnow: string;
  wiki: string;
};
