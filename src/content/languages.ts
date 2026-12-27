export type Phrase = {
  meaning: string;
  native: string;
  /** Romanised spelling. */
  roman: string;
  /** Plain-English sound guide; capitals mark stress. */
  sounds: string;
};

export type Language = {
  id: string;
  name: string;
  nativeName: string;
  script: string;
  /** BCP 47 tag, used to pick a speech-synthesis voice when the browser has one. */
  speechLang: string;
  speakers: string;
  stateIds: string[];
  intro: string;
  phrases: Phrase[];
};

export const languages: Language[] = [
  {
    id: "hindi",
    name: "Hindi",
    nativeName: "हिन्दी",
    script: "Devanagari",
    speechLang: "hi-IN",
    speakers: "Over 500 million speakers, including second-language speakers",
    stateIds: [
      "uttar-pradesh",
      "madhya-pradesh",
      "rajasthan",
      "bihar",
      "delhi",
      "haryana",
      "uttarakhand",
      "himachal-pradesh",
      "chhattisgarh",
      "jharkhand",
    ],
    intro: "The most widely spoken language in India and an official language of the Union.",
    phrases: [
      { meaning: "Hello", native: "नमस्ते", roman: "Namaste", sounds: "nuh-MUS-tay" },
      { meaning: "Thank you", native: "धन्यवाद", roman: "Dhanyavaad", sounds: "DHUN-yuh-vaad" },
      {
        meaning: "How are you?",
        native: "आप कैसे हैं?",
        roman: "Aap kaise hain?",
        sounds: "aap KAI-say hain",
      },
      {
        meaning: "How much is this?",
        native: "यह कितने का है?",
        roman: "Yeh kitne ka hai?",
        sounds: "yay KIT-nay kaa hai",
      },
      {
        meaning: "Where is ...?",
        native: "... कहाँ है?",
        roman: "... kahaan hai?",
        sounds: "kuh-HAAN hai",
      },
      {
        meaning: "Very tasty!",
        native: "बहुत स्वादिष्ट!",
        roman: "Bahut swaadisht!",
        sounds: "buh-HOOT swaa-DISHT",
      },
    ],
  },
  {
    id: "bengali",
    name: "Bengali",
    nativeName: "বাংলা",
    script: "Bengali–Assamese",
    speechLang: "bn-IN",
    speakers: "About 100 million in India",
    stateIds: ["west-bengal", "tripura", "assam"],
    intro: "The language of Tagore, with a rich literary and song tradition.",
    phrases: [
      { meaning: "Hello", native: "নমস্কার", roman: "Nomoshkar", sounds: "no-mosh-KAAR" },
      { meaning: "Thank you", native: "ধন্যবাদ", roman: "Dhonnobad", sounds: "DHON-no-baad" },
      {
        meaning: "How are you?",
        native: "আপনি কেমন আছেন?",
        roman: "Apni kemon achhen?",
        sounds: "AP-ni KAY-mon AA-chhen",
      },
      {
        meaning: "How much is this?",
        native: "এটার দাম কত?",
        roman: "Etar dam koto?",
        sounds: "AY-taar daam KO-toh",
      },
      {
        meaning: "Very tasty!",
        native: "খুব সুস্বাদু!",
        roman: "Khub sushadu!",
        sounds: "khoob shoo-SHAA-doo",
      },
    ],
  },
  {
    id: "tamil",
    name: "Tamil",
    nativeName: "தமிழ்",
    script: "Tamil",
    speechLang: "ta-IN",
    speakers: "About 70 million in India",
    stateIds: ["tamil-nadu", "puducherry"],
    intro: "A classical language with over two thousand years of literature.",
    phrases: [
      { meaning: "Hello", native: "வணக்கம்", roman: "Vanakkam", sounds: "vuh-NUK-kum" },
      { meaning: "Thank you", native: "நன்றி", roman: "Nandri", sounds: "NUN-dree" },
      {
        meaning: "How are you?",
        native: "எப்படி இருக்கீங்க?",
        roman: "Eppadi irukkeenga?",
        sounds: "EP-puh-dee ee-ROOK-keen-gah",
      },
      {
        meaning: "How much is this?",
        native: "இது எவ்வளவு?",
        roman: "Idhu evvalavu?",
        sounds: "EE-dhoo EV-vuh-luh-voo",
      },
      {
        meaning: "Very tasty!",
        native: "ரொம்ப சுவையா இருக்கு!",
        roman: "Romba suvaiyaa irukku!",
        sounds: "ROM-buh soo-VAI-yaa ee-ROOK-koo",
      },
    ],
  },
  {
    id: "telugu",
    name: "Telugu",
    nativeName: "తెలుగు",
    script: "Telugu",
    speechLang: "te-IN",
    speakers: "About 80 million",
    stateIds: ["andhra-pradesh", "telangana"],
    intro: "Called the 'Italian of the East' for words that end in vowels.",
    phrases: [
      { meaning: "Hello", native: "నమస్కారం", roman: "Namaskaaram", sounds: "nuh-mus-KAA-rum" },
      {
        meaning: "Thank you",
        native: "ధన్యవాదాలు",
        roman: "Dhanyavaadaalu",
        sounds: "dhun-yuh-VAA-daa-loo",
      },
      {
        meaning: "How are you?",
        native: "మీరు ఎలా ఉన్నారు?",
        roman: "Meeru elaa unnaaru?",
        sounds: "MEE-roo AY-laa oon-NAA-roo",
      },
      {
        meaning: "How much is this?",
        native: "ఇది ఎంత?",
        roman: "Idi enta?",
        sounds: "EE-dee EN-tuh",
      },
    ],
  },
  {
    id: "marathi",
    name: "Marathi",
    nativeName: "मराठी",
    script: "Devanagari",
    speechLang: "mr-IN",
    speakers: "About 80 million",
    stateIds: ["maharashtra", "goa"],
    intro: "The language of Maharashtra, with a poetic tradition going back to Dnyaneshwar.",
    phrases: [
      { meaning: "Hello", native: "नमस्कार", roman: "Namaskar", sounds: "nuh-mus-KAAR" },
      { meaning: "Thank you", native: "धन्यवाद", roman: "Dhanyavaad", sounds: "DHUN-yuh-vaad" },
      {
        meaning: "How are you?",
        native: "तुम्ही कसे आहात?",
        roman: "Tumhi kase aahat?",
        sounds: "TOOM-hee KUH-say AA-haat",
      },
      {
        meaning: "How much is this?",
        native: "हे किती आहे?",
        roman: "He kiti aahe?",
        sounds: "hay KI-tee AA-hay",
      },
    ],
  },
  {
    id: "kannada",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    script: "Kannada",
    speechLang: "kn-IN",
    speakers: "About 45 million",
    stateIds: ["karnataka"],
    intro: "Spoken across Karnataka, with inscriptions dating to the 5th century.",
    phrases: [
      { meaning: "Hello", native: "ನಮಸ್ಕಾರ", roman: "Namaskara", sounds: "nuh-mus-KAA-ruh" },
      { meaning: "Thank you", native: "ಧನ್ಯವಾದ", roman: "Dhanyavaada", sounds: "dhun-yuh-VAA-duh" },
      {
        meaning: "How are you?",
        native: "ಹೇಗಿದ್ದೀರಾ?",
        roman: "Hegiddeera?",
        sounds: "HAY-gid-dee-raa",
      },
      {
        meaning: "How much is this?",
        native: "ಇದು ಎಷ್ಟು?",
        roman: "Idu eshtu?",
        sounds: "EE-doo ESH-too",
      },
    ],
  },
  {
    id: "malayalam",
    name: "Malayalam",
    nativeName: "മലയാളം",
    script: "Malayalam",
    speechLang: "ml-IN",
    speakers: "About 35 million",
    stateIds: ["kerala", "lakshadweep"],
    intro: "Kerala's language, whose name reads the same forwards and backwards in English.",
    phrases: [
      { meaning: "Hello", native: "നമസ്കാരം", roman: "Namaskaaram", sounds: "nuh-mus-KAA-rum" },
      { meaning: "Thank you", native: "നന്ദി", roman: "Nanni", sounds: "NUN-nee" },
      {
        meaning: "How are you?",
        native: "സുഖമാണോ?",
        roman: "Sukhamaano?",
        sounds: "SOO-khuh-maa-noh",
      },
      {
        meaning: "How much is this?",
        native: "ഇതിന് എത്രയാ?",
        roman: "Ithinu ethra?",
        sounds: "ITH-in-oo ETH-ruh",
      },
    ],
  },
  {
    id: "gujarati",
    name: "Gujarati",
    nativeName: "ગુજરાતી",
    script: "Gujarati",
    speechLang: "gu-IN",
    speakers: "About 55 million",
    stateIds: ["gujarat", "dnh-dd"],
    intro: "Gandhi's mother tongue, written in a script without the top line of Devanagari.",
    phrases: [
      { meaning: "Hello", native: "કેમ છો", roman: "Kem chho", sounds: "kem CHHO" },
      { meaning: "Thank you", native: "આભાર", roman: "Aabhaar", sounds: "AA-bhaar" },
      { meaning: "I'm fine", native: "મજામાં", roman: "Majaama", sounds: "muh-JAA-maa" },
      {
        meaning: "How much is this?",
        native: "આ કેટલાનું છે?",
        roman: "Aa ketla nu chhe?",
        sounds: "aa KET-laa-noo chhay",
      },
    ],
  },
  {
    id: "punjabi",
    name: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    script: "Gurmukhi",
    speechLang: "pa-IN",
    speakers: "About 33 million in India",
    stateIds: ["punjab", "haryana", "delhi", "chandigarh"],
    intro: "A tonal Indo-Aryan language, written in Gurmukhi in India.",
    phrases: [
      {
        meaning: "Hello (Sikh greeting)",
        native: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
        roman: "Sat Sri Akal",
        sounds: "sut sree uh-KAAL",
      },
      { meaning: "Thank you", native: "ਧੰਨਵਾਦ", roman: "Dhanvaad", sounds: "DHUN-vaad" },
      {
        meaning: "How are you?",
        native: "ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?",
        roman: "Tusi kiven ho?",
        sounds: "too-SEE ki-VAIN ho",
      },
      {
        meaning: "Very good!",
        native: "ਬਹੁਤ ਵਧੀਆ!",
        roman: "Bahut vadhiya!",
        sounds: "buh-HOOT VUH-dhee-yaa",
      },
    ],
  },
  {
    id: "assamese",
    name: "Assamese",
    nativeName: "অসমীয়া",
    script: "Bengali–Assamese",
    speechLang: "as-IN",
    speakers: "About 15 million",
    stateIds: ["assam"],
    intro: "The easternmost Indo-Aryan language, spoken along the Brahmaputra valley.",
    phrases: [
      { meaning: "Hello", native: "নমস্কাৰ", roman: "Nomoskar", sounds: "no-mos-KAAR" },
      { meaning: "Thank you", native: "ধন্যবাদ", roman: "Dhonyobad", sounds: "DHON-no-baad" },
      {
        meaning: "How are you?",
        native: "আপুনি কেনে আছে?",
        roman: "Apuni kene ase?",
        sounds: "AA-poo-nee KAY-nay AA-say",
      },
    ],
  },
  {
    id: "odia",
    name: "Odia",
    nativeName: "ଓଡ଼ିଆ",
    script: "Odia",
    speechLang: "or-IN",
    speakers: "About 37 million",
    stateIds: ["odisha"],
    intro: "A classical language whose rounded letters were shaped for writing on palm leaves.",
    phrases: [
      { meaning: "Hello", native: "ନମସ୍କାର", roman: "Namaskara", sounds: "nuh-mus-KAA-ruh" },
      { meaning: "Thank you", native: "ଧନ୍ୟବାଦ", roman: "Dhanyabaada", sounds: "dhun-yuh-BAA-duh" },
      {
        meaning: "How are you?",
        native: "ଆପଣ କେମିତି ଅଛନ୍ତି?",
        roman: "Apana kemiti achhanti?",
        sounds: "AA-puh-nuh KAY-mi-tee uh-CHHUN-tee",
      },
    ],
  },
];

export const languageById = new Map(languages.map((language) => [language.id, language]));
