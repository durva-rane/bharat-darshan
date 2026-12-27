import type { Festival } from "./types";

export { monthNames } from "./labels";

/** Lunar and lunisolar festivals move each year; months show when they usually fall. */
export const festivals: Festival[] = [
  {
    id: "makar-sankranti",
    name: "Makar Sankranti & Pongal",
    months: [1],
    stateIds: ["tamil-nadu", "gujarat", "maharashtra", "karnataka", "andhra-pradesh", "telangana"],
    nationwide: true,
    religion: "Hindu",
    summary: "Harvest festival marking the sun's move into Capricorn.",
    description:
      "One of the few festivals tied to the solar calendar, falling on 14 or 15 January. Gujarat fills the sky with kites for Uttarayan; Tamil Nadu boils new rice in milk for Pongal; Punjab lights Lohri bonfires the night before.",
    wiki: "Makar Sankranti",
  },
  {
    id: "hornbill",
    name: "Hornbill Festival",
    months: [12],
    stateIds: ["nagaland"],
    summary: "All of Nagaland's tribes, in one place.",
    description:
      "Held 1–10 December at Kisama near Kohima, with war dances, folk songs, indigenous games, crafts and food stalls from every Naga tribe.",
    wiki: "Hornbill Festival",
  },
  {
    id: "republic-day",
    name: "Republic Day",
    months: [1],
    stateIds: ["delhi"],
    nationwide: true,
    summary: "The parade on Kartavya Path celebrating the Constitution.",
    description:
      "On 26 January India celebrates the day its Constitution came into force in 1950, with a grand parade in New Delhi of regiments, state tableaux and folk dancers.",
    wiki: "Republic Day (India)",
  },
  {
    id: "desert-festival",
    name: "Jaisalmer Desert Festival",
    months: [1, 2],
    stateIds: ["rajasthan"],
    summary: "Camel races and folk music under the golden fort.",
    description:
      "A three-day festival at the Sam dunes with camel polo, turban-tying contests, the Mr Desert competition and folk performances by Manganiyar musicians.",
    wiki: "Jaisalmer",
  },
  {
    id: "maha-shivaratri",
    name: "Maha Shivaratri",
    months: [2, 3],
    stateIds: ["uttar-pradesh", "madhya-pradesh", "karnataka", "himachal-pradesh"],
    nationwide: true,
    religion: "Hindu",
    summary: "The great night of Shiva.",
    description:
      "Devotees fast and keep vigil through the night at Shiva temples. Varanasi, Ujjain and Mandi's week-long fair are among the most atmospheric places to witness it.",
    wiki: "Maha Shivaratri",
  },
  {
    id: "losar",
    name: "Losar",
    months: [2, 3],
    stateIds: ["sikkim", "arunachal-pradesh", "ladakh", "himachal-pradesh"],
    religion: "Buddhist",
    summary: "Tibetan Buddhist new year.",
    description:
      "Monasteries perform masked cham dances, homes are cleaned and decorated and families share khapse pastries. Ladakh celebrates its own Losar in December.",
    wiki: "Losar",
  },
  {
    id: "holi",
    name: "Holi",
    months: [3],
    stateIds: ["uttar-pradesh", "rajasthan", "delhi", "bihar"],
    nationwide: true,
    religion: "Hindu",
    summary: "The festival of colours.",
    description:
      "Bonfires on the eve recall Prahlad's escape from Holika; the next day streets erupt with coloured powder and water. Mathura and Vrindavan celebrate for a week, including Barsana's Lathmar Holi.",
    wiki: "Holi",
  },
  {
    id: "chapchar-kut",
    name: "Chapchar Kut",
    months: [3],
    stateIds: ["mizoram"],
    summary: "Mizoram's spring festival after clearing the jhum fields.",
    description:
      "Celebrated with the cheraw bamboo dance, songs and feasts after the forest has been cleared for planting.",
    wiki: "Chapchar Kut",
  },
  {
    id: "vaisakhi",
    name: "Vaisakhi & Bihu",
    months: [4],
    stateIds: ["punjab", "assam", "haryana", "kerala", "tamil-nadu", "west-bengal", "odisha"],
    summary: "Solar new year and harvest across India.",
    description:
      "Mid-April brings new-year festivals under many names: Vaisakhi in Punjab (also the founding of the Khalsa in 1699), Rongali Bihu in Assam, Vishu in Kerala, Puthandu in Tamil Nadu, Pohela Boishakh in Bengal.",
    wiki: "Vaisakhi",
  },
  {
    id: "thrissur-pooram",
    name: "Thrissur Pooram",
    months: [4, 5],
    stateIds: ["kerala"],
    religion: "Hindu",
    summary: "Caparisoned elephants and a wall of percussion.",
    description:
      "At Thrissur's Vadakkunnathan temple, rival temple groups parade dozens of decorated elephants, play the ilanjithara melam drum ensemble and compete in a fireworks display.",
    wiki: "Thrissur Pooram",
  },
  {
    id: "buddha-purnima",
    name: "Buddha Purnima",
    months: [4, 5],
    stateIds: ["bihar", "uttar-pradesh", "sikkim"],
    religion: "Buddhist",
    summary: "The birth, enlightenment and passing of the Buddha.",
    description:
      "On the full moon of Vaishakha, pilgrims gather at Bodh Gaya, Sarnath and Kushinagar for prayers, processions and offerings.",
    wiki: "Vesak",
  },
  {
    id: "hemis",
    name: "Hemis Tsechu",
    months: [6, 7],
    stateIds: ["ladakh"],
    religion: "Buddhist",
    summary: "Masked dances at Ladakh's largest monastery.",
    description:
      "Honouring the birth of Guru Padmasambhava, monks perform cham dances in vivid masks in the courtyard of Hemis monastery.",
    wiki: "Hemis Monastery",
  },
  {
    id: "rath-yatra",
    name: "Rath Yatra",
    months: [6, 7],
    stateIds: ["odisha"],
    religion: "Hindu",
    summary: "Jagannath's chariot festival in Puri.",
    description:
      "Three towering wooden chariots carrying Jagannath, Balabhadra and Subhadra are pulled by hundreds of thousands of devotees along Puri's Grand Road.",
    wiki: "Ratha Yatra (Puri)",
  },
  {
    id: "teej",
    name: "Teej",
    months: [7, 8],
    stateIds: ["rajasthan", "haryana", "punjab"],
    religion: "Hindu",
    summary: "The monsoon festival of swings.",
    description:
      "Women dress in green, swing from decorated swings, apply mehndi and sing monsoon songs. Jaipur holds a royal procession of the goddess Teej.",
    wiki: "Teej",
  },
  {
    id: "independence-day",
    name: "Independence Day",
    months: [8],
    stateIds: ["delhi"],
    nationwide: true,
    summary: "Celebrating freedom from colonial rule in 1947.",
    description:
      "On 15 August the Prime Minister raises the flag at the Red Fort, and kites fill the skies of Delhi.",
    wiki: "Independence Day (India)",
  },
  {
    id: "nehru-trophy",
    name: "Nehru Trophy Boat Race",
    months: [8],
    stateIds: ["kerala"],
    summary: "Snake boats racing on Punnamada Lake.",
    description:
      "Long chundan vallam snake boats, each rowed by around 100 oarsmen, race to rhythmic songs at Alappuzha.",
    wiki: "Nehru Trophy Boat Race",
  },
  {
    id: "janmashtami",
    name: "Janmashtami",
    months: [8, 9],
    stateIds: ["uttar-pradesh", "maharashtra", "gujarat"],
    nationwide: true,
    religion: "Hindu",
    summary: "The midnight birth of Krishna.",
    description:
      "Mathura and Vrindavan celebrate with midnight prayers; in Mumbai, human pyramids of Govindas climb to break dahi handi pots of curd.",
    wiki: "Krishna Janmashtami",
  },
  {
    id: "onam-festival",
    name: "Onam",
    months: [8, 9],
    stateIds: ["kerala"],
    summary: "Kerala's harvest homecoming of King Mahabali.",
    description:
      "Flower carpets, the sadya feast, tiger dancers and snake boat races over ten days.",
    wiki: "Onam",
  },
  {
    id: "ganesh-chaturthi",
    name: "Ganesh Chaturthi",
    months: [8, 9],
    stateIds: ["maharashtra", "goa", "karnataka", "telangana"],
    religion: "Hindu",
    summary: "Ten days for the elephant-headed god.",
    description:
      "Clay idols of Ganesha are installed in homes and public pandals, then carried to the sea or lakes for immersion. Mumbai's Lalbaugcha Raja draws enormous crowds.",
    wiki: "Ganesh Chaturthi",
  },
  {
    id: "navratri",
    name: "Navratri & Dussehra",
    months: [9, 10],
    stateIds: ["gujarat", "karnataka", "himachal-pradesh", "uttar-pradesh", "delhi"],
    nationwide: true,
    religion: "Hindu",
    summary: "Nine nights of the goddess, then the victory of good.",
    description:
      "Gujarat dances garba and dandiya all night; Mysuru stages a royal procession; Kullu's Dussehra gathers hundreds of village deities; and effigies of Ravana burn across the north.",
    wiki: "Navaratri",
  },
  {
    id: "durga-puja-festival",
    name: "Durga Puja",
    months: [9, 10],
    stateIds: ["west-bengal", "assam", "tripura", "odisha"],
    religion: "Hindu",
    summary: "Kolkata's art-filled celebration of the goddess.",
    description:
      "Thousands of themed pandals, dhak drummers, dhunuchi dances and the final immersion of the idols.",
    wiki: "Durga Puja",
  },
  {
    id: "diwali-festival",
    name: "Diwali",
    months: [10, 11],
    stateIds: ["uttar-pradesh", "rajasthan", "gujarat", "maharashtra", "delhi", "punjab"],
    nationwide: true,
    religion: "Hindu",
    summary: "Five days of lamps, sweets and family.",
    description:
      "Diyas line every ledge, homes welcome Lakshmi and fireworks light the sky. Ayodhya and Varanasi's ghats glow with hundreds of thousands of lamps.",
    wiki: "Diwali",
  },
  {
    id: "chhath",
    name: "Chhath Puja",
    months: [10, 11],
    stateIds: ["bihar", "jharkhand", "uttar-pradesh"],
    religion: "Hindu",
    summary: "Offerings to the setting and rising sun.",
    description:
      "Devotees fast and stand in rivers and ponds to make offerings to Surya at sunset and sunrise, a rare festival dedicated to the sun.",
    wiki: "Chhath",
  },
  {
    id: "pushkar-fair",
    name: "Pushkar Camel Fair",
    months: [10, 11],
    stateIds: ["rajasthan"],
    summary: "Livestock trading and pilgrimage by a sacred lake.",
    description:
      "Thousands of camels, horses and cattle are traded on the dunes, while pilgrims bathe in Pushkar Lake on Kartik Purnima.",
    wiki: "Pushkar Fair",
  },
  {
    id: "dev-deepawali",
    name: "Dev Deepawali",
    months: [11],
    stateIds: ["uttar-pradesh"],
    religion: "Hindu",
    summary: "Varanasi's ghats lit with lamps.",
    description:
      "On Kartik Purnima, fifteen days after Diwali, every ghat of Varanasi is lined with earthen lamps, said to welcome the gods to the Ganga.",
    wiki: "Dev Deepawali",
  },
  {
    id: "guru-nanak-jayanti",
    name: "Guru Nanak Jayanti",
    months: [11],
    stateIds: ["punjab", "delhi", "haryana"],
    nationwide: true,
    religion: "Sikh",
    summary: "The birth anniversary of the first Sikh Guru.",
    description:
      "Gurdwaras hold continuous readings of the Guru Granth Sahib, processions (nagar kirtan) and langar for all.",
    wiki: "Guru Nanak Gurpurab",
  },
  {
    id: "rann-utsav",
    name: "Rann Utsav",
    months: [11, 12, 1, 2],
    stateIds: ["gujarat"],
    summary: "A winter tent city on the white salt desert.",
    description:
      "From November to February, a festival of Kutchi crafts, folk music and full-moon nights on the Rann.",
    wiki: "Dhordo",
  },
  {
    id: "christmas-goa",
    name: "Christmas in Goa & the Northeast",
    months: [12],
    stateIds: ["goa", "meghalaya", "nagaland", "mizoram", "kerala"],
    nationwide: true,
    religion: "Christian",
    summary: "Midnight mass, carols and star lanterns.",
    description:
      "Goa's churches hold midnight mass and homes bake bebinca and kulkuls; Shillong, Aizawl and Kohima glow with lights and carol singers.",
    wiki: "Christmas in India",
  },
  {
    id: "eid",
    name: "Eid al-Fitr",
    months: [3],
    stateIds: ["telangana", "uttar-pradesh", "jammu-kashmir", "kerala", "delhi"],
    nationwide: true,
    religion: "Muslim",
    summary: "The end of Ramadan fasting.",
    description:
      "Mosques fill for morning prayers, families visit each other and share sheer khurma. Its date follows the Islamic lunar calendar, so it moves about 11 days earlier each year; in 2025–2027 it falls in March.",
    wiki: "Eid al-Fitr",
  },
  {
    id: "konark-dance",
    name: "Konark Dance Festival",
    months: [12],
    stateIds: ["odisha"],
    summary: "Classical dance before the Sun Temple.",
    description:
      "Held 1–5 December in an open-air auditorium beside the temple, featuring Odissi and other classical forms.",
    wiki: "Konark Dance Festival",
  },
];

export const festivalById = new Map(festivals.map((f) => [f.id, f]));
