import type { Destination } from "../types";
import { eastPlaces } from "./east";
import { northPlaces } from "./north";
import { northeastPlaces } from "./northeast";
import { southPlaces } from "./south";
import { westPlaces } from "./west";

/**
 * Places added to deepen each state: major cities, monuments, nature and pilgrim towns, each with
 * its history, local culture and signature food. Photos and coordinates come from the `wiki`
 * article (run `node scripts/fetch-media.mjs` after adding places).
 */
export const morePlaces: Destination[] = [
  ...northPlaces,
  ...westPlaces,
  ...southPlaces,
  ...eastPlaces,
  ...northeastPlaces,
];
