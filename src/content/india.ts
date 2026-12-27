import hampi from "@/assets/gen/hampi.jpg";
import jaipur from "@/assets/gen/jaipur.jpg";
import kerala from "@/assets/gen/kerala.jpg";
import ladakh from "@/assets/gen/ladakh.jpg";
import madurai from "@/assets/gen/madurai.jpg";
import varanasi from "@/assets/gen/varanasi.jpg";

export const hero = {
  eyebrow: "Heritage · Culture · Journeys",
  title: "Five thousand years. One unforgettable journey.",
  text: "Wander marble tombs and desert forts, temple towns and Himalayan monasteries. Discover the stories, festivals and flavours that make India unlike anywhere else.",
  primary: "Explore the map",
  secondary: "Plan a trip",
} as const;

export const modules = [
  {
    to: "/explore",
    title: "Explore India",
    text: "An interactive map of every state, with places filtered by beaches, mountains, wildlife and more.",
    wiki: "Jaipur",
  },
  {
    to: "/plan",
    title: "Plan your trip",
    text: "Pick a place, dates and budget. Get a day-by-day itinerary with routes and costs you can edit and save.",
    wiki: "Alappuzha",
  },
  {
    to: "/culture",
    title: "Culture & heritage",
    text: "Dance, dress, crafts, cuisines and customs, plus forts, temples and a timeline of Indian history.",
    wiki: "Kathakali",
  },
  {
    to: "/hidden-gems",
    title: "Hidden gems",
    text: "Root bridges, crater lakes and frozen-in-time towns that most guidebooks skip.",
    wiki: "Living root bridge",
  },
  {
    to: "/experiences",
    title: "Local experiences",
    text: "Food walks, craft workshops, village homestays and festival days with local hosts.",
    wiki: "Blue Pottery of Jaipur",
  },
  {
    to: "/virtual",
    title: "Virtual India",
    text: "Photo tours, stories and genuine 360° panoramas to explore from home.",
    wiki: "Konark Sun Temple",
  },
  {
    to: "/journal",
    title: "My travel journal",
    text: "Favourites, wishlist, visited places, saved itineraries, photos and notes in one place.",
    wiki: "Pangong Tso",
  },
] as const;

export const facts = [
  { value: "5,000+", label: "years of living history" },
  { value: "40+", label: "UNESCO World Heritage Sites" },
  { value: "28", label: "states, each a world of its own" },
  { value: "22", label: "official languages" },
] as const;

export const places = [
  {
    name: "Jaipur",
    destinationId: "jaipur",
    region: "Rajasthan",
    kind: "Forts & palaces",
    blurb: "Hilltop forts, mirrored halls and bazaars the colour of a desert sunset.",
    image: jaipur,
    alt: "Amber Fort above its lake near Jaipur at golden hour",
  },
  {
    name: "Varanasi",
    destinationId: "varanasi",
    region: "Uttar Pradesh",
    kind: "Sacred city",
    blurb: "One of the oldest living cities on earth, where the day begins on the Ganga.",
    image: varanasi,
    alt: "Boats and lamp-lit stone ghats along the Ganga in Varanasi at dawn",
  },
  {
    name: "Hampi",
    destinationId: "hampi",
    region: "Karnataka",
    kind: "Lost empire",
    blurb: "The boulder-strewn ruins of Vijayanagara, a capital that once rivalled Rome.",
    image: hampi,
    alt: "The stone chariot among temple ruins in Hampi at sunset",
  },
  {
    name: "Alappuzha",
    destinationId: "alappuzha",
    region: "Kerala",
    kind: "Backwaters",
    blurb: "Drift past paddy fields and palm-lined canals aboard a thatched houseboat.",
    image: kerala,
    alt: "A thatched houseboat on the palm-lined Kerala backwaters at dusk",
  },
  {
    name: "Ladakh",
    destinationId: "leh",
    region: "The Himalaya",
    kind: "Monasteries",
    blurb: "Whitewashed gompas, prayer flags and high passes under an endless sky.",
    image: ladakh,
    alt: "A whitewashed hilltop monastery in Ladakh with prayer flags and snow peaks",
  },
  {
    name: "Madurai",
    destinationId: "meenakshi-temple",
    region: "Tamil Nadu",
    kind: "Temple town",
    blurb: "Towering gopurams crowded with thousands of painted gods and guardians.",
    image: madurai,
    alt: "A brightly painted temple tower of the Meenakshi temple in Madurai",
  },
] as const;

export const culture = [
  {
    title: "Festivals",
    category: "festivals",
    text: "Diwali's lamps, Holi's colours, Durga Puja's pandals and Onam's boat races fill the calendar.",
  },
  {
    title: "Dance & music",
    category: "dance",
    text: "Bharatanatyam, Kathak, Kathakali and Odissi tell centuries-old stories through rhythm and gesture.",
  },
  {
    title: "Craft",
    category: "crafts",
    text: "Banarasi silk, Pashmina, Madhubani painting and Jaipur blue pottery, still made by hand.",
  },
  {
    title: "Food",
    category: "cuisine",
    text: "From Lucknow's kebabs to a Kerala sadya on a banana leaf, every region cooks its own way.",
  },
] as const;

export const trails = [
  {
    title: "Mughal marvels",
    plan: "dest:taj-mahal",
    route: "Delhi · Agra · Fatehpur Sikri",
    theme: "Heritage",
  },
  {
    title: "Desert kingdoms",
    plan: "state:rajasthan",
    route: "Jaipur · Jodhpur · Jaisalmer",
    theme: "Heritage",
  },
  {
    title: "Temple trail of the south",
    plan: "state:tamil-nadu",
    route: "Madurai · Thanjavur · Mahabalipuram",
    theme: "Culture",
  },
  {
    title: "Roof of the world",
    plan: "state:ladakh",
    route: "Leh · Nubra · Pangong",
    theme: "Nature",
  },
  {
    title: "Coast & backwaters",
    plan: "state:kerala",
    route: "Kochi · Alappuzha · Varkala",
    theme: "Nature",
  },
  {
    title: "Along the Ganga",
    plan: "dest:varanasi",
    route: "Rishikesh · Varanasi · Kolkata",
    theme: "Culture",
  },
] as const;
