import type { Destination } from "../types";

/** Northeast India. Many areas need an Inner Line Permit (Indian visitors) or a Protected Area Permit (foreign visitors). */
export const northeastPlaces: Destination[] = [
  // Sikkim
  {
    id: "tsomgo-lake",
    name: "Tsomgo Lake",
    stateId: "sikkim",
    categories: ["mountain", "adventure"],
    tagline: "A glacial lake on the road to Nathu La",
    description:
      "A high lake at about 3,750 m, frozen in winter and ringed by rhododendrons in spring.",
    wiki: "Tsomgo Lake",
    seasons: ["spring", "summer", "winter"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Walk the lakeshore",
      "Ride a yak",
      "Continue to Nathu La on the border with China (Indian citizens only)",
    ],
    food: ["Momos", "Thukpa", "Butter tea"],
    stay: "Day trip from Gangtok.",
    tip: "A permit is needed, arranged through registered tour operators in Gangtok.",
    history:
      "The road past the lake follows a branch of the old Silk Road trade route between Tibet and Bengal via Nathu La.",
    culture:
      "The lake is sacred to Sikkimese Buddhists and Hindus, and monks once read the future in the colours of its water.",
  },
  {
    id: "rumtek",
    name: "Rumtek Monastery",
    stateId: "sikkim",
    categories: ["spiritual", "heritage"],
    tagline: "Seat of the Karma Kagyu in exile",
    description:
      "A large Tibetan Buddhist monastery on a hill facing Gangtok, rebuilt by the 16th Karmapa after he fled Tibet.",
    wiki: "Rumtek Monastery",
    seasons: ["spring", "winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the main prayer hall",
      "Visit the Golden Stupa of the 16th Karmapa",
      "Watch the masked dances at the Tibetan new year",
    ],
    food: ["Momos", "Sel roti"],
    stay: "Gangtok, about 24 km away.",
    tip: "Carry ID: there is a security check at the gate.",
    history:
      "The 16th Karmapa, head of the Karma Kagyu school, rebuilt Rumtek in the 1960s after leaving Tibet in 1959.",
    culture:
      "Young monks study and debate in the monastery's college, and masked cham dances are held at Losar.",
  },
  {
    id: "pelling",
    name: "Pelling",
    stateId: "sikkim",
    categories: ["mountain", "heritage"],
    tagline: "Kanchenjunga views and Sikkim's royal ruins",
    description:
      "A ridge-top town in West Sikkim with close views of Kanchenjunga, old monasteries and the ruins of a royal capital.",
    wiki: "Pelling",
    seasons: ["spring", "winter"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Watch sunrise on Kanchenjunga",
      "Visit Pemayangtse Monastery",
      "Walk to the ruins of Rabdentse",
      "Visit Khecheopalri, the wish-fulfilling lake",
    ],
    food: ["Gundruk soup", "Chhurpi"],
    stay: "Hotels along the ridge.",
    history:
      "Rabdentse was Sikkim's second capital, from 1670 until 1814. Pemayangtse, founded in the early 18th century, is one of the state's oldest monasteries.",
    culture:
      "Lepcha, Bhutia and Nepali communities share West Sikkim, and Khecheopalri Lake is sacred to both Buddhists and Hindus.",
  },
  {
    id: "yuksom",
    name: "Yuksom",
    stateId: "sikkim",
    categories: ["mountain", "adventure", "heritage"],
    gem: "village",
    tagline: "Sikkim's first capital, gateway to Kanchenjunga",
    description:
      "A small village where the first Chogyal was crowned, and the starting point for treks into Khangchendzonga National Park.",
    wiki: "Yuksom",
    seasons: ["spring", "winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the stone throne at Norbugang",
      "Visit Dubdi Monastery",
      "Start the Dzongri or Goecha La trek",
    ],
    food: ["Sikkimese thali", "Chhang"],
    stay: "Homestays and lodges in Yuksom.",
    tip: "Treks need permits and a registered guide.",
    history:
      "In 1642 three lamas crowned Phuntsog Namgyal the first Chogyal, or king, of Sikkim at Norbugang. Khangchendzonga National Park, which begins here, became India's first mixed natural and cultural UNESCO World Heritage Site in 2016.",
    culture:
      "Yuksom means 'meeting place of the three learned monks'. The village is one of the centres of Sikkim's Buddhist history.",
  },

  // Assam
  {
    id: "kamakhya",
    name: "Kamakhya Temple, Guwahati",
    stateId: "assam",
    categories: ["spiritual", "city"],
    tagline: "A Shakti shrine above the Brahmaputra",
    description:
      "One of the most important goddess temples in India, on Nilachal hill above Guwahati.",
    wiki: "Kamakhya Temple",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the temple on Nilachal hill",
      "Take a sunset cruise on the Brahmaputra",
      "See Umananda temple on its river island",
      "Visit the Assam State Museum",
    ],
    food: ["Masor tenga (sour fish curry)", "Pitha", "Assam tea"],
    stay: "Hotels in Guwahati.",
    history:
      "Kamakhya is one of the Shakti Peethas, believed to be where part of the goddess Sati's body fell. The present temple was rebuilt in the 16th century by the Koch king Nara Narayan.",
    culture:
      "During the Ambubachi Mela in June, the temple closes for three days to mark the goddess's yearly cycle, and pilgrims and sadhus gather in their thousands.",
  },
  {
    id: "sivasagar",
    name: "Sivasagar",
    stateId: "assam",
    categories: ["heritage"],
    gem: "history",
    tagline: "Capital of the Ahom kings",
    description:
      "A town of tanks, temples and royal pavilions built by the Ahom kings, who ruled Assam for about 600 years.",
    wiki: "Sivasagar",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the Rang Ghar royal pavilion",
      "Explore Talatal Ghar and Kareng Ghar palaces",
      "Visit Shiva Dol on the Borpukhuri tank",
      "See the Ahom royal burial mounds at Charaideo",
    ],
    food: ["Khar", "Duck with ash gourd"],
    stay: "Hotels in Sivasagar.",
    history:
      "The Ahoms arrived from Myanmar in 1228 and ruled until the 19th century, famously defeating the Mughals at Saraighat in 1671. The Charaideo moidams, their royal burial mounds, became a UNESCO World Heritage Site in 2024.",
    culture:
      "The Rang Ghar was built as a royal viewing pavilion for buffalo fights and games during Rongali Bihu.",
  },
  {
    id: "manas-national-park",
    name: "Manas National Park",
    stateId: "assam",
    categories: ["wildlife"],
    tagline: "A UNESCO wilderness on the Bhutan border",
    description:
      "Grasslands and forest along the Manas river, home to rare species found almost nowhere else.",
    wiki: "Manas National Park",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Take a jeep safari through the grasslands",
      "Look for golden langurs",
      "Raft or boat on the Manas river",
    ],
    food: ["Bodo pork with bamboo shoot", "Rice beer (zou)"],
    stay: "Lodges near Bansbari and Kokrajhar.",
    history:
      "Manas was inscribed as a UNESCO World Heritage Site in 1985. It was listed as in danger after years of conflict and poaching, and removed from that list in 2011 after a strong recovery.",
    culture:
      "Bodo communities live around the park, and former poachers now work in its protection.",
  },
  {
    id: "jorhat",
    name: "Jorhat",
    stateId: "assam",
    categories: ["city"],
    tagline: "The tea capital of the world",
    description:
      "A town surrounded by tea estates, with a famous research institute, and the ferry point for Majuli.",
    wiki: "Jorhat",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Stay on a tea estate bungalow",
      "Visit the Tocklai tea research institute",
      "Take the ferry to Majuli",
      "See Gibbon Wildlife Sanctuary",
    ],
    food: ["Assam tea", "Pitha", "Fish in mustard"],
    stay: "Tea estate bungalows around Jorhat.",
    history:
      "Jorhat was the last capital of the Ahom kingdom. The Tocklai research station, founded in 1911, is one of the oldest tea research centres in the world.",
    culture:
      "Tea garden communities, many descended from workers brought from central India in the 19th century, have their own jhumur songs and dances.",
  },

  // Arunachal Pradesh
  {
    id: "sela-pass",
    name: "Sela Pass",
    stateId: "arunachal-pradesh",
    categories: ["mountain", "adventure"],
    tagline: "A high pass of lakes and prayer flags",
    description:
      "A high-altitude pass at about 4,170 m on the road to Tawang, with a lake that freezes in winter.",
    wiki: "Sela Pass",
    seasons: ["spring", "summer"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Stop at Sela lake",
      "Visit the Jaswant Garh war memorial",
      "Drive through the Sela tunnel",
    ],
    food: ["Thukpa", "Zan (millet porridge)"],
    stay: "Dirang or Tawang.",
    tip: "An Inner Line Permit is required. Snow may close the road in winter.",
    history:
      "The Jaswant Garh memorial honours rifleman Jaswant Singh Rawat, who held his post here during the 1962 war. The Sela tunnel opened in 2024 for all-weather access to Tawang.",
    culture: "Monpa Buddhists consider the area sacred, and the lake is lined with prayer flags.",
  },
  {
    id: "namdapha",
    name: "Namdapha National Park",
    stateId: "arunachal-pradesh",
    categories: ["wildlife", "adventure"],
    gem: "nature",
    tagline: "Four big cats in one forest",
    description:
      "A vast rainforest rising from river plains to snow peaks, one of the richest wildlife areas in India.",
    wiki: "Namdapha National Park",
    seasons: ["winter", "spring"],
    idealDays: 3,
    costLevel: 2,
    activities: [
      "Trek into the rainforest from Deban",
      "Listen for hoolock gibbons at dawn",
      "Visit the Lisu village of Gandhigram",
    ],
    food: ["Bamboo-shoot dishes", "Smoked pork"],
    stay: "Forest camp at Deban and homestays at Miao.",
    tip: "An Inner Line Permit is required. Trekking is only possible with guides.",
    history: "The park was declared in 1983 and is a tiger reserve.",
    culture:
      "Lisu, Singpho and Tangsa communities live around the park. The Singpho are said to have been among the first to drink tea in India.",
  },
  {
    id: "mechuka",
    name: "Mechuka",
    stateId: "arunachal-pradesh",
    categories: ["mountain", "spiritual"],
    gem: "village",
    tagline: "A remote valley of Memba villages",
    description:
      "A wide valley near the Chinese border, with a river, pine forest, snow peaks and a centuries-old monastery.",
    wiki: "Mechuka",
    seasons: ["spring", "summer", "winter"],
    idealDays: 3,
    costLevel: 2,
    activities: [
      "Visit Samten Yongcha monastery",
      "Walk the Siyom river valley",
      "Stay in a Memba homestay",
    ],
    food: ["Thukpa", "Butter tea", "Local cheese"],
    stay: "Homestays in Mechuka.",
    tip: "An Inner Line Permit is required. The road from Aalo is long and can be blocked by landslides.",
    history: "The Samten Yongcha monastery is believed to be about 400 years old.",
    culture:
      "The Memba are Tibetan Buddhists. Their Losar new year and masked dances bring the valley together each winter.",
  },

  // Meghalaya
  {
    id: "shillong",
    name: "Shillong",
    stateId: "meghalaya",
    categories: ["city", "mountain"],
    tagline: "Pine hills and India's rock-music capital",
    description:
      "Meghalaya's capital, a hill city of pine forests, waterfalls, cafés and a love of live music.",
    wiki: "Shillong",
    seasons: ["spring", "winter", "monsoon"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "See the Don Bosco Museum of Northeast cultures",
      "Visit Ward's Lake and Elephant Falls",
      "Watch sunset from Shillong Peak",
      "Hear live music in a local café",
    ],
    food: ["Jadoh (rice with pork)", "Dohneiiong (pork with black sesame)", "Tungrymbai"],
    stay: "Hotels around Police Bazaar and Laitumkhrah.",
    history:
      "The British made Shillong the capital of Assam in 1874, and the city kept that role until Meghalaya became a state in 1972.",
    culture:
      "The Khasi people are matrilineal: property passes to the youngest daughter. Shillong is known for its rock and blues bands and church choirs.",
  },
  {
    id: "dawki",
    name: "Dawki",
    stateId: "meghalaya",
    categories: ["adventure"],
    gem: "nature",
    tagline: "Boats that seem to float on air",
    description:
      "A border town where the Umngot river is so clear in winter that boats appear to hover over the riverbed.",
    wiki: "Dawki",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Take a boat on the Umngot",
      "Camp at Shnongpdeng",
      "Visit Mawlynnong and the root bridges nearby",
    ],
    food: ["Jadoh", "Fresh river fish"],
    stay: "Camps at Shnongpdeng or homestays nearby.",
    tip: "The water is clearest between November and April. The monsoon makes it muddy.",
    history: "Dawki is a trade crossing between India and Bangladesh.",
    culture: "Khasi and Jaintia villagers run the boats and campsites along the river.",
  },

  // Nagaland
  {
    id: "kohima",
    name: "Kohima",
    stateId: "nagaland",
    categories: ["city", "heritage"],
    tagline: "A Second World War battlefield and Naga capital",
    description:
      "Nagaland's hill capital, scene of one of the turning points of the Second World War and host of the Hornbill Festival.",
    wiki: "Kohima",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the Kohima War Cemetery",
      "See the Hornbill Festival at Kisama in December",
      "Explore the Kohima Museum",
      "Walk to Khonoma village nearby",
    ],
    food: ["Smoked pork with bamboo shoot", "Axone (fermented soybean)"],
    stay: "Hotels and homestays in Kohima.",
    tip: "An Inner Line Permit is required for Indian visitors.",
    history:
      "In 1944 British and Indian troops stopped the Japanese advance into India at the Battle of Kohima, fought partly across a tennis court. The war cemetery lies on the battlefield.",
    culture:
      "Each Naga tribe has its own language, dress and festivals. At the Hornbill Festival all of them come together.",
  },
  {
    id: "mon",
    name: "Mon",
    stateId: "nagaland",
    categories: ["heritage"],
    gem: "village",
    tagline: "Land of the tattooed Konyaks",
    description:
      "The home district of the Konyak Nagas, former headhunters whose elders still wear facial tattoos.",
    wiki: "Mon, Nagaland",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit Longwa village, which straddles the Myanmar border",
      "Meet the Angh, the hereditary chief",
      "Attend the Aoleang festival in April",
    ],
    food: ["Smoked meat", "Rice beer"],
    stay: "Homestays in Mon and Longwa.",
    tip: "An Inner Line Permit is required. Hire a local guide and ask before photographing people.",
    history:
      "The Konyak practised headhunting until it was abandoned in the mid-20th century, as Christianity spread through the region.",
    culture: "The chief's house in Longwa is said to sit half in India and half in Myanmar.",
  },
  {
    id: "mokokchung",
    name: "Mokokchung",
    stateId: "nagaland",
    categories: ["city", "heritage"],
    gem: "village",
    tagline: "Heartland of the Ao Nagas",
    description:
      "A hill town and the cultural centre of the Ao Naga people, with old villages on the ridges around it.",
    wiki: "Mokokchung",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit Ungma, one of the oldest Ao villages",
      "See the Moatsu festival in early May",
      "Walk the town's ridge-top streets",
    ],
    food: ["Pork with axone", "Anishi (fermented taro leaves)"],
    stay: "Hotels and homestays.",
    tip: "An Inner Line Permit is required.",
    history: "The Ao were among the first Naga tribes to adopt Christianity, in the 1870s.",
    culture: "Moatsu celebrates the end of sowing with songs, dances and feasting.",
  },

  // Manipur
  {
    id: "kangla-fort",
    name: "Kangla Fort",
    stateId: "manipur",
    categories: ["heritage", "city"],
    tagline: "The ancient seat of Manipur's kings",
    description: "A walled palace ground at the heart of Imphal, sacred to the Meitei people.",
    wiki: "Kangla Fort",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Kangla Sha dragon-lion statues",
      "Walk the moats and gardens",
      "Visit the museum",
    ],
    food: ["Eromba", "Chak-hao kheer (black rice pudding)"],
    stay: "Hotels in Imphal.",
    tip: "Check local travel advisories before visiting Manipur.",
    history:
      "Kangla was the seat of Meitei kings for centuries. After the Anglo-Manipur War of 1891 it became a British base, and it was handed back to the people of Manipur in 2004.",
    culture:
      "The Meitei hold the site sacred and perform rituals here. The traditional Manipuri game of polo, sagol kangjei, is played nearby.",
  },
  {
    id: "ima-keithel",
    name: "Ima Keithel",
    stateId: "manipur",
    categories: ["city"],
    tagline: "The mothers' market",
    description:
      "One of the largest markets in Asia run entirely by women, in the centre of Imphal.",
    wiki: "Ima Keithel",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the stalls of fish, vegetables and spices",
      "Shop for phanek wraps and handloom shawls",
      "Try street snacks at the edges of the market",
    ],
    food: ["Singju (salad)", "Kangshoi (vegetable stew)"],
    stay: "Hotels in Imphal.",
    tip: "Check local travel advisories before visiting Manipur.",
    history:
      "The market dates back to the 16th century. The women traders have a long history of protest, including the Nupi Lan women's uprisings of 1904 and 1939.",
    culture:
      "Only married women may hold a stall, and they run the market through their own associations.",
  },
  {
    id: "moirang",
    name: "Moirang",
    stateId: "manipur",
    categories: ["heritage"],
    gem: "history",
    tagline: "Where the INA raised the tricolour",
    description:
      "A small town near Loktak lake, where the Indian National Army first raised India's flag on Indian soil.",
    wiki: "Moirang",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the INA Memorial museum",
      "See the Lai Haraoba festival in summer",
      "Continue to Loktak lake and Keibul Lamjao",
    ],
    food: ["Ngari (fermented fish) chutney", "Loktak fish"],
    stay: "Imphal or lodges at Loktak.",
    tip: "Check local travel advisories before visiting Manipur.",
    history:
      "On 14 April 1944 the Indian National Army of Subhas Chandra Bose hoisted the national flag at Moirang.",
    culture:
      "Moirang is the setting of the epic love story of Khamba and Thoibi, and of the Lai Haraoba festival to its deity Thangjing.",
  },

  // Mizoram
  {
    id: "aizawl",
    name: "Aizawl",
    stateId: "mizoram",
    categories: ["city", "mountain"],
    tagline: "A city on a ridge",
    description:
      "Mizoram's capital, whose houses cling to steep ridges, known for its orderly streets, churches and music.",
    wiki: "Aizawl",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Walk Bara Bazar",
      "Visit Solomon's Temple and the Mizoram State Museum",
      "See the Chapchar Kut festival in March",
    ],
    food: ["Bai (vegetable and pork stew)", "Sawhchiar (rice porridge)"],
    stay: "Hotels in central Aizawl.",
    tip: "An Inner Line Permit is required for Indian visitors.",
    history: "Aizawl began as a British fort in 1890. Mizoram became a state in 1987.",
    culture:
      "The Mizo code of tlawmngaihna, selfless service to others, is central to life here, and Cheraw, the bamboo dance, is performed at festivals.",
  },
  {
    id: "champhai",
    name: "Champhai",
    stateId: "mizoram",
    categories: ["mountain"],
    gem: "village",
    tagline: "The rice bowl on the Myanmar border",
    description: "A broad valley of paddy fields and vineyards near the border with Myanmar.",
    wiki: "Champhai",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See the paddy fields from the ridge",
      "Visit the border market at Zokhawthar",
      "See the Murlen National Park nearby",
    ],
    food: ["Mizo pork dishes", "Champhai grapes"],
    stay: "Hotels and homestays.",
    tip: "An Inner Line Permit is required.",
    history:
      "Champhai has long been a crossing point for trade and families between Mizoram and the Chin hills of Myanmar.",
    culture:
      "Rih Dil, a lake across the border in Myanmar, holds a special place in traditional Mizo beliefs about the afterlife.",
  },
  {
    id: "phawngpui",
    name: "Phawngpui (Blue Mountain)",
    stateId: "mizoram",
    categories: ["mountain", "wildlife", "adventure"],
    gem: "nature",
    tagline: "Mizoram's highest peak",
    description:
      "A national park around the state's highest mountain, with orchids, rhododendrons and steep cliffs.",
    wiki: "Phawngpui",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Trek to the summit",
      "Look for the hoolock gibbon and rare birds",
      "See the orchids and rhododendrons in spring",
    ],
    food: ["Mizo rice and pork"],
    stay: "Forest rest house at Sangau.",
    tip: "An Inner Line Permit is required.",
    history: "The area became a national park in 1992.",
    culture: "Traditionally, Mizos believed the mountain was home to spirits.",
  },

  // Tripura
  {
    id: "neermahal",
    name: "Neermahal",
    stateId: "tripura",
    categories: ["heritage"],
    tagline: "A royal water palace",
    description:
      "A palace in the middle of Rudrasagar lake, built as a summer retreat for the Manikya kings.",
    wiki: "Neermahal",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Take a boat across Rudrasagar lake",
      "Explore the palace halls and gardens",
      "Watch the boat races at the Neermahal Water Festival",
    ],
    food: ["Mui borok (fermented fish dish)", "Chakhwi (bamboo-shoot stew)"],
    stay: "Melaghar or Agartala.",
    history:
      "Maharaja Bir Bikram Kishore Manikya built Neermahal between 1930 and 1938. It is the largest of the few water palaces in India.",
    culture:
      "Every year boat races and cultural performances are held on the lake during the Neermahal Water Festival.",
  },
  {
    id: "tripura-sundari",
    name: "Tripura Sundari Temple",
    stateId: "tripura",
    categories: ["spiritual"],
    tagline: "The goddess who gave Tripura its name",
    description:
      "A Shakti Peetha on a small hill at Udaipur, Tripura, shaped like the back of a tortoise.",
    wiki: "Tripura Sundari Temple",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the temple and its lake of turtles",
      "See the Diwali fair at the temple",
      "Taste the peda offered as prasad",
    ],
    food: ["Temple peda", "Bengali-style fish curry"],
    stay: "Udaipur (Tripura) or Agartala.",
    history: "Maharaja Dhanya Manikya built the temple in 1501.",
    culture: "The temple is one of the Shakti Peethas, and a large fair is held here at Diwali.",
  },
  {
    id: "jampui-hills",
    name: "Jampui Hills",
    stateId: "tripura",
    categories: ["mountain"],
    gem: "village",
    tagline: "Orange orchards in eternal spring",
    description:
      "A ridge of villages and orange orchards on the Mizoram border, with views over Bangladesh and Mizoram.",
    wiki: "Jampui Hills",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit during the Orange Festival in November",
      "Watch sunrise from Betlingshib peak",
      "Stay in a Mizo village homestay",
    ],
    food: ["Fresh oranges", "Mizo-style pork"],
    stay: "Homestays and the tourist lodge at Vanghmun.",
    history: "The hills have long been settled by Mizo and Reang communities.",
    culture:
      "Most villagers are Mizo Christians, and church choirs and village feasts mark the orange harvest.",
  },
];
