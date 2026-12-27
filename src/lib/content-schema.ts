// schema.org structured data built from the content in src/content. Load it with a dynamic import
// from a route's `head`, so the content is only fetched for pages that use it.

import { photoFor } from "@/content/media";
import { stateById } from "@/content/states";
import type { Destination, Festival, IndianState } from "@/content/types";
import { placeCoordsFor } from "@/lib/geo";
import { abs, withContext, type JsonLd } from "@/lib/seo";

function placeAddress(state: IndianState | undefined) {
  return {
    "@type": "PostalAddress",
    ...(state ? { addressRegion: state.name } : {}),
    addressCountry: "IN",
  };
}

/** A destination as a TouristAttraction; monuments are also marked as historical landmarks. */
export function placeSchema(d: Destination): JsonLd {
  const state = stateById.get(d.stateId);
  const photo = photoFor(d.wiki);
  const coords = placeCoordsFor(d);
  const type = d.heritage
    ? ["TouristAttraction", "LandmarksOrHistoricalBuildings"]
    : "TouristAttraction";
  return withContext({
    "@type": type,
    name: d.name,
    description: d.description,
    url: abs(`/destinations/${d.id}`),
    ...(photo ? { image: photo.src } : {}),
    ...(coords
      ? { geo: { "@type": "GeoCoordinates", latitude: coords.lat, longitude: coords.lng } }
      : {}),
    address: placeAddress(state),
    ...(state ? { containedInPlace: { "@type": "AdministrativeArea", name: state.name } } : {}),
    sameAs: `https://en.wikipedia.org/wiki/${encodeURIComponent(d.wiki.replace(/ /g, "_"))}`,
  });
}

/** A state or union territory as a TouristDestination that includes its listed places. */
export function stateSchema(state: IndianState, places: Destination[]): JsonLd {
  return withContext({
    "@type": "TouristDestination",
    name: state.name,
    description: state.description,
    url: abs(`/explore/${state.id}`),
    address: placeAddress(state),
    includesAttraction: places.map((d) => ({
      "@type": "TouristAttraction",
      name: d.name,
      url: abs(`/destinations/${d.id}`),
    })),
  });
}

/**
 * Festivals as schema.org Festival events. Most follow the lunar calendar, so rather than invent
 * dates we give the months they usually fall in as a yearly schedule.
 */
export function festivalSchemas(list: Festival[]): JsonLd {
  return withContext({
    "@type": "ItemList",
    name: "Festival calendar of India",
    itemListElement: list.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Festival",
        name: f.name,
        description: f.summary,
        eventSchedule: { "@type": "Schedule", byMonth: f.months, repeatFrequency: "P1Y" },
        location:
          f.nationwide || f.stateIds.length === 0
            ? { "@type": "Country", name: "India" }
            : f.stateIds.flatMap((id) => {
                const s = stateById.get(id);
                return s ? [{ "@type": "AdministrativeArea", name: `${s.name}, India` }] : [];
              }),
        sameAs: `https://en.wikipedia.org/wiki/${encodeURIComponent(f.wiki.replace(/ /g, "_"))}`,
      },
    })),
  });
}
