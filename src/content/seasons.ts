import type { Season } from "./types";

export const seasonGuide: Record<
  Season,
  {
    months: string;
    monthNumbers: number[];
    headline: string;
    text: string;
    activities: string[];
    considerations: string[];
    wiki: string;
  }
> = {
  winter: {
    months: "October to February",
    monthNumbers: [10, 11, 12, 1, 2],
    headline: "The great Indian travel season",
    text: "Clear skies and cool days across the plains, deserts and coasts. This is peak season for Rajasthan, Kerala, Goa and the Golden Triangle, and the time for snow in Kashmir.",
    activities: [
      "Desert camps and camel safaris",
      "Beach days in Goa and the Andamans",
      "Wildlife safaris as parks reopen",
      "Skiing in Gulmarg",
    ],
    considerations: [
      "Book trains and hotels early around Diwali, Christmas and New Year.",
      "Fog can delay flights and trains across north India in December and January.",
      "High Himalayan passes are closed.",
    ],
    wiki: "Jaisalmer Fort",
  },
  spring: {
    months: "March and April",
    monthNumbers: [3, 4],
    headline: "Blossoms, Holi and warming days",
    text: "Holi colours the north, rhododendrons bloom in Sikkim and Uttarakhand, and it's still pleasant in the hills and the northeast before the heat builds.",
    activities: [
      "Holi in Mathura and Vrindavan",
      "Tulip garden in Srinagar",
      "Rhododendron treks in the Himalaya",
      "Tea first flush in Darjeeling",
    ],
    considerations: [
      "The plains get hot by mid-April; start sightseeing early.",
      "School holidays push up prices in hill stations from April.",
      "Carry sun protection at altitude.",
    ],
    wiki: "Darjeeling",
  },
  summer: {
    months: "May and June",
    monthNumbers: [5, 6],
    headline: "Head for the hills",
    text: "The plains can pass 45°C, but this is the best time for Ladakh, Spiti and the high Himalaya as passes open, and for hill stations such as Munnar and Ooty.",
    activities: [
      "Road trips over Himalayan passes",
      "Monastery festivals in Ladakh",
      "Tiger sightings at waterholes",
      "Cool evenings in hill stations",
    ],
    considerations: [
      "Acclimatise for a day or two before going high.",
      "Heat in central and north India can be dangerous: avoid midday outdoors.",
      "Hill stations are crowded with domestic holidaymakers.",
    ],
    wiki: "Pangong Tso",
  },
  monsoon: {
    months: "July to September",
    monthNumbers: [7, 8, 9],
    headline: "Rain, green and waterfalls",
    text: "The monsoon turns the Western Ghats and northeast emerald, waterfalls roar and prices drop. Ladakh and Spiti, in the rain shadow, stay dry.",
    activities: [
      "Waterfalls in Meghalaya and the Western Ghats",
      "Snake-boat races in Kerala",
      "The Valley of Flowers in bloom",
      "Ayurveda retreats",
    ],
    considerations: [
      "Landslides can close mountain roads; keep buffer days.",
      "Many national parks close from July to September.",
      "Beaches are rough and many shacks shut.",
    ],
    wiki: "Nohkalikai Falls",
  },
};
