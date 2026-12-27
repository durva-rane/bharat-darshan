// What the home page shows from the guide, picked out by the route's loader. The page then only
// receives these few places, festivals and photos rather than the whole guide.

import { destinations } from "@/content/destinations";
import { festivals } from "@/content/festivals";
import { modules } from "@/content/india";
import { photoFor } from "@/content/media";
import { seasonForMonth } from "@/lib/planner";

const PICKS = 4;

export function homeData(now = new Date()) {
  const month = now.getMonth() + 1;
  const season = seasonForMonth(month);
  return {
    month,
    season,
    placeCount: destinations.length,
    modulePhotos: modules.map((m) => photoFor(m.wiki)),
    picks: destinations
      .filter((d) => d.seasons.includes(season) && d.heritage?.kind !== "museum")
      .slice(0, PICKS)
      .map((d) => ({
        id: d.id,
        name: d.name,
        stateId: d.stateId,
        tagline: d.tagline,
        photo: photoFor(d.wiki),
      })),
    festivals: festivals
      .filter((f) => f.months.includes(month))
      .slice(0, PICKS)
      .map((f) => ({ id: f.id, name: f.name, months: f.months, summary: f.summary })),
  };
}

export type HomeData = ReturnType<typeof homeData>;
