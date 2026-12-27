import type { Category, Region, Season } from "./types";

export type QuizWeights = {
  categories?: Partial<Record<Category, number>>;
  regions?: Partial<Record<Region, number>>;
  season?: Season;
  /** Positive favours hidden gems, negative favours classics. */
  offbeat?: number;
  /** Positive favours cheaper places. */
  thrift?: number;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: { label: string; detail: string; weights: QuizWeights }[];
};

export const quiz: QuizQuestion[] = [
  {
    id: "morning",
    question: "Your ideal first morning of the trip…",
    options: [
      {
        label: "Sunrise over a monument",
        detail: "Coffee can wait",
        weights: { categories: { heritage: 3 } },
      },
      {
        label: "Toes in the sand",
        detail: "Waves, coconut, nowhere to be",
        weights: { categories: { beach: 3 } },
      },
      {
        label: "Crisp mountain air",
        detail: "A walk before breakfast",
        weights: { categories: { mountain: 3, adventure: 1 } },
      },
      {
        label: "A jeep at the park gate",
        detail: "Binoculars ready",
        weights: { categories: { wildlife: 3 } },
      },
    ],
  },
  {
    id: "pull",
    question: "What draws you to India most?",
    options: [
      {
        label: "History and architecture",
        detail: "Forts, temples, empires",
        weights: { categories: { heritage: 3 } },
      },
      {
        label: "Spiritual life",
        detail: "Ghats, gurdwaras, monasteries",
        weights: { categories: { spiritual: 3 } },
      },
      {
        label: "Big-city energy",
        detail: "Markets, food, nightlife",
        weights: { categories: { city: 3 } },
      },
      {
        label: "Nature and thrills",
        detail: "Treks, rafting, wild places",
        weights: { categories: { adventure: 3, mountain: 1 } },
      },
    ],
  },
  {
    id: "crowds",
    question: "How do you feel about crowds?",
    options: [
      { label: "Bring on the buzz", detail: "Famous for a reason", weights: { offbeat: -2 } },
      { label: "Fine, in moderation", detail: "Mix it up", weights: { offbeat: 0 } },
      {
        label: "I'd rather find quiet corners",
        detail: "Off the beaten path",
        weights: { offbeat: 3 },
      },
    ],
  },
  {
    id: "when",
    question: "When are you thinking of going?",
    options: [
      { label: "October to February", detail: "Cool and clear", weights: { season: "winter" } },
      { label: "March or April", detail: "Spring", weights: { season: "spring" } },
      { label: "May or June", detail: "Summer", weights: { season: "summer" } },
      { label: "July to September", detail: "Monsoon", weights: { season: "monsoon" } },
    ],
  },
  {
    id: "direction",
    question: "Which part of the map calls to you?",
    options: [
      { label: "The Himalaya and the north", detail: "", weights: { regions: { North: 3 } } },
      { label: "Deserts and the west coast", detail: "", weights: { regions: { West: 3 } } },
      { label: "The temple south and Kerala", detail: "", weights: { regions: { South: 3 } } },
      {
        label: "The east and northeast",
        detail: "",
        weights: { regions: { East: 2, Northeast: 3 } },
      },
      { label: "Surprise me", detail: "", weights: {} },
    ],
  },
  {
    id: "budget",
    question: "And the budget?",
    options: [
      { label: "Shoestring", detail: "Hostels, trains, street food", weights: { thrift: 2 } },
      { label: "Comfortable", detail: "Nice stays, some splurges", weights: { thrift: 0 } },
      { label: "Treat ourselves", detail: "Heritage hotels and safaris", weights: { thrift: -2 } },
    ],
  },
];
