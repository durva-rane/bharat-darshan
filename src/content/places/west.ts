import type { Destination } from "../types";

/** West and Central India. */
export const westPlaces: Destination[] = [
  // Gujarat
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    stateId: "gujarat",
    categories: ["city", "heritage"],
    tagline: "India's first World Heritage City",
    description:
      "A walled city of pols, carved wooden houses and stone mosques beside the Sabarmati, and the place where Gandhi started the Salt March.",
    wiki: "Ahmedabad",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Take the early-morning heritage walk through the old city's pols",
      "See the stone jali of the Sidi Saiyyed Mosque",
      "Visit Sabarmati Ashram",
      "Eat at Manek Chowk's night market",
    ],
    food: ["Dhokla", "Fafda and jalebi", "Gujarati thali"],
    stay: "Heritage havelis in the old city, or hotels near the riverfront.",
    tip: "Gujarat is officially a dry state; visitors can apply for a liquor permit.",
    history:
      "Sultan Ahmed Shah I founded the city in 1411. In 1917 Gandhi set up Sabarmati Ashram here, and in 1930 he set out from it on the Dandi Salt March. In 2017 the old walled city became India's first UNESCO World Heritage City.",
    culture:
      "Life in the old city is organised around pols, gated neighbourhoods of related families with shared bird-feeders called chabutaras. In January the sky fills with kites for Uttarayan.",
  },
  {
    id: "champaner-pavagadh",
    name: "Champaner-Pavagadh",
    stateId: "gujarat",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "A sultan's lost capital below a holy hill",
    description:
      "Mosques, city walls and stepwells of a 15th-century capital at the foot of Pavagadh hill, whose summit holds the Kalika Mata temple.",
    wiki: "Champaner-Pavagadh Archaeological Park",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Jami Masjid and its carved minarets",
      "Ride the ropeway up Pavagadh to the Kalika Mata temple",
      "Walk the walls of the old city",
    ],
    food: ["Undhiyu in winter", "Gujarati kadhi"],
    stay: "Vadodara, about 50 km away.",
    heritage: {
      kind: "archaeological",
      unesco: 2004,
      era: "8th–16th century",
      dynasty: "sultanate",
      history:
        "Sultan Mahmud Begada of Gujarat captured the hill fort in 1484 and built Champaner as his new capital. The Mughal emperor Humayun took it in 1535, after which the city was abandoned and forgotten in the forest.",
      architecture:
        "The mosques blend Islamic plans with Hindu and Jain carving traditions, a style that influenced later Mughal buildings.",
      facts: [
        "It is the only complete, unchanged pre-Mughal Islamic city in India.",
        "Pavagadh is one of the Shakti Peethas.",
        "There are temples from the 8th century on the hill.",
      ],
    },
  },
  {
    id: "somnath",
    name: "Somnath",
    stateId: "gujarat",
    categories: ["spiritual", "beach"],
    tagline: "The first of the twelve Jyotirlingas",
    description:
      "A shore temple facing the Arabian Sea, destroyed and rebuilt many times, and a symbol of resilience.",
    wiki: "Somnath temple",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Attend the evening aarti",
      "Watch the light and sound show by the sea",
      "Visit Triveni Sangam and Bhalka Tirth",
    ],
    food: ["Gujarati thali", "Khandvi"],
    stay: "Trust guesthouses and hotels in Somnath or Veraval.",
    history:
      "The temple was raided by Mahmud of Ghazni in 1025 and attacked several more times over the centuries. The present temple was rebuilt after Independence, at the initiative of Sardar Vallabhbhai Patel, and inaugurated in 1951.",
    culture:
      "The Baan Stambh, an arrow pillar by the sea, marks that there is no land between this shore and Antarctica.",
  },
  {
    id: "dwarka",
    name: "Dwarka",
    stateId: "gujarat",
    categories: ["spiritual", "beach"],
    tagline: "Krishna's kingdom by the sea",
    description:
      "A pilgrim town at the western tip of Gujarat, built around the Dwarkadhish temple and one of the four Char Dham shrines.",
    wiki: "Dwarka",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the flag changed atop the Dwarkadhish temple",
      "Take a boat to Bet Dwarka",
      "Visit the Nageshwar Jyotirlinga",
      "Watch sunset at the Gomti ghat",
    ],
    food: ["Gathiya", "Thepla"],
    stay: "Hotels and dharamshalas near the temple.",
    history:
      "Hindu tradition holds that Krishna founded his kingdom here after leaving Mathura, and that the city was later swallowed by the sea. Marine archaeologists have found ancient structures offshore.",
    culture:
      "The temple flag is changed several times a day, and families sponsor the flags years in advance.",
  },

  // Goa
  {
    id: "fontainhas",
    name: "Fontainhas",
    stateId: "goa",
    categories: ["city", "heritage"],
    tagline: "Panaji's Latin Quarter",
    description:
      "A hillside neighbourhood of narrow lanes and ochre, blue and green Portuguese-era houses with tiled roofs and balconies.",
    wiki: "Fontainhas (quarter)",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Walk the lanes and find the azulejo tiles",
      "Visit the Church of Our Lady of the Immaculate Conception",
      "Eat at a Goan family-run café",
    ],
    food: ["Bebinca", "Goan fish curry with rice", "Chouriço pão"],
    stay: "Guesthouses in Fontainhas and Panaji.",
    history:
      "The quarter grew in the late 18th century on land reclaimed by a Goan expatriate. When Panaji became the capital of Portuguese India in 1843, Fontainhas became home to the city's Catholic families.",
    culture:
      "By tradition, houses were repainted after each monsoon. Many families still speak Konkani and Portuguese, and the Fontainhas Festival of Arts is held in February.",
  },
  {
    id: "fort-aguada",
    name: "Fort Aguada",
    stateId: "goa",
    categories: ["heritage", "beach"],
    tagline: "A Portuguese fort and lighthouse above the Mandovi",
    description:
      "A laterite fort on a headland between Sinquerim and Candolim beaches, guarding the mouth of the river.",
    wiki: "Fort Aguada",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Climb to the old lighthouse",
      "Walk the ramparts at sunset",
      "Swim at Sinquerim beach below",
    ],
    food: ["Prawn balchão", "Pork vindaloo"],
    stay: "Candolim and Sinquerim.",
    history:
      "The Portuguese built the fort in 1612 to defend against the Dutch and Marathas. Its freshwater spring supplied passing ships, which gave the fort its name: aguada means 'watering place'. The lighthouse dates from 1864.",
    culture:
      "Part of the lower fort later became a jail, and the headland has become one of Goa's favourite sunset spots.",
  },

  // Maharashtra
  {
    id: "elephanta-caves",
    name: "Elephanta Caves",
    stateId: "maharashtra",
    categories: ["heritage"],
    tagline: "Shiva's rock-cut temple in Mumbai harbour",
    description:
      "Cave temples cut into an island hill, an hour's ferry ride from the Gateway of India, holding some of India's greatest sculpture.",
    wiki: "Elephanta Caves",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Take the ferry from the Gateway of India",
      "Stand before the Trimurti Sadashiva",
      "Climb to the cannon hill",
    ],
    food: ["Vada pav", "Kokum sharbat"],
    stay: "Mumbai.",
    tip: "Ferries do not run on Mondays, when the caves are closed. Ferries may stop in heavy monsoon weather.",
    heritage: {
      kind: "temple",
      unesco: 1987,
      era: "5th–6th century",
      history:
        "The caves were carved on Gharapuri island in the 5th–6th centuries. Portuguese sailors named the island after a large stone elephant they found there; it now stands in Mumbai's Jijamata Udyan.",
      architecture:
        "The main cave is a pillared hall with a lingam shrine. Its relief panels show Shiva as Nataraja, as Ardhanarishvara and in the marriage of Shiva and Parvati.",
      facts: [
        "The three-headed Sadashiva is about 6 m tall.",
        "The caves are on the UNESCO World Heritage List.",
        "Portuguese soldiers damaged several sculptures.",
      ],
    },
  },
  {
    id: "pune",
    name: "Pune",
    stateId: "maharashtra",
    categories: ["city", "heritage"],
    tagline: "The Peshwas' city of learning",
    description:
      "A university and IT city that was the seat of the Maratha Peshwas, with old wadas, temples and a lively food scene.",
    wiki: "Pune",
    seasons: ["winter", "monsoon"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Visit Shaniwar Wada",
      "See the Aga Khan Palace and Gandhi memorial",
      "Explore the Raja Dinkar Kelkar Museum",
      "Drive up to Sinhagad fort in the monsoon",
    ],
    food: ["Misal pav", "Bakarwadi", "Mastani"],
    stay: "Hotels in Koregaon Park and Deccan.",
    history:
      "Bajirao I built Shaniwar Wada in 1732 as the seat of the Peshwas, who ruled the Maratha Empire from Pune. Gandhi and Kasturba were interned at the Aga Khan Palace from 1942 to 1944, and Kasturba died there.",
    culture:
      "In 1893 Lokmanya Tilak turned Ganeshotsav into a public festival here, and Pune's ten-day celebrations are among the grandest in India.",
  },
  {
    id: "raigad-fort",
    name: "Raigad Fort",
    stateId: "maharashtra",
    categories: ["heritage", "adventure"],
    tagline: "Where Shivaji was crowned",
    description:
      "A hilltop capital of the Maratha kingdom in the Sahyadris, reached by a long stairway or a ropeway.",
    wiki: "Raigad Fort",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Climb the steps or take the ropeway",
      "See the throne platform and Shivaji's samadhi",
      "Look down from the Takmak cliff",
    ],
    food: ["Pithla bhakri", "Kanda bhaji"],
    stay: "Mahad, or day trip from Pune.",
    history:
      "Shivaji made Raigad his capital and was crowned Chhatrapati here in 1674. He died at the fort in 1680, and his samadhi stands near the market street.",
    culture:
      "Thousands gather every June for Shivrajyabhishek Din, the anniversary of the coronation.",
  },
  {
    id: "tadoba",
    name: "Tadoba Andhari Tiger Reserve",
    stateId: "maharashtra",
    categories: ["wildlife"],
    tagline: "Maharashtra's oldest national park",
    description:
      "Dry teak forest, lakes and bamboo thickets in Chandrapur district, with some of India's best tiger sightings.",
    wiki: "Tadoba Andhari Tiger Reserve",
    seasons: ["winter", "spring", "summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Take morning and afternoon jeep safaris",
      "Watch at Tadoba lake for gaur and crocodiles",
      "Go on a night walk in the buffer zone",
    ],
    food: ["Saoji chicken", "Varhadi thecha"],
    stay: "Lodges around the Moharli and Kolara gates.",
    tip: "Core-zone safaris close in the monsoon. Book permits online well ahead.",
    history:
      "Tadoba became a national park in 1955 and was joined with the Andhari sanctuary as a tiger reserve in 1993.",
    culture:
      "The park is named after Taru, a Gond deity, whose shrine stands by the lake. Gond villages surround the forest.",
  },

  // Dadra and Nagar Haveli and Daman and Diu
  {
    id: "daman",
    name: "Daman",
    stateId: "dnh-dd",
    categories: ["beach", "heritage"],
    tagline: "Portuguese forts on the Gujarat coast",
    description:
      "A small coastal town split by the Daman Ganga river, with two forts, old churches and quiet beaches.",
    wiki: "Daman, Daman and Diu",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Walk the walls of Moti Daman fort",
      "Visit the Bom Jesus Church",
      "Relax on Devka and Jampore beaches",
    ],
    food: ["Fresh seafood", "Portuguese-influenced bread and sweets"],
    stay: "Beach hotels at Devka.",
    history: "Daman was Portuguese from the 16th century until 1961, when it became part of India.",
    culture:
      "Catholic churches, Hindu temples and a fishing community give Daman a mixed culture. Some older families still speak Portuguese.",
  },
  {
    id: "silvassa",
    name: "Silvassa",
    stateId: "dnh-dd",
    categories: ["city", "wildlife"],
    tagline: "Gateway to Warli tribal country",
    description:
      "The capital of Dadra and Nagar Haveli, surrounded by forest, rivers and villages of the Warli and Kokna peoples.",
    wiki: "Silvassa",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the Tribal Cultural Museum",
      "Picnic at the Vanganga lake garden",
      "See the Satmaliya deer park",
    ],
    food: ["Ubadiyu", "Nagli roti"],
    stay: "Hotels in Silvassa.",
    history:
      "The area was Portuguese until 1954, when local volunteers took control. It joined India formally in 1961.",
    culture:
      "The Warli are known for white wall paintings of circles, triangles and lines, showing dancing, farming and village life.",
  },

  // Madhya Pradesh
  {
    id: "gwalior-fort",
    name: "Gwalior Fort",
    stateId: "madhya-pradesh",
    categories: ["heritage", "city"],
    tagline: "The pearl among the forts of India",
    description:
      "A massive fort on a sandstone hill above Gwalior, with painted palaces, ancient temples and Jain rock sculptures.",
    wiki: "Gwalior Fort",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the blue-tiled Man Mandir palace",
      "Visit the Teli ka Mandir and Sas-Bahu temples",
      "Walk past the giant Jain sculptures on the Urvahi road",
      "Visit the Jai Vilas Palace museum and Tansen's tomb",
    ],
    food: ["Bedai and jalebi", "Gajak"],
    stay: "Hotels in Gwalior city.",
    heritage: {
      kind: "fort",
      era: "8th century onwards",
      dynasty: "rajput",
      history:
        "The fort was held by a series of Rajput dynasties. Raja Man Singh Tomar built the Man Mandir palace in the late 15th century, and the fort was later held by the Mughals, the Marathas and the British.",
      architecture:
        "The Man Mandir's outer walls are decorated with blue, green and yellow glazed tiles of ducks, elephants and banana trees.",
      facts: [
        "A small temple inside has a 9th-century inscription with one of the earliest known zeros.",
        "Babur is said to have called it the pearl among the fortresses of Hind.",
        "Tansen, the great musician of Akbar's court, came from Gwalior.",
      ],
    },
  },
  {
    id: "ujjain",
    name: "Ujjain",
    stateId: "madhya-pradesh",
    categories: ["spiritual", "city"],
    tagline: "City of Mahakal and the Kumbh",
    description:
      "An ancient city on the Shipra river, home to the Mahakaleshwar Jyotirlinga and host of the Simhastha Kumbh.",
    wiki: "Ujjain",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Attend the dawn bhasma aarti at Mahakaleshwar",
      "See the Ram Ghat aarti on the Shipra",
      "Visit the Vedh Shala observatory",
    ],
    food: ["Poha with jalebi", "Dal bafla"],
    stay: "Hotels near the Mahakal corridor, or Indore 55 km away.",
    tip: "Book the bhasma aarti online in advance.",
    history:
      "Ujjain was the capital of the ancient kingdom of Avanti and a centre of learning, linked with the poet Kalidasa. Indian astronomers once measured longitude from Ujjain.",
    culture: "Every twelve years the Simhastha Kumbh Mela draws millions to bathe in the Shipra.",
  },

  // Chhattisgarh
  {
    id: "jagdalpur",
    name: "Jagdalpur",
    stateId: "chhattisgarh",
    categories: ["city", "spiritual"],
    tagline: "Heart of Bastar's tribal culture",
    description:
      "The main town of the Bastar region, surrounded by forest, waterfalls and the weekly markets of its tribal communities.",
    wiki: "Jagdalpur",
    seasons: ["winter", "monsoon"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the Bastar Dussehra in October",
      "Visit a weekly tribal haat",
      "Visit Chitrakote and Tirathgarh falls",
      "See dhokra metal-casting workshops at Kondagaon",
    ],
    food: ["Chapda chutney (red-ant chutney)", "Mahua sweets"],
    stay: "Hotels in Jagdalpur.",
    history:
      "Jagdalpur was the capital of the princely state of Bastar. The royal family's goddess, Danteshwari, is at the centre of its festivals.",
    culture:
      "Bastar Dussehra lasts about 75 days and centres on the goddess Danteshwari rather than Rama. Communities from across the region pull a giant wooden chariot.",
  },
  {
    id: "kanger-ghati",
    name: "Kanger Ghati National Park",
    stateId: "chhattisgarh",
    categories: ["wildlife", "adventure"],
    gem: "nature",
    tagline: "Limestone caves and the hill myna's forest",
    description:
      "A forest valley near Jagdalpur with underground caves, waterfalls and the Bastar hill myna, the state bird.",
    wiki: "Kanger Ghati National Park",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk through the Kotumsar cave",
      "See Tirathgarh waterfall",
      "Look for the Bastar hill myna",
    ],
    food: ["Bastar forest honey", "Rice-flour chila"],
    stay: "Jagdalpur.",
    tip: "The caves close in the monsoon.",
    history: "The park was established in 1982 to protect the Kanger river valley.",
    culture: "Dhurwa and Gond villagers live around the park, and some work as cave guides.",
  },
  {
    id: "sirpur",
    name: "Sirpur",
    stateId: "chhattisgarh",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "A lost city of brick temples and monasteries",
    description:
      "An ancient capital on the Mahanadi with one of India's finest brick temples and the ruins of Buddhist monasteries.",
    wiki: "Sirpur Group of Monuments",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the carved brick Lakshmana Temple",
      "Walk the excavated monasteries and markets",
      "Attend the Sirpur Dance and Music Festival",
    ],
    food: ["Chhattisgarhi thali", "Fara"],
    stay: "Raipur, about 80 km away.",
    history:
      "Sirpur, ancient Shripura, was a capital of the Panduvamshi kings in the 6th–8th centuries. Its Lakshmana Temple was built in the 7th century, reportedly by a queen in memory of her husband.",
    culture:
      "Hindu, Buddhist and Jain monuments stand side by side, showing how the faiths coexisted here.",
  },
  {
    id: "bhoramdeo",
    name: "Bhoramdeo Temple",
    stateId: "chhattisgarh",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "The Khajuraho of Chhattisgarh",
    description:
      "An 11th-century temple in a valley of the Maikal hills, its walls covered in sculpture.",
    wiki: "Bhoramdeo Temple",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the carved exterior of the main temple",
      "Visit the nearby Madwa Mahal and Cherki Mahal",
      "Walk around the temple lake",
    ],
    food: ["Chila", "Aamat"],
    stay: "Kawardha.",
    history:
      "The temple was built by the Nagavanshi kings in the 11th century and is dedicated to Shiva.",
    culture: "A fair is held here every year in March.",
  },
];
