// Short labels used on every page. They live apart from the places and festivals they describe so
// that the header and footer do not pull that data into pages that never show it.

import type { Category, CultureCategory, Dish, ExperienceCategory, GemType, Season } from "./types";

export const categoryLabels: Record<Category, string> = {
  beach: "Beaches",
  mountain: "Mountains",
  wildlife: "Wildlife",
  heritage: "Heritage",
  adventure: "Adventure",
  spiritual: "Spirituality",
  city: "Cities",
};

export const seasonLabels: Record<Season, string> = {
  winter: "Winter",
  spring: "Spring",
  summer: "Summer",
  monsoon: "Monsoon",
};

export const gemLabels: Record<GemType, string> = {
  village: "Villages & towns",
  waterfall: "Hidden waterfalls",
  mountain: "Offbeat mountains",
  nature: "Unusual nature",
  history: "Forgotten history",
};

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const cultureCategoryLabels: Record<CultureCategory, string> = {
  festivals: "Festivals",
  cuisine: "Regional cuisines",
  clothing: "Traditional clothing",
  dance: "Classical & folk dance",
  music: "Music & performing arts",
  crafts: "Handicrafts & art",
  languages: "Languages & scripts",
  customs: "Customs & traditions",
};

export const experienceCategoryLabels: Record<ExperienceCategory, string> = {
  food: "Food experiences",
  market: "Regional markets",
  workshop: "Craft workshops",
  village: "Village tourism",
  festival: "Local festivals",
  homestay: "Homestays",
  guided: "Guided walks & culture",
};

export const dishKindLabels: Record<Dish["kind"], string> = {
  main: "Main",
  snack: "Snack & street food",
  sweet: "Sweet",
  drink: "Drink",
  bread: "Bread",
};

export type CatalogKind =
  "dest" | "state" | "culture" | "festival" | "dish" | "exp" | "lang" | "dynasty";

export const kindLabels: Record<CatalogKind, string> = {
  dest: "Destination",
  state: "State",
  culture: "Culture",
  festival: "Festival",
  dish: "Food",
  exp: "Experience",
  lang: "Language",
  dynasty: "History",
};
