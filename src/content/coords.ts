// Coordinates for places whose Wikipedia article has none (so media.gen.ts lacks them). Without
// these the map pin and the planner's nearby-places check would fall back to the state's centre.

export const placeCoords: Record<string, { lat: number; lng: number }> = {
  "chitrakote-falls": { lat: 19.2066, lng: 81.6997 },
  "csmvs-mumbai": { lat: 18.9269, lng: 72.8326 },
  diu: { lat: 20.7136, lng: 70.9969 },
  palolem: { lat: 15.01, lng: 74.0232 },
  "jog-falls": { lat: 14.2294, lng: 74.8125 },
  chettinad: { lat: 10.07, lng: 78.78 },
  nalanda: { lat: 25.1357, lng: 85.443 },
  "living-root-bridges": { lat: 25.2477, lng: 91.674 },
  mawlynnong: { lat: 25.2018, lng: 91.916 },
  vikramashila: { lat: 25.3245, lng: 87.2847 },
  kedarnath: { lat: 30.7352, lng: 79.0669 },
  chittorgarh: { lat: 24.887, lng: 74.647 },
  neermahal: { lat: 23.487, lng: 91.317 },
  "tripura-sundari": { lat: 23.511, lng: 91.497 },
  "warangal-fort": { lat: 17.958, lng: 79.613 },
  "cellular-jail": { lat: 11.675, lng: 92.748 },
};
