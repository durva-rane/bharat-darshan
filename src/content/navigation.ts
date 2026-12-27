export type NavChild = { to: string; label: string; description: string };
/** `match` lists the path prefixes that mark the item active. */
export type NavItem = { to: string; label: string; match?: string[]; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { to: "/", label: "Home" },
  {
    to: "/explore",
    label: "Explore India",
    match: ["/explore", "/destinations", "/search"],
    children: [
      {
        to: "/explore",
        label: "Interactive map",
        description: "Click any state to explore its places",
      },
      { to: "/hidden-gems", label: "Hidden gems", description: "Places most guidebooks skip" },
      {
        to: "/search",
        label: "Search everything",
        description: "Places, festivals, food and more",
      },
    ],
  },
  {
    to: "/plan",
    label: "Plan Your Trip",
    match: ["/plan"],
    children: [
      {
        to: "/plan",
        label: "Smart trip planner",
        description: "A day-by-day itinerary with costs",
      },
      { to: "/plan/quiz", label: "Travel quiz", description: "Find places that match your style" },
      {
        to: "/plan/companion",
        label: "Travel companion",
        description: "Ask for ideas in a chat (demo)",
      },
      {
        to: "/plan/seasons",
        label: "Seasonal explorer",
        description: "Best places month by month",
      },
    ],
  },
  {
    to: "/culture",
    label: "Culture & Heritage",
    match: ["/culture", "/heritage"],
    children: [
      {
        to: "/culture",
        label: "Cultural discovery hub",
        description: "Dance, dress, crafts, customs",
      },
      {
        to: "/heritage",
        label: "Heritage explorer",
        description: "Forts, temples, UNESCO sites, timeline",
      },
      {
        to: "/culture/festivals",
        label: "Festival calendar",
        description: "What's celebrated, and where",
      },
      { to: "/culture/food", label: "Food map", description: "Signature dishes, state by state" },
      {
        to: "/culture/languages",
        label: "Language explorer",
        description: "Greetings and phrases to try",
      },
    ],
  },
  { to: "/hidden-gems", label: "Hidden Gems" },
  { to: "/experiences", label: "Local Experiences" },
  { to: "/virtual", label: "Virtual India" },
  { to: "/journal", label: "My Travel Journal" },
];

export const footerNav: { heading: string; links: { to: string; label: string }[] }[] = [
  {
    heading: "Discover",
    links: [
      { to: "/explore", label: "Explore India" },
      { to: "/hidden-gems", label: "Hidden gems" },
      { to: "/experiences", label: "Local experiences" },
      { to: "/virtual", label: "Virtual India" },
    ],
  },
  {
    heading: "Culture",
    links: [
      { to: "/culture", label: "Cultural hub" },
      { to: "/heritage", label: "Heritage & history" },
      { to: "/culture/festivals", label: "Festival calendar" },
      { to: "/culture/food", label: "Food map" },
      { to: "/culture/languages", label: "Languages" },
    ],
  },
  {
    heading: "Plan",
    links: [
      { to: "/plan", label: "Trip planner" },
      { to: "/plan/quiz", label: "Travel quiz" },
      { to: "/plan/companion", label: "Travel companion" },
      { to: "/plan/seasons", label: "Seasons" },
      { to: "/journal", label: "My travel journal" },
    ],
  },
];
