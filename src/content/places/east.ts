import type { Destination } from "../types";

/** East India. */
export const eastPlaces: Destination[] = [
  // Bihar
  {
    id: "patna",
    name: "Patna",
    stateId: "bihar",
    categories: ["city", "heritage", "spiritual"],
    tagline: "Ancient Pataliputra on the Ganga",
    description:
      "Bihar's capital stands on the site of Pataliputra, capital of the Mauryan Empire, and holds one of India's best new museums.",
    wiki: "Patna",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the Didarganj Yakshi and Mauryan art at the Bihar Museum",
      "Climb the spiral steps of the Golghar granary",
      "Visit Takht Sri Patna Sahib",
      "See the Mauryan pillared hall excavations at Kumhrar",
    ],
    food: ["Litti chokha", "Khaja", "Sattu sharbat"],
    stay: "Hotels around Fraser Road and Gandhi Maidan.",
    history:
      "As Pataliputra, the city was the capital of the Magadha kingdom, the Maurya Empire under Chandragupta and Ashoka, and later the Guptas. The Greek ambassador Megasthenes described its great wooden walls.",
    culture:
      "Guru Gobind Singh, the tenth Sikh Guru, was born here in 1666. The city celebrates Chhath on the Ganga ghats with great devotion each autumn.",
  },
  {
    id: "rajgir",
    name: "Rajgir",
    stateId: "bihar",
    categories: ["spiritual", "heritage"],
    tagline: "Hills where the Buddha taught",
    description:
      "A valley ringed by five hills, the first capital of Magadha and a place sacred to Buddhists and Jains.",
    wiki: "Rajgir",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Climb to Vulture Peak, where the Buddha preached",
      "Ride the ropeway to the Vishwa Shanti Stupa",
      "Bathe in the hot springs at Brahmakund",
      "Combine with Nalanda, 15 km away",
    ],
    food: ["Litti chokha", "Silao khaja"],
    stay: "Hotels in Rajgir.",
    history:
      "Rajgriha was the capital of King Bimbisara, a patron of the Buddha. After the Buddha's death, the First Buddhist Council was held at the Saptaparni cave here.",
    culture:
      "Mahavira, the 24th Jain Tirthankara, spent many rainy seasons here, and Jain temples crown its hills.",
  },
  {
    id: "vaishali",
    name: "Vaishali",
    stateId: "bihar",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "One of the world's first republics",
    description:
      "The capital of the ancient Licchavi republic, where the Buddha preached his last sermon and Mahavira was born nearby.",
    wiki: "Vaishali (ancient city)",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Ashokan pillar topped by a single lion",
      "Visit the relic stupa and the Japanese peace pagoda",
      "Visit Kundalpur, believed to be Mahavira's birthplace",
    ],
    food: ["Litti chokha", "Shahi litchi in summer"],
    stay: "Patna, about 55 km away.",
    history:
      "Vaishali was governed by an assembly of the Licchavi clan in the 6th century BCE, which is why it is often called one of the earliest republics. The Second Buddhist Council was held here.",
    culture:
      "The district around Vaishali and Muzaffarpur is famous for its shahi litchis, which ripen in May and June.",
  },
  {
    id: "vikramashila",
    name: "Vikramashila",
    stateId: "bihar",
    categories: ["heritage"],
    gem: "history",
    tagline: "The great Pala-era university on the Ganga",
    description:
      "The ruins of a huge Buddhist monastery-university that rivalled Nalanda, near Bhagalpur.",
    wiki: "Vikramashila",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the central stupa and monastery cells",
      "See finds in the site museum",
      "Shop for Bhagalpur tussar silk",
    ],
    food: ["Bhagalpuri katarni rice", "Litti chokha"],
    stay: "Bhagalpur.",
    history:
      "The Pala king Dharmapala founded Vikramashila in the late 8th century. Its scholar Atisha travelled to Tibet and shaped Tibetan Buddhism. The university was destroyed around 1200.",
    culture: "Bhagalpur, nearby, is known as India's silk city for its tussar silk weaving.",
  },

  // Jharkhand
  {
    id: "betla",
    name: "Betla National Park",
    stateId: "jharkhand",
    categories: ["wildlife", "heritage"],
    tagline: "Sal forests and the forts of the Cheros",
    description:
      "A forest of sal and bamboo within the Palamau Tiger Reserve, with elephants, gaur and two ruined forts.",
    wiki: "Betla National Park",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Take a jeep safari for elephants and gaur",
      "Explore the Palamu forts of the Chero kings",
      "Watch from the forest towers at dusk",
    ],
    food: ["Dhuska", "Rugra (mushroom) curry in the monsoon"],
    stay: "Forest rest houses and lodges at Betla.",
    history:
      "Palamau was one of the first nine tiger reserves created under Project Tiger in 1973. The Chero kings built the old and new Palamu forts in the 16th and 17th centuries.",
    culture:
      "Oraon and Kharwar communities live around the forest and collect mahua flowers and sal leaves.",
  },
  {
    id: "netarhat",
    name: "Netarhat",
    stateId: "jharkhand",
    categories: ["mountain"],
    gem: "nature",
    tagline: "The queen of Chota Nagpur",
    description:
      "A cool plateau village of pine and sal forest known for its sunrises and sunsets.",
    wiki: "Netarhat",
    seasons: ["winter", "summer", "monsoon"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Watch sunset at Magnolia Point",
      "See sunrise from the hotel point",
      "Visit Lower Ghaghri and Upper Ghaghri falls",
    ],
    food: ["Dhuska with chana", "Pittha"],
    stay: "Government tourist lodges and guesthouses.",
    history:
      "The British used Netarhat as a summer retreat, and the famous Netarhat Residential School was founded here in 1954.",
    culture:
      "Local legend tells of a British officer's daughter, Magnolia, who fell in love with a local shepherd, which gave the sunset point its name.",
  },
  {
    id: "deoghar",
    name: "Deoghar",
    stateId: "jharkhand",
    categories: ["spiritual"],
    tagline: "Baba Baidyanath's Jyotirlinga",
    description:
      "A temple town around the Baidyanath Dham, one of the twelve Jyotirlingas of Shiva.",
    wiki: "Baidyanath Temple",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the Baidyanath temple complex",
      "Take the ropeway at Trikut hills",
      "See the Shravani Mela in July–August",
    ],
    food: ["Deoghar peda", "Kachori"],
    stay: "Hotels near the temple.",
    history:
      "Baidyanath is one of the twelve Jyotirlingas. Tradition says Ravana brought the lingam from Kailash and set it down here.",
    culture:
      "During the Shravan month, kanwariyas in saffron walk about 100 km from Sultanganj carrying Ganga water to offer at the temple.",
  },
  {
    id: "parasnath",
    name: "Parasnath (Shikharji)",
    stateId: "jharkhand",
    categories: ["spiritual", "mountain", "adventure"],
    tagline: "The holiest Jain mountain",
    description:
      "The highest hill in Jharkhand, crowned by shrines where most of the Jain Tirthankaras are believed to have attained liberation.",
    wiki: "Shikharji",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the pilgrim path to the summit shrines",
      "Visit the temples at Madhuban at the foot of the hill",
      "Watch sunrise from the summit",
    ],
    food: ["Jain vegetarian meals"],
    stay: "Dharamshalas at Madhuban.",
    tip: "The round trip is about 27 km; most pilgrims start before dawn.",
    history:
      "Jains believe that twenty of the twenty-four Tirthankaras attained moksha on this hill, including Parshvanatha, after whom it is named.",
    culture:
      "Pilgrims walk barefoot and fast during the climb. The Santhal community also holds the hill sacred and gathers there for its own festival.",
  },

  // Odisha
  {
    id: "lingaraja",
    name: "Bhubaneswar (Lingaraja Temple)",
    stateId: "odisha",
    categories: ["spiritual", "heritage", "city"],
    tagline: "The temple city of India",
    description:
      "Odisha's capital, an old city of hundreds of sandstone temples crowned by the Lingaraja.",
    wiki: "Lingaraja Temple",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the Lingaraja from the viewing platform",
      "Visit the Mukteswara and Rajarani temples",
      "Walk around Bindusagar lake",
      "Visit the Odisha State Museum",
    ],
    food: ["Dalma", "Chhena poda", "Pakhala bhata"],
    stay: "Hotels in Bhubaneswar.",
    tip: "Only Hindus may enter the Lingaraja temple; others can see it from a platform outside the wall.",
    heritage: {
      kind: "temple",
      era: "11th century",
      history:
        "The temple is believed to have been built in the 11th century by the Somavamshi kings and completed under the Eastern Gangas. Bhubaneswar once had several hundred temples around Bindusagar.",
      architecture:
        "The curved deul tower rises over a sequence of halls, all carved with figures, in the mature Kalinga style.",
      facts: [
        "The lingam is worshipped as Harihara, a form combining Shiva and Vishnu.",
        "Bhubaneswar is called the Temple City of India.",
        "Its lake, Bindusagar, is said to hold water from every sacred river.",
      ],
    },
  },
  {
    id: "udayagiri-khandagiri",
    name: "Udayagiri and Khandagiri Caves",
    stateId: "odisha",
    categories: ["heritage"],
    gem: "history",
    tagline: "Jain monks' caves from 2,000 years ago",
    description:
      "Two hills on the edge of Bhubaneswar honeycombed with carved rock shelters cut for Jain monks.",
    wiki: "Udayagiri and Khandagiri Caves",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the two-storey Rani Gumpha",
      "Read about the Hathigumpha inscription",
      "Climb Khandagiri to the Jain temple",
    ],
    food: ["Chhena jhili", "Dahi bara aloo dum"],
    stay: "Bhubaneswar.",
    history:
      "Most of the caves were cut in the 1st–2nd century BCE under King Kharavela of Kalinga. His Hathigumpha inscription records his reign and campaigns.",
    culture: "Jain pilgrims still visit the temple on top of Khandagiri.",
  },
  {
    id: "bhitarkanika",
    name: "Bhitarkanika National Park",
    stateId: "odisha",
    categories: ["wildlife"],
    gem: "nature",
    tagline: "Mangroves of the saltwater crocodile",
    description:
      "A maze of mangrove creeks in the Brahmani–Baitarani delta, home to India's largest population of saltwater crocodiles.",
    wiki: "Bhitarkanika National Park",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Take a boat through the creeks to see crocodiles",
      "Visit the heronry at Bagagahana",
      "See olive ridley turtles nesting at nearby Gahirmatha",
    ],
    food: ["Crab curry", "Machha besara (fish in mustard)"],
    stay: "Forest lodges at Dangmal and Gupti.",
    tip: "The park closes for crocodile breeding season around May–July.",
    history:
      "The forest was once the hunting ground of the Kanika kings. It became a national park in 1998 and a Ramsar wetland in 2002.",
    culture:
      "Fishing villages surround the park, and the coast nearby sees one of the world's largest mass nestings of olive ridley turtles.",
  },
  {
    id: "raghurajpur",
    name: "Raghurajpur",
    stateId: "odisha",
    categories: ["heritage"],
    gem: "village",
    tagline: "A village where every house is a studio",
    description:
      "A heritage crafts village near Puri where families paint pattachitra scrolls and carve palm leaves.",
    wiki: "Raghurajpur",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Watch artists paint pattachitra with natural colours",
      "See palm-leaf engraving",
      "Watch Gotipua dance practice",
    ],
    food: ["Puri's Jagannath mahaprasad", "Khaja"],
    stay: "Puri, about 14 km away.",
    history:
      "The painters here traditionally made the images used in the rituals of the Jagannath temple at Puri.",
    culture:
      "Raghurajpur is the birthplace of the Odissi guru Kelucharan Mohapatra and a centre of Gotipua, in which young boys dance in women's costume.",
  },

  // West Bengal
  {
    id: "santiniketan",
    name: "Santiniketan",
    stateId: "west-bengal",
    categories: ["heritage"],
    tagline: "Tagore's open-air university",
    description:
      "A university town in red-earth country where Rabindranath Tagore taught under the trees.",
    wiki: "Santiniketan",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the Rabindra Bhavana museum",
      "See the murals and sculptures of Kala Bhavana",
      "Shop at the Saturday Sonajhuri haat",
      "Join the Poush Mela or Basanta Utsav",
    ],
    food: ["Bengali fish curry", "Mishti doi"],
    stay: "Guesthouses in Santiniketan and Bolpur.",
    history:
      "Tagore's father founded an ashram here in 1863. Tagore opened a school in 1901 and founded Visva-Bharati University in 1921. Santiniketan became a UNESCO World Heritage Site in 2023.",
    culture:
      "Classes are still held outdoors. At Basanta Utsav students welcome spring with songs, dances and colours, and Baul singers perform at the haat.",
  },
  {
    id: "murshidabad",
    name: "Murshidabad",
    stateId: "west-bengal",
    categories: ["heritage"],
    tagline: "The last capital of the Nawabs of Bengal",
    description:
      "A riverside town on the Bhagirathi with palaces and mosques from the days of the Bengal Nawabs.",
    wiki: "Murshidabad",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Explore the Hazarduari Palace museum",
      "See the Katra Masjid",
      "Take a boat on the Bhagirathi",
      "Shop for Murshidabad silk",
    ],
    food: ["Murshidabadi biryani", "Chhanabora"],
    stay: "Hotels in Murshidabad and Berhampore.",
    history:
      "Murshid Quli Khan made Murshidabad the capital of Bengal in 1704. Nawab Siraj-ud-Daulah lost the Battle of Plassey to the British nearby in 1757, a turning point in Indian history.",
    culture:
      "Murshidabad silk and its block-printed fabrics are still woven here, and the Hazarduari, the palace of a thousand doors, has many false doors to confuse intruders.",
  },
  {
    id: "kalimpong",
    name: "Kalimpong",
    stateId: "west-bengal",
    categories: ["mountain"],
    tagline: "Orchids, monasteries and old trade routes",
    description:
      "A hill town facing Kanchenjunga, quieter than Darjeeling, known for its flower nurseries and monasteries.",
    wiki: "Kalimpong",
    seasons: ["spring", "winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the orchid and cactus nurseries",
      "See Zang Dhok Palri monastery",
      "Walk to Dr Graham's Homes",
      "Drive to Lava and Lolegaon forests",
    ],
    food: ["Momos", "Kalimpong cheese and lollipops"],
    stay: "Hotels and homestays.",
    history:
      "Kalimpong was a hub of the wool and mule trade between India and Tibet through the Nathu La and Jelep La passes until the 1960s.",
    culture:
      "Nepali, Lepcha, Bhutia and Tibetan communities share the town, and its old Scottish missions still run schools.",
  },
];
