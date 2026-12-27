import type { Destination } from "../types";

export const northPlaces: Destination[] = [
  // Delhi
  {
    id: "chandni-chowk",
    name: "Chandni Chowk",
    stateId: "delhi",
    categories: ["city", "heritage"],
    tagline: "Old Delhi's lanes of spice, silver and street food",
    description:
      "The main street of Shahjahanabad, the walled city built by Shah Jahan, still runs from the Red Fort into a maze of bazaars, havelis and food stalls.",
    wiki: "Chandni Chowk",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Climb a minaret of the Jama Masjid for views over Old Delhi",
      "Walk Khari Baoli, Asia's largest wholesale spice market",
      "Eat parathas in Paranthe Wali Gali",
      "Ride a cycle rickshaw through Kinari Bazaar",
    ],
    food: ["Paranthas from Paranthe Wali Gali", "Jalebi", "Daulat ki chaat in winter"],
    stay: "Stay in Central Delhi or a restored haveli near the walled city.",
    tip: "Go early in the morning, before the lanes fill up, and take the metro to Chandni Chowk station.",
    history:
      "Laid out in the 1650s by Shah Jahan's daughter Jahanara, the avenue once had a canal running down its centre that reflected the moonlight, which may have given it its name. It has been Delhi's great market for over 350 years.",
    culture:
      "Temples, mosques, a church and the Sikh Gurdwara Sis Ganj Sahib stand within a short walk of each other, and family-run shops here have passed recipes and trades down for generations.",
  },
  {
    id: "lotus-temple",
    name: "Lotus Temple",
    stateId: "delhi",
    categories: ["spiritual", "city"],
    tagline: "A marble lotus open to every faith",
    description:
      "A Bahá'í House of Worship shaped as a half-open lotus of 27 marble petals, where people of any religion may sit in silence.",
    wiki: "Lotus Temple",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Sit in the silent prayer hall",
      "Walk the gardens and reflecting pools",
      "Combine with the nearby Kalkaji temple and ISKCON temple",
    ],
    food: ["Chole bhature", "Delhi chaat"],
    stay: "South Delhi neighbourhoods such as Nehru Place or Greater Kailash.",
    tip: "Closed on Mondays. Photography is not allowed inside the hall.",
    history:
      "Designed by the Iranian-born architect Fariborz Sahba and opened in 1986, it has become one of the most visited buildings in the world.",
    culture:
      "There are no idols, sermons or rituals: short readings from many scriptures are followed by silence, reflecting the Bahá'í belief in the unity of religions.",
  },

  // Haryana
  {
    id: "pinjore-gardens",
    name: "Pinjore Gardens",
    stateId: "haryana",
    categories: ["heritage"],
    tagline: "Terraced Mughal gardens below the Shivaliks",
    description:
      "Seven descending terraces of fountains, water channels and pavilions laid out in the Mughal char bagh style near Chandigarh.",
    wiki: "Pinjore Gardens",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the terraces from the Sheesh Mahal down to the water channels",
      "See the fountains lit up in the evening",
      "Visit during the Pinjore Heritage Festival",
    ],
    food: ["Haryanvi kadhi pakora", "Bajra roti with white butter"],
    stay: "Panchkula or Chandigarh, a short drive away.",
    history:
      "The garden was built in the 17th century by Fidai Khan, a foster brother of Aurangzeb. It was later restored by the Maharajas of Patiala and is also called the Yadavindra Gardens after Maharaja Yadavindra Singh.",
    culture:
      "Local legend links the site to the Pandavas, who are said to have rested here during their exile.",
  },
  {
    id: "sultanpur-national-park",
    name: "Sultanpur National Park",
    stateId: "haryana",
    categories: ["wildlife"],
    gem: "nature",
    tagline: "A winter home for migratory birds near Delhi",
    description:
      "A shallow lake and wetland where tens of thousands of birds arrive each winter from Central Asia and Siberia.",
    wiki: "Sultanpur National Park",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the circuit around the lake at dawn",
      "Spot greater flamingos, bar-headed geese and sarus cranes",
      "Watch from the hides along the trail",
    ],
    food: ["Haryanvi thali", "Lassi"],
    stay: "Gurugram, about an hour away.",
    tip: "Bring binoculars and arrive at opening time. The park is closed on Tuesdays.",
    history:
      "The ornithologist Peter Jackson drew attention to the wetland's birdlife in the 1960s. It became a bird sanctuary in 1972, a national park in 1989 and a Ramsar wetland of international importance in 2021.",
    culture:
      "Farming villages surround the park, and birdwatching here is a winter weekend ritual for families from Delhi and Gurugram.",
  },
  {
    id: "panipat",
    name: "Panipat",
    stateId: "haryana",
    categories: ["heritage", "city"],
    tagline: "The battlefield that changed India three times",
    description:
      "A busy textile town on the Grand Trunk Road, where three of the most decisive battles in Indian history were fought.",
    wiki: "Panipat",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the Panipat Museum on the three battles",
      "See the Kala Amb memorial on the 1761 battlefield",
      "See Babur's Kabuli Bagh mosque",
      "Shop for handloom rugs and furnishings",
    ],
    food: ["Pachranga achaar", "Haryanvi kadhi"],
    stay: "Hotels in Panipat town or Karnal.",
    history:
      "In 1526 Babur defeated Ibrahim Lodi here and founded the Mughal Empire. In 1556 Akbar's army under Bairam Khan defeated Hemu. In 1761 Ahmad Shah Abdali defeated the Marathas in one of the bloodiest battles of the 18th century.",
    culture:
      "Today Panipat is known as the City of Weavers: it is one of the world's biggest centres for recycling textiles into blankets, rugs and yarn.",
  },
  {
    id: "rakhigarhi",
    name: "Rakhigarhi",
    stateId: "haryana",
    categories: ["heritage"],
    gem: "history",
    tagline: "One of the largest cities of the Harappan civilisation",
    description:
      "A quiet village in Hisar district sitting on the mounds of a Harappan city that was larger than Mohenjo-daro by some estimates.",
    wiki: "Rakhigarhi",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the excavated mounds",
      "See finds at the site museum",
      "Combine with Agroha and Hisar",
    ],
    food: ["Bajra khichdi", "Churma"],
    stay: "Hisar, about an hour away.",
    tip: "Facilities are basic. Check whether the museum is open before travelling.",
    history:
      "Excavations have found planned streets, drains, granaries, fire altars and a cemetery dating back to around 2600 BCE. A genome sequenced in 2019 from a woman buried here was the first from a Harappan city.",
    culture:
      "Villagers live directly on top of the ancient mounds, and many have helped archaeologists with the digs.",
  },

  // Punjab
  {
    id: "jallianwala-bagh",
    name: "Jallianwala Bagh",
    stateId: "punjab",
    categories: ["heritage", "city"],
    tagline: "A garden that became a turning point for freedom",
    description:
      "A walled garden a short walk from the Golden Temple, now a national memorial to those killed here in 1919.",
    wiki: "Jallianwala Bagh",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the bullet marks preserved in the walls",
      "Visit the Martyrs' Well and the memorial flame",
      "Watch the evening light and sound show",
      "Visit the Partition Museum in the Town Hall",
    ],
    food: ["Amritsari kulcha", "Lassi"],
    stay: "Hotels around the Golden Temple in Amritsar.",
    history:
      "On 13 April 1919, the day of Baisakhi, British troops under General Dyer opened fire without warning on a peaceful crowd trapped inside the walls. Hundreds were killed. The massacre turned many Indians, including Gandhi and Tagore, firmly against British rule.",
    culture:
      "Amritsar remembers the day every year on 13 April. Many visitors combine the memorial with the Golden Temple and the evening border ceremony at Attari–Wagah.",
  },
  {
    id: "anandpur-sahib",
    name: "Anandpur Sahib",
    stateId: "punjab",
    categories: ["spiritual", "heritage"],
    tagline: "Birthplace of the Khalsa",
    description:
      "A holy town in the Shivalik foothills where Guru Gobind Singh created the Khalsa, and the scene of the martial festival of Hola Mohalla.",
    wiki: "Anandpur Sahib",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit Takht Sri Kesgarh Sahib",
      "See the Virasat-e-Khalsa museum",
      "Watch Hola Mohalla in March",
      "Eat at the gurdwara langar",
    ],
    food: ["Langar dal and roti", "Kada prasad"],
    stay: "Gurdwara sarais and hotels in town.",
    tip: "Cover your head and remove your shoes inside gurdwaras.",
    history:
      "The town was founded in 1665 by the ninth Sikh Guru, Guru Tegh Bahadur. In 1699, on Baisakhi, Guru Gobind Singh initiated the first five members of the Khalsa here.",
    culture:
      "At Hola Mohalla, the day after Holi, Nihang Sikhs in blue robes display horsemanship, swordsmanship and gatka martial arts.",
  },
  {
    id: "patiala",
    name: "Patiala",
    stateId: "punjab",
    categories: ["city", "heritage"],
    tagline: "A royal city of forts, turbans and generous pegs",
    description:
      "The former capital of a princely state, known for its palaces and its own styles of salwar, turban and shoe.",
    wiki: "Patiala",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Explore Qila Mubarak at the heart of the old city",
      "See the Sheesh Mahal and its art collections",
      "Shop for Patiala salwars, parandis and juttis in Adalat Bazaar",
    ],
    food: ["Patiala-style kulfi", "Sarson da saag with makki di roti"],
    stay: "Hotels in Patiala city.",
    history:
      "Baba Ala Singh founded the city in 1763 around the Qila Mubarak. The Maharajas of Patiala became famous for their lavish courts, their patronage of cricket and their huge jewellery commissions.",
    culture:
      "The pleated Patiala salwar, the Patiala shahi pagri turban and the generous Patiala peg of whisky all take their names from the city.",
  },
  {
    id: "harike-wetland",
    name: "Harike Wetland",
    stateId: "punjab",
    categories: ["wildlife"],
    gem: "nature",
    tagline: "Where the Beas meets the Sutlej",
    description:
      "A large man-made wetland at the confluence of two rivers, alive with migratory ducks and geese in winter.",
    wiki: "Harike Wetland",
    seasons: ["winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Take a boat out among the migratory birds",
      "Look for the endangered Indus river dolphin",
      "Walk the embankments at sunrise",
    ],
    food: ["Makki di roti and sarson da saag", "Pinni"],
    stay: "Amritsar or Ferozepur.",
    history:
      "The wetland formed after the Harike barrage was built across the rivers in 1953. It was declared a Ramsar wetland of international importance in 1990.",
    culture:
      "Farming villages around the lake host winter bird festivals, and the barrage feeds canals that irrigate fields as far as Rajasthan.",
  },

  // Chandigarh
  {
    id: "rock-garden",
    name: "Rock Garden of Chandigarh",
    stateId: "chandigarh",
    categories: ["city"],
    tagline: "A kingdom built from the city's rubbish",
    description:
      "A walled garden of waterfalls, courtyards and thousands of figures made from broken tiles, bangles, plugs and demolition waste.",
    wiki: "Rock Garden of Chandigarh",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the winding passages and waterfalls",
      "See the armies of figures made from broken bangles and crockery",
      "Ride the swings in the final courtyard",
    ],
    food: ["Chole kulche", "Punjabi thali"],
    stay: "Hotels in Sectors 17, 22 and 35.",
    history:
      "Nek Chand, a road inspector, began building the garden in secret in 1957 on government land, using waste from the villages cleared to build Chandigarh. When it was discovered, the city chose to protect it, and it opened to the public in 1976.",
    culture:
      "The garden has become a symbol of recycling and outsider art, and it stands as a playful counterpoint to Le Corbusier's ordered modernist city.",
  },
  {
    id: "sukhna-lake",
    name: "Sukhna Lake",
    stateId: "chandigarh",
    categories: ["city"],
    tagline: "Chandigarh's evening promenade",
    description:
      "A reservoir at the foot of the Shivalik hills, where the whole city seems to come to walk, row and watch the sunset.",
    wiki: "Sukhna Lake",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Walk the promenade at sunset",
      "Take a paddle boat or rowing boat out",
      "Visit during the winter Chrysanthemum show nearby",
    ],
    food: ["Bhutta (roasted corn)", "Chandigarh street momos"],
    stay: "Hotels in central Chandigarh.",
    history:
      "Le Corbusier and the engineer P. L. Varma created the lake in 1958 by damming the Sukhna Choe stream. Le Corbusier wanted it kept free of motorboats as a place of quiet.",
    culture:
      "Early-morning walkers, laughter clubs and rowing clubs share the lakeside, and migratory birds arrive in winter.",
  },

  // Himachal Pradesh
  {
    id: "mcleod-ganj",
    name: "McLeod Ganj",
    stateId: "himachal-pradesh",
    categories: ["mountain", "spiritual"],
    tagline: "Little Lhasa, home of the Dalai Lama",
    description:
      "A hill town above Dharamshala that has been the centre of the Tibetan community in exile since 1960.",
    wiki: "McLeod Ganj",
    seasons: ["spring", "summer", "winter"],
    idealDays: 3,
    costLevel: 1,
    activities: [
      "Visit the Tsuglagkhang temple complex",
      "Trek to Triund ridge",
      "Visit the Library of Tibetan Works and Archives",
      "Take a Tibetan cooking class",
    ],
    food: ["Thukpa", "Momos", "Tingmo with curry"],
    stay: "Guesthouses in McLeod Ganj, Bhagsu and Dharamkot.",
    history:
      "Named after Donald McLeod, a British Lieutenant Governor of Punjab, the town was a British hill station until an earthquake in 1905. After the 14th Dalai Lama fled Tibet in 1959, he made it his home, and the Central Tibetan Administration is based here.",
    culture:
      "Prayer flags, monasteries, Tibetan schools and handicraft co-operatives keep Tibetan language, Buddhism and arts alive in exile.",
  },
  {
    id: "great-himalayan-national-park",
    name: "Great Himalayan National Park",
    stateId: "himachal-pradesh",
    categories: ["wildlife", "mountain", "adventure"],
    gem: "nature",
    tagline: "A UNESCO wilderness of alpine valleys",
    description:
      "Remote forests, meadows and glaciers in Kullu district, explored only on foot over several days.",
    wiki: "Great Himalayan National Park",
    seasons: ["spring", "summer"],
    idealDays: 4,
    costLevel: 2,
    activities: [
      "Trek the Tirthan or Sainj valleys",
      "Look for the western tragopan and Himalayan tahr",
      "Stay in village homestays at the park's edge",
    ],
    food: ["Siddu", "Trout from the Tirthan river"],
    stay: "Homestays in the Tirthan valley and Gushaini.",
    tip: "Hire a registered local guide and get permits at the park office in Shamshi.",
    history:
      "The park was created in 1984 and inscribed as a UNESCO World Heritage Site in 2014 for its outstanding biodiversity.",
    culture:
      "Villages in the buffer zone run eco-tourism co-operatives, and many former herb collectors now work as guides and porters.",
  },
  {
    id: "kangra-fort",
    name: "Kangra Fort",
    stateId: "himachal-pradesh",
    categories: ["heritage"],
    tagline: "One of the oldest forts in India",
    description:
      "A vast stone fort above the meeting of two rivers, held by the Katoch kings for most of its long history.",
    wiki: "Kangra Fort",
    seasons: ["spring", "winter"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Climb through the gateways to the ruined palace",
      "Visit the Maharaja Sansar Chand Museum",
      "See Kangra miniature paintings in Dharamshala's museum",
    ],
    food: ["Kangri dham", "Madra"],
    stay: "Dharamshala or Kangra town.",
    heritage: {
      kind: "fort",
      era: "Ancient, rebuilt many times",
      dynasty: "rajput",
      history:
        "The fort was the seat of the Katoch dynasty of Kangra. It was plundered by Mahmud of Ghazni in 1009, held by the Mughals in the 17th century, and returned to the Katochs under Sansar Chand before passing to the Sikhs and then the British.",
      architecture:
        "Ramparts and a series of gates climb a narrow ridge to temples and palace ruins, with sheer drops to the Banganga and Majhi rivers.",
      facts: [
        "An earthquake in 1905 badly damaged the fort.",
        "The Kangra school of miniature painting flourished under Raja Sansar Chand.",
        "The fort's treasure was famous enough to draw raiders from Central Asia.",
      ],
    },
  },
  {
    id: "bir-billing",
    name: "Bir Billing",
    stateId: "himachal-pradesh",
    categories: ["adventure", "mountain"],
    tagline: "India's paragliding capital",
    description:
      "Pilots launch from the meadow at Billing and glide over tea gardens to land at Bir, a village of Tibetan monasteries.",
    wiki: "Bir, Himachal Pradesh",
    seasons: ["spring", "winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Fly a tandem paraglider from Billing",
      "Visit the Tibetan colony and its monasteries",
      "Walk through the tea gardens",
    ],
    food: ["Tibetan momos", "Kangra tea"],
    stay: "Guesthouses and cafés in Bir.",
    tip: "Fly only with registered operators. The best conditions are in October–November and March–May.",
    history:
      "Bir became known to pilots in the 1980s, and it hosted the Paragliding World Cup in 2015.",
    culture:
      "A Tibetan settlement grew here in the 1960s, and its monasteries and Buddhist study centres sit alongside Himachali villages.",
  },

  // Jammu and Kashmir
  {
    id: "pahalgam",
    name: "Pahalgam",
    stateId: "jammu-kashmir",
    categories: ["mountain", "adventure"],
    tagline: "The valley of shepherds",
    description:
      "A riverside town in the Lidder valley surrounded by pine forest, meadows and snow peaks.",
    wiki: "Pahalgam",
    seasons: ["spring", "summer"],
    idealDays: 3,
    costLevel: 2,
    activities: [
      "Walk along the Lidder river",
      "Visit Aru and Betaab valleys",
      "Go trout fishing in the Lidder",
    ],
    food: ["Kashmiri wazwan", "Kahwa"],
    stay: "Hotels and riverside cottages in Pahalgam.",
    tip: "Check local travel advisories before visiting.",
    history:
      "Pahalgam is the base for the Amarnath Yatra, the summer pilgrimage to an ice lingam in a cave high above the valley.",
    culture:
      "Gujjar and Bakarwal herders bring their flocks up to the high meadows every summer, as their families have for generations.",
  },
  {
    id: "sonamarg",
    name: "Sonamarg",
    stateId: "jammu-kashmir",
    categories: ["mountain", "adventure"],
    tagline: "The meadow of gold",
    description:
      "An alpine meadow beside the Sindh river, ringed by glaciers, on the road from Srinagar to Ladakh.",
    wiki: "Sonamarg",
    seasons: ["summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Ride a pony to Thajiwas Glacier",
      "Trek to the Kashmir Great Lakes",
      "Raft on the Sindh river",
    ],
    food: ["Kashmiri pulao", "Noon chai"],
    stay: "Hotels and camps in Sonamarg, or day trips from Srinagar.",
    tip: "The road beyond Sonamarg crosses Zoji La into Ladakh. Check local travel advisories before visiting.",
    history:
      "Sonamarg was a staging post on an ancient trade route between Kashmir and Ladakh, and it is still the last stop before Zoji La.",
    culture:
      "Pony owners and guides from nearby villages earn their summer living leading visitors to the glaciers.",
  },
  {
    id: "vaishno-devi",
    name: "Vaishno Devi",
    stateId: "jammu-kashmir",
    categories: ["spiritual", "mountain"],
    tagline: "A mountain cave shrine of the Mother Goddess",
    description:
      "One of India's most visited pilgrimages: a trek of about 12 km from Katra to a cave in the Trikuta hills.",
    wiki: "Vaishno Devi Temple",
    seasons: ["spring", "summer", "winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Walk the paved path from Katra to the shrine",
      "Continue to the Bhairon temple",
      "Take the helicopter or battery car if walking is hard",
    ],
    food: ["Rajma chawal", "Kalari kulcha"],
    stay: "Hotels in Katra; book the yatra slip online.",
    tip: "Register for the yatra before you start. The walk is open day and night.",
    history:
      "Devotees believe the goddess Vaishno Devi meditated in the cave. Millions of pilgrims now make the journey every year.",
    culture:
      "Pilgrims chant 'Jai Mata Di' as they climb, and many walk through the night to reach the shrine at dawn.",
  },
  {
    id: "jammu",
    name: "Jammu",
    stateId: "jammu-kashmir",
    categories: ["city", "spiritual"],
    tagline: "The city of temples",
    description:
      "The winter capital of the union territory, on the Tawi river, crowded with shikhara temples and Dogra palaces.",
    wiki: "Jammu",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the Raghunath Temple complex",
      "See Bahu Fort and its Bawe Wali Mata temple",
      "Explore the Amar Mahal Palace museum",
    ],
    food: ["Kalari cheese", "Rajma chawal", "Ambal (sweet-sour pumpkin)"],
    stay: "Hotels near Raghunath Bazaar.",
    history:
      "Jammu was the seat of the Dogra kings. Maharaja Gulab Singh founded the princely state of Jammu and Kashmir in 1846, and his son Ranbir Singh completed the Raghunath Temple in 1860.",
    culture:
      "Dogri is the local language, and the city's Basohli-style miniature painting and Dogra cooking are distinct from Kashmir's.",
  },

  // Ladakh
  {
    id: "nubra-valley",
    name: "Nubra Valley",
    stateId: "ladakh",
    categories: ["mountain", "adventure", "spiritual"],
    tagline: "Sand dunes and camels beyond Khardung La",
    description:
      "A high desert valley of sand dunes, orchards and monasteries, reached over one of the highest motorable passes in the world.",
    wiki: "Nubra Valley",
    seasons: ["summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Cross Khardung La",
      "Ride a double-humped Bactrian camel at Hunder",
      "Visit Diskit Monastery and its giant Maitreya Buddha",
      "Drive to Turtuk, a Balti village near the border",
    ],
    food: ["Thukpa", "Apricot jam and Ladakhi bread"],
    stay: "Guesthouses and camps in Hunder and Diskit.",
    tip: "Indian visitors need an Inner Line Permit; foreigners need a Protected Area Permit.",
    history:
      "Nubra lay on the Silk Road caravan route to Yarkand. The Bactrian camels at Hunder are descendants of the animals that once carried that trade.",
    culture:
      "Buddhist villages give way to Muslim Balti villages near Turtuk, which was part of Pakistan until 1971.",
  },
  {
    id: "hemis-monastery",
    name: "Hemis Monastery",
    stateId: "ladakh",
    categories: ["spiritual", "heritage"],
    tagline: "Ladakh's richest monastery and its masked dances",
    description:
      "A large Drukpa monastery hidden in a side valley south of Leh, famous for its summer festival.",
    wiki: "Hemis Monastery",
    seasons: ["summer"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Watch the masked cham dances at the Hemis festival",
      "See the museum of thangkas and statues",
      "Look for snow leopards in Hemis National Park in winter",
    ],
    food: ["Skyu", "Butter tea"],
    stay: "Leh, a 45 km drive away.",
    history:
      "The monastery was re-founded in 1672 under King Sengge Namgyal. It is the main seat of the Drukpa lineage in Ladakh.",
    culture:
      "The Hemis festival marks the birth of Guru Padmasambhava with dances by monks in masks. Every twelve years a giant thangka is unrolled.",
  },
  {
    id: "tso-moriri",
    name: "Tso Moriri",
    stateId: "ladakh",
    categories: ["mountain", "wildlife"],
    gem: "nature",
    tagline: "A high-altitude lake of the Changpa nomads",
    description:
      "A long, still lake at about 4,500 m on the Changthang plateau, quieter and wilder than Pangong.",
    wiki: "Tso Moriri",
    seasons: ["summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Visit Korzok village and monastery",
      "Watch for bar-headed geese and black-necked cranes",
      "Meet Changpa herders and their pashmina goats",
    ],
    food: ["Butter tea", "Tsampa"],
    stay: "Homestays and camps at Korzok.",
    tip: "Spend a few days in Leh first to acclimatise. Permits are required.",
    history: "Tso Moriri was declared a Ramsar wetland of international importance in 2002.",
    culture:
      "The Changpa are nomadic herders whose goats grow the fine underwool used to weave pashmina shawls.",
  },
  {
    id: "lamayuru",
    name: "Lamayuru",
    stateId: "ladakh",
    categories: ["spiritual", "mountain"],
    gem: "history",
    tagline: "A monastery above the 'moonland'",
    description:
      "One of Ladakh's oldest monasteries, perched above eroded clay formations on the road from Leh to Kargil.",
    wiki: "Lamayuru Monastery",
    seasons: ["summer"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Visit the monastery prayer halls",
      "Walk among the moonland formations at sunset",
      "Start the trek to Wanla or the Zanskar valley",
    ],
    food: ["Thukpa", "Butter tea"],
    stay: "Guesthouses in Lamayuru village.",
    history:
      "Tradition says a monastery stood here as early as the 11th century, linked to the scholar Naropa. It belongs to the Drikung Kagyu school.",
    culture: "Masked dances are held at the Yuru Kabgyat festival in summer.",
  },

  // Uttarakhand
  {
    id: "nainital",
    name: "Nainital",
    stateId: "uttarakhand",
    categories: ["mountain", "city"],
    tagline: "A lake town in the Kumaon hills",
    description:
      "A hill station built around an eye-shaped lake, with forested ridges, colonial buildings and boating.",
    wiki: "Nainital",
    seasons: ["spring", "summer", "winter"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Row or sail on Naini Lake",
      "Ride the ropeway to Snow View",
      "Walk the Mall Road",
      "Visit the Naina Devi temple",
    ],
    food: ["Bal mithai", "Bhatt ki churkani"],
    stay: "Hotels along the Mall Road and Tallital.",
    history:
      "The British trader P. Barron built the first European house here in 1841. Nainital became the summer capital of the United Provinces.",
    culture:
      "The lake is named after the goddess Naina Devi. Legend says it formed where an eye of the goddess Sati fell.",
  },
  {
    id: "haridwar",
    name: "Haridwar",
    stateId: "uttarakhand",
    categories: ["spiritual", "city"],
    tagline: "Where the Ganga enters the plains",
    description:
      "One of Hinduism's seven holiest cities, where pilgrims bathe at the ghats as the river leaves the mountains.",
    wiki: "Haridwar",
    seasons: ["winter", "spring", "summer"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Watch the evening Ganga aarti at Har Ki Pauri",
      "Ride the cable car to Mansa Devi temple",
      "Float a leaf-boat of flowers and a lamp on the river",
    ],
    food: ["Kachori sabzi", "Aloo puri"],
    stay: "Hotels and ashrams near Har Ki Pauri, or nearby Rishikesh.",
    tip: "Haridwar is strictly vegetarian and alcohol-free.",
    history:
      "Haridwar is one of the four cities that host the Kumbh Mela, which draws millions of pilgrims every twelve years.",
    culture:
      "Pandits at the ghats keep handwritten genealogy registers going back generations, recording family visits to the river.",
  },
  {
    id: "kedarnath",
    name: "Kedarnath",
    stateId: "uttarakhand",
    categories: ["spiritual", "mountain", "adventure"],
    tagline: "A Himalayan shrine of Shiva",
    description:
      "A stone temple at about 3,580 m below snow peaks, reached by a steep trek from Gaurikund.",
    wiki: "Kedarnath Temple",
    seasons: ["spring", "summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Trek about 16 km from Gaurikund",
      "Attend the evening aarti at the temple",
      "Walk up to the Bhairavnath temple",
    ],
    food: ["Aloo ke gutke", "Hot chai"],
    stay: "Guesthouses and camps at Kedarnath, or in Gaurikund and Sonprayag.",
    tip: "The temple opens around May and closes in October or November. Register for the Char Dham yatra before you go.",
    history:
      "Kedarnath is one of the twelve Jyotirlingas and part of the Char Dham pilgrimage. The temple survived the devastating floods of 2013, when a large boulder lodged behind it and diverted the water.",
    culture:
      "In winter the deity is carried down in procession to Ukhimath, where worship continues until the temple reopens.",
  },
  {
    id: "auli",
    name: "Auli",
    stateId: "uttarakhand",
    categories: ["mountain", "adventure"],
    tagline: "Ski slopes facing Nanda Devi",
    description:
      "Meadows of oak and deodar above Joshimath that turn into ski slopes in winter, with views of India's second-highest peak.",
    wiki: "Auli, India",
    seasons: ["winter", "spring", "summer"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Ski or take lessons in January–March",
      "Ride the cable car from Joshimath",
      "Trek to Gorson Bugyal meadow",
    ],
    food: ["Mandua roti", "Kafuli"],
    stay: "Resorts in Auli or hotels in Joshimath.",
    history: "Auli was developed for skiing from the 1980s and has hosted national winter games.",
    culture:
      "Joshimath below is the winter seat of the Badrinath deity, and pilgrims pass through on their way to Badrinath and Hemkund.",
  },

  // Uttar Pradesh
  {
    id: "lucknow",
    name: "Lucknow",
    stateId: "uttar-pradesh",
    categories: ["city", "heritage"],
    tagline: "The city of nawabs, kebabs and courtesy",
    description:
      "The old capital of Awadh, known for its imambaras, refined manners, chikankari embroidery and some of India's finest kebabs.",
    wiki: "Lucknow",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 2,
    activities: [
      "Get lost in the Bhool Bhulaiya maze of the Bara Imambara",
      "See the Rumi Darwaza and Chota Imambara",
      "Eat kebabs in Aminabad and Chowk",
      "Shop for chikankari in Chowk",
    ],
    food: ["Galouti kebab", "Lucknowi biryani", "Makhan malai in winter"],
    stay: "Hotels in Hazratganj and Gomti Nagar.",
    history:
      "Lucknow flourished under the Nawabs of Awadh in the 18th and 19th centuries. Nawab Asaf-ud-Daula built the Bara Imambara in 1784 as a famine-relief project. The Residency still bears the scars of the siege of 1857.",
    culture:
      "Lucknow's tehzeeb, its famous courtesy, is summed up in the phrase 'pehle aap' (after you). Its poets, thumri singers and Kathak dancers shaped North Indian culture.",
  },
  {
    id: "sarnath",
    name: "Sarnath",
    stateId: "uttar-pradesh",
    categories: ["spiritual", "heritage"],
    tagline: "Where the Buddha gave his first sermon",
    description:
      "A deer park outside Varanasi where the Buddha first taught the path he had discovered.",
    wiki: "Sarnath",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "See the Dhamek Stupa",
      "See Ashoka's Lion Capital in the Sarnath Museum",
      "Visit the Mulagandha Kuti Vihara and its murals",
    ],
    food: ["Banarasi kachori", "Malaiyo in winter"],
    stay: "Varanasi, about 10 km away.",
    heritage: {
      kind: "archaeological",
      era: "3rd century BCE onwards",
      dynasty: "maurya",
      history:
        "After his enlightenment at Bodh Gaya, the Buddha came here and taught his first five disciples. Emperor Ashoka later raised stupas and a pillar here, and Sarnath stayed a great Buddhist centre until the 12th century.",
      architecture:
        "The cylindrical Dhamek Stupa, rebuilt in the Gupta period, is carved with floral patterns. Monastery foundations spread across the park.",
      facts: [
        "Ashoka's Lion Capital from Sarnath is the national emblem of India.",
        "The wheel on India's flag comes from the same capital.",
        "Chinese pilgrim Xuanzang described the monasteries here in the 7th century.",
      ],
    },
  },
  {
    id: "vrindavan",
    name: "Vrindavan",
    stateId: "uttar-pradesh",
    categories: ["spiritual"],
    tagline: "Krishna's childhood forest",
    description:
      "A town of thousands of temples on the Yamuna, linked with the young Krishna and devotion to Radha.",
    wiki: "Vrindavan",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Join the crowds at the Banke Bihari temple",
      "See the evening aarti at Prem Mandir",
      "Celebrate Holi in the Braj region",
      "Visit Mathura, Krishna's birthplace, nearby",
    ],
    food: ["Mathura peda", "Kachori and jalebi"],
    stay: "Ashrams and hotels in Vrindavan or Mathura.",
    history:
      "Vrindavan's temples were revived in the 16th century by followers of Chaitanya Mahaprabhu, who identified the places of Krishna's childhood.",
    culture:
      "Holi in the Braj region lasts for days, including the lathmar Holi of Barsana, where women playfully beat men with sticks.",
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    stateId: "uttar-pradesh",
    categories: ["spiritual", "city"],
    tagline: "The confluence of three rivers",
    description:
      "A city at the Triveni Sangam, where the Ganga, Yamuna and the mythical Saraswati are believed to meet.",
    wiki: "Prayagraj",
    seasons: ["winter", "spring"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Take a boat to the Sangam at sunrise",
      "Visit Anand Bhawan, the Nehru family home",
      "See Allahabad Fort from the river",
    ],
    food: ["Prayagraj guavas in winter", "Kachori sabzi"],
    stay: "Hotels in Civil Lines.",
    history:
      "Akbar built Allahabad Fort at the confluence in 1583. The city was a centre of the freedom movement and home to several Prime Ministers.",
    culture:
      "Prayagraj hosts the Kumbh Mela, one of the largest gatherings of people on earth, and an annual Magh Mela on the sands of the Sangam.",
  },

  // Rajasthan
  {
    id: "pushkar",
    name: "Pushkar",
    stateId: "rajasthan",
    categories: ["spiritual"],
    tagline: "A sacred lake and a famous camel fair",
    description:
      "A small desert town around a holy lake with 52 ghats, home to one of the very few temples of Brahma.",
    wiki: "Pushkar",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Visit the Brahma temple",
      "Watch sunset from the Savitri temple hill",
      "See the Pushkar Camel Fair in October–November",
    ],
    food: ["Malpua", "Dal baati churma"],
    stay: "Guesthouses around the lake.",
    tip: "Pushkar is vegetarian and alcohol-free. Remove shoes on the ghats.",
    history:
      "According to legend, the lake formed where Brahma dropped a lotus flower. The camel and livestock fair has been held for centuries during the Kartik full moon.",
    culture:
      "During the fair, herders trade camels and cattle, and there are races, music and moustache competitions.",
  },
  {
    id: "chittorgarh",
    name: "Chittorgarh Fort",
    stateId: "rajasthan",
    categories: ["heritage"],
    tagline: "The fort of Rajput valour",
    description:
      "One of the largest forts in India, spread across a high plateau with palaces, towers and temples.",
    wiki: "Chittor Fort",
    seasons: ["winter", "spring"],
    idealDays: 1,
    costLevel: 1,
    activities: [
      "Climb the nine-storey Vijay Stambha",
      "See Rani Padmini's palace and the Meera temple",
      "Watch the evening sound and light show",
    ],
    food: ["Dal baati churma", "Ker sangri"],
    stay: "Hotels in Chittorgarh, or day trip from Udaipur.",
    heritage: {
      kind: "fort",
      unesco: 2013,
      era: "7th–16th century",
      dynasty: "rajput",
      history:
        "The capital of Mewar was besieged three times: by Alauddin Khalji in 1303, by Bahadur Shah of Gujarat in 1535 and by Akbar in 1568. Each time the women of the fort chose jauhar rather than capture. The Mewar rulers later moved their capital to Udaipur.",
      architecture:
        "Seven gateways lead up to palaces, reservoirs and temples. Rana Kumbha's Vijay Stambha, a tower of victory, is covered in sculpture.",
      facts: [
        "The fort covers about 280 hectares.",
        "The poet-saint Meera Bai lived here.",
        "It is one of the six Hill Forts of Rajasthan on the UNESCO list.",
      ],
    },
  },
  {
    id: "kumbhalgarh",
    name: "Kumbhalgarh",
    stateId: "rajasthan",
    categories: ["heritage", "wildlife"],
    tagline: "A fort with one of the longest walls in the world",
    description:
      "A mountain fortress in the Aravallis whose walls snake for about 36 km over the hills.",
    wiki: "Kumbhalgarh",
    seasons: ["winter", "spring", "monsoon"],
    idealDays: 1,
    costLevel: 2,
    activities: [
      "Walk a stretch of the great wall",
      "Climb to Badal Mahal for views to the Thar desert",
      "Take a jeep safari in Kumbhalgarh Wildlife Sanctuary",
    ],
    food: ["Laal maas", "Gatte ki sabzi"],
    stay: "Resorts below the fort, or day trip from Udaipur.",
    heritage: {
      kind: "fort",
      unesco: 2013,
      era: "15th century",
      dynasty: "rajput",
      history:
        "Rana Kumbha built the fort in the 15th century. It fell only once, briefly, and it is the birthplace of Maharana Pratap, Mewar's hero in the fight against Akbar.",
      architecture:
        "Thick walls broad enough for several horses side by side enclose more than 300 temples, both Hindu and Jain.",
      facts: [
        "The wall is among the longest continuous walls in the world.",
        "The fort is lit up every evening.",
        "It is one of the six Hill Forts of Rajasthan on the UNESCO list.",
      ],
    },
  },
  {
    id: "bikaner",
    name: "Bikaner",
    stateId: "rajasthan",
    categories: ["city", "heritage"],
    tagline: "Desert city of a fort, havelis and bhujia",
    description:
      "A trading city in the Thar desert with an unconquered fort, carved merchant havelis and famous snacks.",
    wiki: "Bikaner",
    seasons: ["winter"],
    idealDays: 2,
    costLevel: 1,
    activities: [
      "Explore the painted rooms of Junagarh Fort",
      "Walk the havelis of Rampuria Street",
      "Visit the Karni Mata temple at Deshnoke",
      "See the camel breeding farm",
    ],
    food: ["Bikaneri bhujia", "Rasgulla", "Kachori"],
    stay: "Heritage hotels and havelis in Bikaner.",
    history:
      "Rao Bika founded the city in 1488. Junagarh Fort was built by Raja Rai Singh, a general in Akbar's army, between 1589 and 1594.",
    culture:
      "The Karni Mata temple at Deshnoke is home to thousands of rats held sacred by devotees. In January the city hosts a camel festival.",
  },
];
