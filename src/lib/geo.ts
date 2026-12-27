import type { Destination } from "@/content/types";
import { placeCoords } from "@/content/coords";
import { coordsFor } from "@/content/media";
import { MAP_PROJECTION, statePaths } from "@/content/geo/india-map";

const { lng0, lat0, scale, cosLat } = MAP_PROJECTION;

/** Longitude/latitude to the map's SVG coordinates. */
export function project(lat: number, lng: number) {
  return { x: (lng - lng0) * scale * cosLat, y: (lat0 - lat) * scale };
}

export function unproject(x: number, y: number) {
  return { lat: lat0 - y / scale, lng: x / (scale * cosLat) + lng0 };
}

export function stateCentre(stateId: string) {
  const s = statePaths[stateId];
  return s ? unproject(s.cx, s.cy) : { lat: 22, lng: 79 };
}

/** The place's own coordinates: from Wikipedia, or from src/content/coords.ts. */
export function placeCoordsFor(d: Destination) {
  return coordsFor(d.wiki) ?? placeCoords[d.id];
}

/** The place's own coordinates when known, otherwise the centre of the destination's state. */
export function destinationCoords(d: Destination) {
  return placeCoordsFor(d) ?? stateCentre(d.stateId);
}

/** Great-circle distance in kilometres. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (n: number) => (n * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
