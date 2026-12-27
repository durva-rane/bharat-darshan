import type { Destination } from "../types";

/** South India and the island territories. */
export const southPlaces: Destination[] = [
  // Karnataka
  {
    id: "bengaluru",
    name: "Bengaluru",
    stateId: "karnataka",
    categories: ["city"],
    tagline: "Garden city, tech capital, coffee town",
    description:
      "India's technology capital, with old gardens, a Tipu-era fort and palace, and a cafe culture built on filter coffee and dosas.",
    wiki: "Bengaluru",
    seasons: ["winter", "spring", "monsoon", "summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Walk through Lalbagh Botanical Garden and its glasshouse",
      "Visit Tipu Sultan's Summer Palace",
      "Eat breakfast at a classic darshini or MTR",
      "Explore the markets around KR Market and Chickpet",
    ],
    food: ["Masala dosa", "Filter coffee", "Bisi bele bath"],
    stay: "Hotels around MG Road, Indiranagar or Malleshwaram.",
    history:
      "The chieftain Kempe Gowda founded Bengaluru in 1537 with a mud fort. Hyder Ali and Tipu Sultan laid out Lalbagh, and the British built a large cantonment. After Independence, research institutes and later software firms made it India's Silicon Valley.",
    culture:
      "The ancient Karaga festival, led by the Thigala community, winds through the old city by night. Kannada, Tamil, Telugu, Urdu and English are all heard on its streets.",
  },
  {
    id: "badami",
    name: "Badami",
    stateId: "karnataka",
    categories: ["heritage", "adventure"],
    tagline: "Red sandstone caves of the Chalukyas",
    description:
      "Four cave temples cut into red cliffs above a green lake, in the old Chalukya capital of Vatapi.",
    wiki: "Badami cave temples",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Climb through the four cave temples",
      "See the 18-armed dancing Shiva in Cave 1",
      "Walk around Agastya lake to the Bhutanatha temples",
      "Go rock climbing on the sandstone cliffs",
    ],
    food: ["Jolada rotti (jowar flatbread)", "Ennegai (stuffed brinjal)"],
    stay: "Hotels in Badami, a good base for Aihole and Pattadakal.",
    heritage: {
      kind: "temple",
      era: "6th century",
      history:
        "Badami, then called Vatapi, was the capital of the Early Chalukyas from the 6th century. The Pallava king Narasimhavarman I captured it in 642.",
      architecture:
        "Three Hindu caves and one Jain cave have pillared halls and carved panels of Vishnu, Shiva and the Jain Tirthankaras.",
      facts: [
        "Cave 3 has an inscription dated 578 CE.",
        "The nearby Aihole has more than 100 early temples.",
        "Hindu and Jain caves were cut side by side.",
      ],
    },
  },
  {
    id: "pattadakal",
    name: "Pattadakal",
    stateId: "karnataka",
    categories: ["heritage"],
    tagline: "Where northern and southern temple styles meet",
    description:
      "A riverside group of Chalukya temples where the North Indian Nagara and South Indian Dravida styles stand side by side.",
    wiki: "Pattadakal",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Virupaksha temple",
      "Compare the curved Nagara and stepped Dravida towers",
      "Attend the Pattadakal Dance Festival",
    ],
    food: ["Jolada rotti meal", "Girmit"],
    stay: "Badami, about 20 km away.",
    heritage: {
      kind: "temple",
      unesco: 1987,
      era: "7th–8th century",
      history:
        "Pattadakal was where the Chalukya kings were crowned. Queen Lokamahadevi built the Virupaksha temple around 740 to celebrate her husband Vikramaditya II's victory over the Pallavas.",
      architecture:
        "Ten major temples show both Nagara and Dravida designs. The Virupaksha temple was modelled on the Kailasanatha temple at Kanchipuram.",
      facts: [
        "Its friezes tell stories from the Ramayana, Mahabharata and Panchatantra.",
        "The Virupaksha temple is still in worship.",
        "A Jain temple of the Rashtrakuta period stands nearby.",
      ],
    },
  },
  {
    id: "belur",
    name: "Belur",
    stateId: "karnataka",
    categories: ["heritage", "spiritual"],
    tagline: "The Hoysalas' masterpiece in soapstone",
    description:
      "The Chennakeshava temple, carved in soft soapstone in such detail that its bracket figures look like jewellery.",
    wiki: "Chennakeshava Temple, Belur",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the madanika bracket figures",
      "Hire a guide to read the carved friezes",
      "Visit the Hoysaleswara temple at Halebidu nearby",
    ],
    food: ["Akki rotti", "Mysore pak"],
    stay: "Hassan or Chikkamagaluru.",
    heritage: {
      kind: "temple",
      unesco: 2023,
      era: "12th century",
      history:
        "King Vishnuvardhana of the Hoysala dynasty began the temple in 1117. It is said to have taken over a century to complete.",
      architecture:
        "The star-shaped plan stands on a raised platform. Its walls are carved with elephants, horses and stories from the epics, and its ceilings and pillars inside are as finely worked.",
      facts: [
        "It is part of the UNESCO site Sacred Ensembles of the Hoysalas.",
        "The temple has been in worship for 900 years.",
        "Several of the sculptors signed their work.",
      ],
    },
  },

  // Kerala
  {
    id: "periyar",
    name: "Periyar (Thekkady)",
    stateId: "kerala",
    categories: ["wildlife", "mountain"],
    tagline: "Elephants by the lake in spice country",
    description:
      "A tiger reserve around a lake in the Western Ghats, surrounded by cardamom, pepper and tea estates.",
    wiki: "Periyar National Park",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Take a boat on Periyar lake",
      "Go bamboo rafting or on a guided nature walk",
      "Tour a spice plantation",
      "Watch a Kalaripayattu show",
    ],
    food: ["Kerala sadya", "Cardamom tea", "Appam with stew"],
    stay: "Resorts and homestays in Kumily.",
    history:
      "The lake formed when the Mullaperiyar Dam was completed in 1895. The forest became a tiger reserve in 1978.",
    culture:
      "Many guides once poached in the forest. Community eco-tourism programmes turned them into protectors.",
  },
  {
    id: "wayanad",
    name: "Wayanad",
    stateId: "kerala",
    categories: ["mountain", "wildlife", "heritage"],
    tagline: "Highland forests, coffee and Stone Age carvings",
    description:
      "A plateau district of coffee estates, waterfalls and wildlife sanctuaries, with some of India's oldest rock engravings.",
    wiki: "Wayanad district",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 3,
    costLevel: 2,
    activities: [
      "Climb to the Edakkal Caves",
      "Trek Chembra Peak and its heart-shaped lake",
      "Take a safari in Wayanad Wildlife Sanctuary",
      "Stay on a coffee estate",
    ],
    food: ["Bamboo rice payasam", "Wayanad coffee"],
    stay: "Plantation homestays and resorts around Kalpetta and Vythiri.",
    history:
      "The Edakkal Caves have engravings of human figures and symbols from the Neolithic period. Pazhassi Raja fought the British from these forests in the early 1800s.",
    culture:
      "Adivasi communities such as the Paniya, Kurichiya and Kattunayakan form a large part of the population, and many of their festivals and farming traditions are their own.",
  },
  {
    id: "thrissur",
    name: "Thrissur",
    stateId: "kerala",
    categories: ["city", "spiritual"],
    tagline: "Kerala's cultural capital",
    description:
      "A temple town around the Vadakkunnathan temple, home to the most spectacular festival in Kerala.",
    wiki: "Thrissur",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "See Thrissur Pooram in April–May",
      "Visit the Kerala Kalamandalam arts school",
      "See the elephants at Punnathur Kotta",
      "Watch a Kathakali or Koodiyattam performance",
    ],
    food: ["Kerala sadya", "Banana chips"],
    stay: "Hotels around Swaraj Round.",
    history:
      "Raja Rama Varma, known as Sakthan Thampuran, started Thrissur Pooram in the late 18th century, bringing together temples from around the city.",
    culture:
      "At Pooram, rows of caparisoned elephants face each other while hundreds of drummers play, and the festival ends with fireworks.",
  },

  // Tamil Nadu
  {
    id: "chennai",
    name: "Chennai",
    stateId: "tamil-nadu",
    categories: ["city", "beach", "heritage"],
    tagline: "Temples, Carnatic music and the Marina",
    description:
      "Tamil Nadu's capital, where a British fort, old Tamil temple neighbourhoods and one of the world's longest urban beaches meet.",
    wiki: "Chennai",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Walk the Marina at dawn",
      "Visit the Kapaleeshwarar temple in Mylapore",
      "See Fort St George and its museum",
      "Attend a concert during the December Music Season",
    ],
    food: ["Idli with sambar", "Filter coffee", "Chettinad chicken"],
    stay: "Hotels in Egmore, T. Nagar or along the East Coast Road.",
    history:
      "The English East India Company built Fort St George here in 1644, and Madras grew around it. The city was renamed Chennai in 1996.",
    culture:
      "Every December the city hosts the Music Season, with thousands of Carnatic music and Bharatanatyam performances in its sabhas.",
  },
  {
    id: "rameswaram",
    name: "Rameswaram",
    stateId: "tamil-nadu",
    categories: ["spiritual", "beach"],
    tagline: "An island temple with the longest corridors",
    description:
      "An island pilgrim town connected to the mainland by the Pamban bridge, at the start of the shoals toward Sri Lanka.",
    wiki: "Ramanathaswamy Temple",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Walk the pillared corridors of the Ramanathaswamy temple",
      "Bathe in the temple's 22 wells",
      "Visit Dhanushkodi, the ghost town at land's end",
      "See the APJ Abdul Kalam memorial",
    ],
    food: ["Fresh seafood", "Temple prasadam"],
    stay: "Hotels near the temple.",
    history:
      "Tradition says Rama worshipped Shiva here before crossing to Lanka. The temple is one of the twelve Jyotirlingas and a Char Dham shrine. A cyclone in 1964 destroyed Dhanushkodi.",
    culture:
      "Pilgrims bathe at each of the temple's wells in turn. Former President APJ Abdul Kalam grew up in the town.",
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari",
    stateId: "tamil-nadu",
    categories: ["beach", "spiritual"],
    tagline: "Land's end where three seas meet",
    description:
      "The southern tip of mainland India, where the Arabian Sea, the Bay of Bengal and the Indian Ocean meet.",
    wiki: "Kanyakumari",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Watch sunrise over the sea",
      "Take the ferry to the Vivekananda Rock Memorial",
      "See the Thiruvalluvar statue",
      "Visit the Kumari Amman temple",
    ],
    food: ["Fish curry with rice", "Banana chips"],
    stay: "Hotels near the waterfront.",
    history:
      "Swami Vivekananda meditated on the offshore rock in 1892, and a memorial was built there in 1970. The 133-foot statue of the poet Thiruvalluvar was unveiled in 2000.",
    culture:
      "The town is named after the virgin goddess Kanya Kumari, whose temple stands at the shore.",
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    stateId: "tamil-nadu",
    categories: ["mountain"],
    tagline: "The princess of hill stations",
    description:
      "A hill station in the Palani hills, built around a star-shaped lake and surrounded by forests and cliffs.",
    wiki: "Kodaikanal",
    seasons: ["spring", "summer", "winter"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Row or cycle around Kodai lake",
      "Walk Coaker's Walk above the clouds",
      "Visit Pillar Rocks and Bryant Park",
    ],
    food: ["Homemade chocolate", "Kodai plums and pears"],
    stay: "Cottages and hotels around the lake.",
    history:
      "American missionaries and British officials founded the hill station in 1845 as an escape from the heat of the plains.",
    culture:
      "The hills are home to the kurinji, a shrub that flowers once every twelve years and turns the slopes blue.",
  },
  {
    id: "auroville",
    name: "Auroville",
    stateId: "tamil-nadu",
    categories: ["spiritual"],
    gem: "village",
    tagline: "An experimental township",
    description:
      "An international community in the countryside north of Puducherry, built around the golden Matrimandir.",
    wiki: "Auroville",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "See the Matrimandir from the viewing point",
      "Visit the craft and organic food shops",
      "Volunteer on a farm or reforestation project",
    ],
    food: ["Organic cafe food", "Bakery bread"],
    stay: "Guesthouses in Auroville or Puducherry.",
    tip: "Entry to the Matrimandir's inner chamber needs a booking made in person.",
    history:
      "Mirra Alfassa, known as the Mother and a collaborator of Sri Aurobindo, founded Auroville in 1968. People from 124 countries brought soil to the inauguration.",
    culture:
      "Residents from dozens of countries live and work here. The community has replanted forest on what was once barren land.",
  },

  // Andhra Pradesh
  {
    id: "visakhapatnam",
    name: "Visakhapatnam",
    stateId: "andhra-pradesh",
    categories: ["city", "beach"],
    tagline: "City of destiny on the Bay of Bengal",
    description:
      "A port city and naval base between green hills and the sea, and the gateway to the Araku valley.",
    wiki: "Visakhapatnam",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Tour the INS Kursura submarine museum",
      "Ride up to Kailasagiri hill",
      "Visit the Simhachalam temple",
      "Drive the coastal road to Bheemunipatnam",
    ],
    food: ["Bongulo chicken (bamboo chicken)", "Andhra fish curry"],
    stay: "Hotels along the beach road.",
    history:
      "Buddhist monasteries such as Thotlakonda and Bavikonda flourished on the hills here over 2,000 years ago. Today the city is headquarters of the Indian Navy's Eastern Naval Command.",
    culture:
      "Telugu is the main language. The Simhachalam temple's Chandanotsavam festival is a highlight: once a year, the deity's sandalwood covering is removed.",
  },
  {
    id: "lepakshi",
    name: "Lepakshi",
    stateId: "andhra-pradesh",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "A hanging pillar and a giant Nandi",
    description:
      "A Vijayanagara-era temple famous for its painted ceilings, its hanging pillar and one of the largest monolithic Nandi bulls in India.",
    wiki: "Veerabhadra Temple, Lepakshi",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Slide a cloth under the hanging pillar",
      "See the ceiling frescoes of the epics",
      "Visit the giant Nandi and the serpent lingam",
    ],
    food: ["Andhra meals", "Ragi sangati"],
    stay: "Day trip from Bengaluru, about 120 km away.",
    heritage: {
      kind: "temple",
      era: "16th century",
      dynasty: "vijayanagara",
      history:
        "The brothers Virupanna and Viranna, governors under the Vijayanagara Empire, built the Veerabhadra temple in the 1530s.",
      architecture:
        "The temple has an unfinished marriage hall, a seven-hooded serpent over a lingam carved from one rock, and some of the finest Vijayanagara murals to survive.",
      facts: [
        "One pillar of the dance hall does not quite touch the ground.",
        "In legend, Rama called out 'le pakshi' (rise, bird) to the wounded bird Jatayu here.",
        "The Lepakshi sari design takes its patterns from the frescoes.",
      ],
    },
  },
  {
    id: "amaravati-stupa",
    name: "Amaravati Stupa",
    stateId: "andhra-pradesh",
    categories: ["heritage", "spiritual"],
    gem: "history",
    tagline: "A great Buddhist stupa on the Krishna",
    description:
      "The remains of one of the largest stupas in ancient India, whose marble carvings shaped Buddhist art across Asia.",
    wiki: "Amaravati Stupa",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the base of the great stupa",
      "See the carved panels in the archaeological museum",
      "Visit the Amareswara temple on the riverbank",
    ],
    food: ["Guntur chilli dishes", "Pesarattu"],
    stay: "Vijayawada or Guntur.",
    heritage: {
      kind: "archaeological",
      era: "3rd century BCE – 3rd century CE",
      dynasty: "satavahana",
      history:
        "The stupa grew over centuries and reached its height under the Satavahanas. Much of it was dug up in the 19th century, and many of its marbles are now in the British Museum and the Government Museum, Chennai.",
      architecture:
        "Limestone panels carved in the Amaravati style show lively crowds, the Buddha's life and the stupa itself.",
      facts: [
        "The Dalai Lama held a Kalachakra initiation here in 2006.",
        "Amaravati art influenced sculpture in Sri Lanka and Southeast Asia.",
        "The nearby Dharanikota was an ancient capital.",
      ],
    },
  },
  {
    id: "borra-caves",
    name: "Borra Caves",
    stateId: "andhra-pradesh",
    categories: ["adventure"],
    gem: "nature",
    tagline: "Limestone caves in the Eastern Ghats",
    description:
      "Deep limestone caves with stalactites and stalagmites in the Ananthagiri hills, near the Araku valley.",
    wiki: "Borra Caves",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk through the lit cave chambers",
      "Take the scenic train from Visakhapatnam",
      "Combine with coffee estates in Araku",
    ],
    food: ["Bongulo chicken", "Araku coffee"],
    stay: "Araku valley.",
    history:
      "The caves are usually said to have been recorded by the geologist William King in 1807. Stone tools found inside show that people used them tens of thousands of years ago.",
    culture:
      "Local tribal people believe a Shiva lingam formation in the caves protects their cattle.",
  },

  // Telangana
  {
    id: "golconda-fort",
    name: "Golconda Fort",
    stateId: "telangana",
    categories: ["heritage", "city"],
    tagline: "The diamond fort of the Qutb Shahis",
    description:
      "A fortress on a granite hill on the edge of Hyderabad, once the centre of the world's diamond trade.",
    wiki: "Golconda Fort",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Test the clap at the Fateh Darwaza that echoes to the top",
      "Climb to the Bala Hisar pavilion at sunset",
      "Watch the sound and light show",
    ],
    food: ["Hyderabadi biryani", "Haleem in Ramzan"],
    stay: "Hyderabad.",
    heritage: {
      kind: "fort",
      era: "16th–17th century",
      dynasty: "qutb-shahi",
      history:
        "A mud fort built under the Kakatiyas was expanded into the capital of the Qutb Shahi sultans from 1518. Aurangzeb took it in 1687 after a siege of about eight months.",
      architecture:
        "Three lines of walls, eight gates and a clever acoustic design let guards at the gate signal the citadel. Clay pipes carried water up the hill.",
      facts: [
        "Diamonds from the Kollur mines, possibly including the Koh-i-Noor, were traded here.",
        "The fort is said to have a secret tunnel to the Charminar.",
        "Its name means 'shepherd's hill' in Telugu.",
      ],
    },
  },
  {
    id: "qutb-shahi-tombs",
    name: "Qutb Shahi Tombs",
    stateId: "telangana",
    categories: ["heritage"],
    tagline: "Domed tombs of Golconda's sultans",
    description:
      "A garden of domed tombs, mosques and a stepwell where seven Qutb Shahi kings and their families are buried.",
    wiki: "Qutb Shahi tombs",
    seasons: ["winter", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk among the domed tombs",
      "See the restored Great Stepwell",
      "Combine with Golconda Fort",
    ],
    food: ["Irani chai with Osmania biscuits", "Hyderabadi biryani"],
    stay: "Hyderabad.",
    heritage: {
      kind: "monument",
      era: "16th–17th century",
      dynasty: "qutb-shahi",
      history:
        "The Qutb Shahi kings built their tombs near Golconda. The Aga Khan Trust for Culture has led a large restoration since 2013.",
      architecture:
        "Onion domes rest on square bases with arched galleries, blending Persian, Pathan and Deccani styles.",
      facts: [
        "It is one of the largest royal necropolises in the world.",
        "The tombs were once covered in glazed tiles.",
        "Muhammad Quli Qutb Shah, founder of Hyderabad, is buried here.",
      ],
    },
  },
  {
    id: "warangal-fort",
    name: "Warangal Fort",
    stateId: "telangana",
    categories: ["heritage"],
    tagline: "The Kakatiya capital and its stone gateways",
    description:
      "Rings of walls around the ruins of the Kakatiya capital, with four great stone gateways.",
    wiki: "Warangal Fort",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Kakatiya Kala Thoranam gateways",
      "Visit the Thousand Pillar Temple at Hanamkonda",
      "Continue to the Ramappa temple",
    ],
    food: ["Sarva pindi", "Telangana thali"],
    stay: "Warangal or Hanamkonda.",
    heritage: {
      kind: "fort",
      era: "13th century",
      dynasty: "kakatiya",
      history:
        "The Kakatiya kings, especially Ganapati Deva and Queen Rudrama Devi, built the fort in the 13th century. It was taken by the Delhi Sultanate in 1323.",
      architecture:
        "Three concentric walls of stone and earth surround the ruins. The four torana gateways carved from single blocks of stone are the fort's highlight.",
      facts: [
        "The Kakatiya torana appears on Telangana's state emblem.",
        "Rudrama Devi was one of the few women to rule in medieval India.",
        "Marco Polo praised the Kakatiya kingdom.",
      ],
    },
  },

  // Puducherry
  {
    id: "karaikal",
    name: "Karaikal",
    stateId: "puducherry",
    categories: ["spiritual", "beach"],
    gem: "history",
    tagline: "A former French enclave of temples",
    description:
      "A quiet coastal town of Puducherry in the Kaveri delta, known for its temples and festivals.",
    wiki: "Karaikal",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the Karaikal Ammaiyar temple",
      "See the Saturn temple at Thirunallar",
      "Walk the beach at sunset",
    ],
    food: ["Fish curry", "Mangoes during the Mangani festival"],
    stay: "Karaikal or Nagapattinam.",
    history:
      "Karaikal was a French settlement from the 18th century until it joined India in 1954.",
    culture:
      "At the Mangani festival, devotees throw mangoes in honour of the poet-saint Karaikal Ammaiyar, one of the earliest Tamil Shaiva poets.",
  },
  {
    id: "mahe",
    name: "Mahé",
    stateId: "puducherry",
    categories: ["beach"],
    gem: "village",
    tagline: "A tiny French enclave on the Malabar coast",
    description:
      "A small riverside town of Puducherry surrounded by Kerala, with French-era buildings and a gentle pace.",
    wiki: "Mahé, India",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the riverside boulevard",
      "Visit St Teresa's Church",
      "Combine with Kannur and Thalassery in Kerala",
    ],
    food: ["Malabar biryani", "Thalassery snacks"],
    stay: "Hotels in Mahé or Thalassery.",
    history:
      "The French East India Company took Mahé in the 1720s. It joined India in 1954 with the other French settlements.",
    culture:
      "Malayalam is spoken here. The Feast of St Teresa every October draws pilgrims from across Kerala.",
  },

  // Lakshadweep
  {
    id: "kavaratti",
    name: "Kavaratti",
    stateId: "lakshadweep",
    categories: ["beach", "adventure"],
    tagline: "The island capital and its lagoon",
    description:
      "Lakshadweep's capital, a coral island with a turquoise lagoon, white beaches and old mosques.",
    wiki: "Kavaratti",
    seasons: ["winter", "spring"],
    idealDays: 3,
    costLevel: 3,
    activities: [
      "Snorkel and dive in the lagoon",
      "Visit the Ujra mosque and its carved ceiling",
      "Go kayaking and see the marine aquarium",
    ],
    food: ["Tuna curry", "Kilanji (rice pancake)"],
    stay: "Government and private resorts; packages via Lakshadweep tourism.",
    tip: "An entry permit is mandatory for visitors.",
    history:
      "The islands were converted to Islam, according to tradition by the saint Ubaidullah in the 7th century. Kavaratti became the capital in 1964.",
    culture:
      "Islanders speak Malayalam (and Mahl on Minicoy). Fishing, coir work and tuna drying shape daily life.",
  },
  {
    id: "bangaram",
    name: "Bangaram",
    stateId: "lakshadweep",
    categories: ["beach", "adventure"],
    gem: "nature",
    tagline: "A teardrop island in a coral lagoon",
    description:
      "A small island in Lakshadweep surrounded by a lagoon of coral reefs, sandbanks and clear water.",
    wiki: "Bangaram Atoll",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 3,
    activities: [
      "Snorkel the reef",
      "Walk to the sandbanks at low tide",
      "Watch for turtles and reef fish",
    ],
    food: ["Grilled fish", "Coconut dishes"],
    stay: "The island resort; visits are arranged through packages.",
    tip: "An entry permit is mandatory for visitors.",
    history:
      "The island has no permanent village. Visitors stay at a small resort, and boats come across from Agatti.",
    culture: "Fishing families from nearby islands work the lagoon and the resort.",
  },

  // Andaman and Nicobar Islands
  {
    id: "cellular-jail",
    name: "Cellular Jail",
    stateId: "andaman-nicobar",
    categories: ["heritage", "city"],
    tagline: "Kala Pani, the jail of freedom fighters",
    description:
      "A colonial prison in Port Blair built in a star of seven wings, now a national memorial to freedom fighters.",
    wiki: "Cellular Jail",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Walk the remaining wings and the cell of V. D. Savarkar",
      "Watch the evening light and sound show",
      "Visit the museum of the freedom struggle",
    ],
    food: ["Grilled seafood", "Fish curry"],
    stay: "Hotels in Port Blair (Sri Vijaya Puram).",
    history:
      "The British built the jail between 1896 and 1906 to isolate political prisoners from India, who called the islands Kala Pani, the black waters. It was declared a national memorial in 1979.",
    culture:
      "The light and sound show tells the story of prisoners who were held here, and many families from mainland India visit to remember them.",
  },
  {
    id: "baratang-island",
    name: "Baratang Island",
    stateId: "andaman-nicobar",
    categories: ["adventure", "wildlife"],
    gem: "nature",
    tagline: "Mangrove creeks, limestone caves and mud volcanoes",
    description:
      "An island north of Port Blair reached through forest, with boat trips through mangroves to limestone caves.",
    wiki: "Baratang Island",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Take a boat through the mangrove creeks",
      "Walk to the limestone caves",
      "See India's only active mud volcanoes",
    ],
    food: ["Coconut fish curry", "Fresh fruit"],
    stay: "Day trip from Port Blair.",
    tip: "The road passes through the Jarawa reserve: stopping, photography and contact are strictly forbidden.",
    history:
      "The road to Baratang, the Andaman Trunk Road, was built in the 1970s through the forest home of the Jarawa people.",
    culture:
      "The Jarawa are one of the islands' Indigenous peoples. The law protects their land and their choice to live apart from outsiders.",
  },
  {
    id: "neil-island",
    name: "Neil Island (Shaheed Dweep)",
    stateId: "andaman-nicobar",
    categories: ["beach"],
    tagline: "A slow island of coral beaches",
    description:
      "A small, flat island of farms and beaches, quieter than Havelock, with a natural rock bridge on the shore.",
    wiki: "Neil Island",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "See the natural rock bridge at low tide",
      "Snorkel at Bharatpur beach",
      "Cycle between the beaches and villages",
    ],
    food: ["Fresh seafood", "Banana and coconut from local farms"],
    stay: "Beach huts and resorts.",
    history:
      "The island was settled by families from Bengal after Independence. It was renamed Shaheed Dweep in 2018.",
    culture:
      "Bengali is widely spoken, and many islanders farm vegetables that are shipped to Port Blair.",
  },
];
