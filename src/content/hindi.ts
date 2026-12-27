// Hindi copy for the pages that have a Hindi version (/hi and /hi/explore) and for the header,
// footer and shared labels shown on them. English copy stays where it was (india.ts, navigation.ts
// and the route files); lists here are overlays read in the same order as the English lists.

import type { Category, Season } from "./types";

export const stateNamesHi: Record<string, string> = {
  "andaman-nicobar": "अंडमान और निकोबार द्वीपसमूह",
  "andhra-pradesh": "आंध्र प्रदेश",
  "arunachal-pradesh": "अरुणाचल प्रदेश",
  assam: "असम",
  bihar: "बिहार",
  chandigarh: "चंडीगढ़",
  chhattisgarh: "छत्तीसगढ़",
  "dnh-dd": "दादरा और नगर हवेली तथा दमन और दीव",
  delhi: "दिल्ली",
  goa: "गोवा",
  gujarat: "गुजरात",
  haryana: "हरियाणा",
  "himachal-pradesh": "हिमाचल प्रदेश",
  "jammu-kashmir": "जम्मू और कश्मीर",
  jharkhand: "झारखंड",
  karnataka: "कर्नाटक",
  kerala: "केरल",
  ladakh: "लद्दाख",
  lakshadweep: "लक्षद्वीप",
  "madhya-pradesh": "मध्य प्रदेश",
  maharashtra: "महाराष्ट्र",
  manipur: "मणिपुर",
  meghalaya: "मेघालय",
  mizoram: "मिज़ोरम",
  nagaland: "नागालैंड",
  odisha: "ओडिशा",
  puducherry: "पुदुचेरी",
  punjab: "पंजाब",
  rajasthan: "राजस्थान",
  sikkim: "सिक्किम",
  "tamil-nadu": "तमिलनाडु",
  telangana: "तेलंगाना",
  tripura: "त्रिपुरा",
  "uttar-pradesh": "उत्तर प्रदेश",
  uttarakhand: "उत्तराखंड",
  "west-bengal": "पश्चिम बंगाल",
};

export const regionLabelsHi: Record<string, string> = {
  North: "उत्तर",
  South: "दक्षिण",
  East: "पूर्व",
  West: "पश्चिम",
  Central: "मध्य",
  Northeast: "पूर्वोत्तर",
  Islands: "द्वीप",
};

export const categoryLabelsHi: Record<Category, string> = {
  beach: "समुद्र तट",
  mountain: "पहाड़",
  wildlife: "वन्यजीव",
  heritage: "विरासत",
  adventure: "रोमांच",
  spiritual: "अध्यात्म",
  city: "शहर",
};

export const seasonLabelsHi: Record<Season, string> = {
  winter: "सर्दी",
  spring: "वसंत",
  summer: "गर्मी",
  monsoon: "मानसून",
};

export const monthNamesHi = [
  "जनवरी",
  "फ़रवरी",
  "मार्च",
  "अप्रैल",
  "मई",
  "जून",
  "जुलाई",
  "अगस्त",
  "सितंबर",
  "अक्टूबर",
  "नवंबर",
  "दिसंबर",
];

/** Navigation and footer labels, keyed by their English text in navigation.ts. */
export const navHi: Record<string, string> = {
  Home: "मुख्य पृष्ठ",
  "Explore India": "भारत की खोज",
  "Interactive map": "इंटरैक्टिव नक्शा",
  "Click any state to explore its places": "किसी भी राज्य पर क्लिक करके उसकी जगहें देखें",
  "Hidden gems": "अनछुए रत्न",
  "Places most guidebooks skip": "वे जगहें जिन्हें ज़्यादातर गाइडबुक छोड़ देती हैं",
  "Search everything": "सब कुछ खोजें",
  "Places, festivals, food and more": "जगहें, त्योहार, खान-पान और बहुत कुछ",
  "Plan Your Trip": "यात्रा की योजना",
  "Smart trip planner": "स्मार्ट ट्रिप प्लानर",
  "A day-by-day itinerary with costs": "ख़र्च के साथ दिन-ब-दिन का कार्यक्रम",
  "Travel quiz": "यात्रा क्विज़",
  "Find places that match your style": "अपनी पसंद से मेल खाती जगहें खोजें",
  "Travel companion": "यात्रा साथी",
  "Ask for ideas in a chat (demo)": "चैट में सुझाव माँगें (डेमो)",
  "Seasonal explorer": "मौसम के अनुसार",
  "Best places month by month": "हर महीने की सबसे अच्छी जगहें",
  "Culture & Heritage": "संस्कृति और विरासत",
  "Cultural discovery hub": "सांस्कृतिक केंद्र",
  "Dance, dress, crafts, customs": "नृत्य, पहनावा, शिल्प, रीति-रिवाज",
  "Heritage explorer": "विरासत की खोज",
  "Forts, temples, UNESCO sites, timeline": "किले, मंदिर, यूनेस्को स्थल, समय-रेखा",
  "Festival calendar": "त्योहार कैलेंडर",
  "What's celebrated, and where": "क्या मनाया जाता है, और कहाँ",
  "Food map": "खान-पान का नक्शा",
  "Signature dishes, state by state": "हर राज्य के ख़ास व्यंजन",
  "Language explorer": "भाषाओं की खोज",
  "Greetings and phrases to try": "आज़माने के लिए अभिवादन और वाक्यांश",
  "Hidden Gems": "अनछुए रत्न",
  "Local Experiences": "स्थानीय अनुभव",
  "Virtual India": "वर्चुअल भारत",
  "My Travel Journal": "मेरी यात्रा डायरी",
  Discover: "खोजें",
  Culture: "संस्कृति",
  Plan: "योजना",
  "Local experiences": "स्थानीय अनुभव",
  "Cultural hub": "सांस्कृतिक केंद्र",
  "Heritage & history": "विरासत और इतिहास",
  Languages: "भाषाएँ",
  "Trip planner": "ट्रिप प्लानर",
  Seasons: "मौसम",
  "My travel journal": "मेरी यात्रा डायरी",
};

const en = {
  brand: "Bharat Darshan",
  skipToContent: "Skip to content",
  search: "Search (Ctrl K)",
  openMenu: "Open menu",
  searchFailed: "Search couldn't load. Check your connection and try again.",
  signIn: "Sign in",
  accountMenu: (name: string) => `Account menu for ${name}`,
  myJournal: "My travel journal",
  signOut: "Sign out",
  signedOut: "Signed out. Your journal is safe in your account.",
  /** The link to the other language, written in that language. */
  otherLanguage: "हिन्दी",
  otherLanguageLabel: "हिन्दी में पढ़ें",
  breadcrumbHome: "Home",
  footerAbout:
    "A guide to India's places, heritage and living traditions. Photos come from Wikimedia Commons, credited on each image. Prices and dates are indicative: check locally before you travel.",
  footerStorage:
    "Without an account, your journal stays in this browser. Sign in to sync it across devices.",
  footerMap: "Map boundaries are indicative.",
  footerLanguage: "",
};

export type UiText = typeof en;

const hi: UiText = {
  brand: "भारत दर्शन",
  skipToContent: "सीधे सामग्री पर जाएँ",
  search: "खोजें (Ctrl K)",
  openMenu: "मेनू खोलें",
  searchFailed: "खोज लोड नहीं हो सकी। अपना कनेक्शन जाँचकर फिर कोशिश करें।",
  signIn: "साइन इन",
  accountMenu: (name) => `${name} का खाता मेनू`,
  myJournal: "मेरी यात्रा डायरी",
  signOut: "साइन आउट",
  signedOut: "आप साइन आउट हो गए। आपकी डायरी आपके खाते में सुरक्षित है।",
  otherLanguage: "English",
  otherLanguageLabel: "Read in English",
  breadcrumbHome: "मुख्य पृष्ठ",
  footerAbout:
    "भारत की जगहों, विरासत और जीवित परंपराओं की एक मार्गदर्शिका। फ़ोटो विकिमीडिया कॉमन्स से हैं, हर तस्वीर पर श्रेय दिया गया है। क़ीमतें और तारीख़ें अनुमानित हैं: यात्रा से पहले स्थानीय रूप से जाँच लें।",
  footerStorage:
    "खाते के बिना आपकी डायरी इसी ब्राउज़र में रहती है। इसे सभी डिवाइस पर सिंक करने के लिए साइन इन करें।",
  footerMap: "नक्शे की सीमाएँ सांकेतिक हैं।",
  footerLanguage: "मुख्य पृष्ठ और ‘भारत की खोज’ हिन्दी में हैं; बाक़ी पेज अभी अंग्रेज़ी में हैं।",
};

export const uiText = { en, hi };

const homeEn = {
  metaTitle: "Bharat Darshan — Explore India's heritage, culture and places",
  metaDescription:
    "Journey through India's monuments, living traditions and unforgettable places, from Himalayan monasteries to the backwaters of Kerala.",
  factsLabel: "India at a glance",
  modulesEyebrow: "Start here",
  modulesTitle: "Seven ways into India",
  open: "Open",
  placesEyebrow: "Places",
  placesTitle: "Where every stone has a story",
  placesText:
    "Six places to begin with, from the deserts of the west to the temple towns of the south.",
  seeAllPlaces: (n: number) => `See all ${n} places on the map`,
  cultureEyebrow: "Culture",
  cultureTitle: "Traditions that are still very much alive",
  cultureText:
    "India's heritage isn't kept behind glass. It is danced, woven, cooked and celebrated every day.",
  kathakaliAlt: "A Kathakali dancer in green face paint and a gilded crown, lit by an oil lamp",
  kathakaliCaption: "Kathakali, Kerala",
  openCultureHub: "Open the cultural hub",
  rightNow: "Right now",
  goodIn: (month: string, season: string) => `Good in ${month}: ${season.toLowerCase()} picks`,
  openSeasons: "Open the seasonal explorer",
  festivalsThisMonth: "Festivals this month",
  quietMonth: "A quieter month for big festivals. See the full calendar for what's next.",
  fullCalendar: "Full festival calendar",
  trailsEyebrow: "Trails",
  trailsTitle: "Follow a thread across the country",
  trailsText:
    "Not sure where to start? These routes link places that belong together. Pick one to plan it.",
  closing: "India isn't a place you see once. It's one you keep returning to.",
  firstStop: "Find your first stop",
  wanderOff: "Or wander off the map",
};

export type HomeText = typeof homeEn;

const homeHi: HomeText = {
  metaTitle: "भारत दर्शन — भारत की विरासत, संस्कृति और जगहें खोजिए",
  metaDescription:
    "भारत के स्मारकों, जीवित परंपराओं और अविस्मरणीय जगहों की यात्रा, हिमालय के मठों से लेकर केरल के बैकवॉटर तक।",
  factsLabel: "एक नज़र में भारत",
  modulesEyebrow: "यहाँ से शुरू करें",
  modulesTitle: "भारत को जानने के सात रास्ते",
  open: "खोलें",
  placesEyebrow: "जगहें",
  placesTitle: "जहाँ हर पत्थर की एक कहानी है",
  placesText: "शुरुआत के लिए छह जगहें, पश्चिम के रेगिस्तानों से लेकर दक्षिण के मंदिर-नगरों तक।",
  seeAllPlaces: (n) => `नक्शे पर सभी ${n} जगहें देखें`,
  cultureEyebrow: "संस्कृति",
  cultureTitle: "परंपराएँ जो आज भी पूरी तरह जीवित हैं",
  cultureText: "भारत की विरासत शीशे के पीछे बंद नहीं है। इसे हर दिन नाचा, बुना, पकाया और मनाया जाता है।",
  kathakaliAlt: "हरे रंग से रंगे चेहरे और सुनहरे मुकुट में कथकली नर्तक, तेल के दीये की रोशनी में",
  kathakaliCaption: "कथकली, केरल",
  openCultureHub: "सांस्कृतिक केंद्र खोलें",
  rightNow: "अभी",
  goodIn: (month, season) => `${month} में घूमने लायक: ${season} की पसंद`,
  openSeasons: "मौसम के हिसाब से जगहें देखें",
  festivalsThisMonth: "इस महीने के त्योहार",
  quietMonth: "बड़े त्योहारों के लिहाज़ से यह शांत महीना है। आगे क्या है, यह पूरे कैलेंडर में देखें।",
  fullCalendar: "त्योहारों का पूरा कैलेंडर",
  trailsEyebrow: "यात्रा-मार्ग",
  trailsTitle: "देश भर में एक सूत्र पकड़कर चलिए",
  trailsText:
    "समझ नहीं आ रहा कहाँ से शुरू करें? ये मार्ग उन जगहों को जोड़ते हैं जो एक-दूसरे से जुड़ी हैं। योजना बनाने के लिए कोई एक चुनिए।",
  closing: "भारत एक बार देखकर भूल जाने वाली जगह नहीं है। यहाँ आप बार-बार लौटते हैं।",
  firstStop: "अपना पहला पड़ाव खोजें",
  wanderOff: "या नक्शे से हटकर घूमिए",
};

export const homeText = { en: homeEn, hi: homeHi };

/** Hindi for the lists in india.ts, in the same order. */
export const indiaHi = {
  hero: {
    eyebrow: "विरासत · संस्कृति · यात्राएँ",
    title: "पाँच हज़ार साल। एक अविस्मरणीय यात्रा।",
    text: "संगमरमर के मक़बरों और रेगिस्तानी किलों, मंदिरों के नगरों और हिमालय के मठों में घूमिए। उन कहानियों, त्योहारों और स्वादों को जानिए जो भारत को दुनिया में सबसे अलग बनाते हैं।",
    primary: "नक्शा देखें",
    secondary: "यात्रा की योजना बनाएँ",
  },
  modules: [
    {
      title: "भारत की खोज",
      text: "हर राज्य का इंटरैक्टिव नक्शा, जिसमें जगहों को समुद्र तट, पहाड़, वन्यजीव और दूसरी श्रेणियों से छाँटा जा सकता है।",
    },
    {
      title: "अपनी यात्रा की योजना",
      text: "जगह, तारीख़ें और बजट चुनिए। रास्तों और ख़र्च के साथ दिन-ब-दिन का कार्यक्रम पाइए, जिसे आप बदल और सहेज सकते हैं।",
    },
    {
      title: "संस्कृति और विरासत",
      text: "नृत्य, पहनावा, शिल्प, व्यंजन और रीति-रिवाज, साथ ही किले, मंदिर और भारतीय इतिहास की समय-रेखा।",
    },
    {
      title: "अनछुए रत्न",
      text: "जीवित जड़ों के पुल, क्रेटर झीलें और समय में ठहरे क़स्बे, जिन्हें ज़्यादातर गाइडबुक छोड़ देती हैं।",
    },
    {
      title: "स्थानीय अनुभव",
      text: "स्थानीय मेज़बानों के साथ खान-पान की सैर, शिल्प कार्यशालाएँ, गाँवों में होमस्टे और त्योहारों के दिन।",
    },
    {
      title: "वर्चुअल भारत",
      text: "घर बैठे देखने के लिए फ़ोटो टूर, कहानियाँ और असली 360° पैनोरमा।",
    },
    {
      title: "मेरी यात्रा डायरी",
      text: "पसंदीदा जगहें, विशलिस्ट, घूमी हुई जगहें, सहेजे गए कार्यक्रम, फ़ोटो और नोट्स, सब एक जगह।",
    },
  ],
  facts: [
    "जीवित इतिहास के वर्ष",
    "यूनेस्को विश्व धरोहर स्थल",
    "राज्य, हर एक अपने आप में एक दुनिया",
    "आधिकारिक भाषाएँ",
  ],
  places: [
    {
      name: "जयपुर",
      region: "राजस्थान",
      kind: "किले और महल",
      blurb: "पहाड़ी किले, शीशमहल और रेगिस्तानी सूर्यास्त के रंग वाले बाज़ार।",
      alt: "सुनहरी रोशनी में जयपुर के पास झील के ऊपर आमेर किला",
    },
    {
      name: "वाराणसी",
      region: "उत्तर प्रदेश",
      kind: "पवित्र नगरी",
      blurb: "धरती के सबसे पुराने जीवित शहरों में से एक, जहाँ दिन की शुरुआत गंगा पर होती है।",
      alt: "भोर में वाराणसी में गंगा किनारे नावें और दीयों से जगमगाते पत्थर के घाट",
    },
    {
      name: "हम्पी",
      region: "कर्नाटक",
      kind: "खोया हुआ साम्राज्य",
      blurb: "विजयनगर के शिलाखंडों से भरे खंडहर, एक राजधानी जो कभी रोम से होड़ लेती थी।",
      alt: "सूर्यास्त के समय हम्पी में मंदिरों के खंडहरों के बीच पत्थर का रथ",
    },
    {
      name: "अलप्पुझा",
      region: "केरल",
      kind: "बैकवॉटर",
      blurb: "धान के खेतों और ताड़ से घिरी नहरों के बीच छप्पर वाली हाउसबोट पर तैरते चलिए।",
      alt: "शाम के समय ताड़ से घिरे केरल के बैकवॉटर में छप्पर वाली हाउसबोट",
    },
    {
      name: "लद्दाख",
      region: "हिमालय",
      kind: "मठ",
      blurb: "सफ़ेद गोम्पा, प्रार्थना-ध्वज और अनंत आकाश के नीचे ऊँचे दर्रे।",
      alt: "प्रार्थना-ध्वजों और बर्फ़ीली चोटियों के साथ लद्दाख में पहाड़ी पर बना सफ़ेद मठ",
    },
    {
      name: "मदुरै",
      region: "तमिलनाडु",
      kind: "मंदिरों का नगर",
      blurb: "हज़ारों रंगे हुए देवताओं और द्वारपालों से भरे ऊँचे गोपुरम।",
      alt: "मदुरै के मीनाक्षी मंदिर का चटख रंगों से रंगा गोपुरम",
    },
  ],
  culture: [
    {
      title: "त्योहार",
      text: "दिवाली के दीये, होली के रंग, दुर्गा पूजा के पंडाल और ओणम की नौका दौड़ पूरे साल को भर देते हैं।",
    },
    {
      title: "नृत्य और संगीत",
      text: "भरतनाट्यम, कथक, कथकली और ओडिसी लय और मुद्राओं के ज़रिए सदियों पुरानी कहानियाँ सुनाते हैं।",
    },
    {
      title: "शिल्प",
      text: "बनारसी रेशम, पश्मीना, मधुबनी चित्रकला और जयपुर की ब्लू पॉटरी, जो आज भी हाथ से बनती हैं।",
    },
    {
      title: "खान-पान",
      text: "लखनऊ के कबाब से लेकर केले के पत्ते पर परोसी केरल की सद्या तक, हर क्षेत्र का खाना पकाने का अपना तरीक़ा है।",
    },
  ],
  trails: [
    { title: "मुग़ल अजूबे", route: "दिल्ली · आगरा · फ़तेहपुर सीकरी", theme: "विरासत" },
    { title: "रेगिस्तान के रजवाड़े", route: "जयपुर · जोधपुर · जैसलमेर", theme: "विरासत" },
    { title: "दक्षिण के मंदिरों की राह", route: "मदुरै · तंजावुर · महाबलीपुरम", theme: "संस्कृति" },
    { title: "दुनिया की छत", route: "लेह · नुब्रा · पैंगोंग", theme: "प्रकृति" },
    { title: "तट और बैकवॉटर", route: "कोच्चि · अलप्पुझा · वर्कला", theme: "प्रकृति" },
    { title: "गंगा के साथ-साथ", route: "ऋषिकेश · वाराणसी · कोलकाता", theme: "संस्कृति" },
  ],
};

const exploreEn = {
  metaTitle: "Explore India — interactive map of states and destinations | Bharat Darshan",
  metaDescription:
    "Click any Indian state on the map, then filter destinations by beaches, mountains, wildlife, heritage, adventure, spirituality and cities.",
  eyebrow: "Explore India",
  title: "Twenty-eight states, eight union territories, one map",
  text: "Hover over a state to see how many places we cover, click it to open its page, or tap a dot to jump straight to a destination.",
  searchPlaceholder: "Search by place, state or category…",
  searchLabel: "Search destinations",
  clearSearch: "Clear search",
  filterCategory: "Filter by category",
  allCategories: "All categories",
  filterRegion: "Filter by region",
  allRegions: "All regions",
  mapLabel: "Map of India. Choose a state to open its page.",
  places: (n: number) => `${n} place${n === 1 ? "" : "s"}`,
  openStatePage: "Open state page",
  legendMost: "6+ places",
  legendDot: "destination",
  summary: (n: number, category?: string, region?: string, query?: string) =>
    `${n} ${n === 1 ? "place" : "places"}` +
    (category ? ` for ${category.toLowerCase()}` : "") +
    (region ? ` in ${region} India` : "") +
    (query ? ` matching “${query}”` : ""),
  emptyTitle: "Nothing matches yet",
  emptyText:
    "Try a broader search or clear a filter. You can also search festivals, food and culture across the whole site.",
  clearFilters: "Clear filters",
  searchEverything: "Search everything",
  browseByState: "Browse by state",
};

export type ExploreText = typeof exploreEn;

const exploreHi: ExploreText = {
  metaTitle: "भारत की खोज — राज्यों और जगहों का इंटरैक्टिव नक्शा | भारत दर्शन",
  metaDescription:
    "नक्शे पर किसी भी भारतीय राज्य पर क्लिक करें, फिर जगहों को समुद्र तट, पहाड़, वन्यजीव, विरासत, रोमांच, अध्यात्म और शहरों के हिसाब से छाँटें।",
  eyebrow: "भारत की खोज",
  title: "अट्ठाईस राज्य, आठ केंद्रशासित प्रदेश, एक नक्शा",
  text: "किसी राज्य पर माउस ले जाकर देखें कि हम वहाँ की कितनी जगहें बताते हैं, उसका पेज खोलने के लिए क्लिक करें, या सीधे किसी जगह पर जाने के लिए बिंदु पर टैप करें।",
  searchPlaceholder: "जगह, राज्य या श्रेणी से खोजें…",
  searchLabel: "जगहें खोजें",
  clearSearch: "खोज साफ़ करें",
  filterCategory: "श्रेणी से छाँटें",
  allCategories: "सभी श्रेणियाँ",
  filterRegion: "क्षेत्र से छाँटें",
  allRegions: "सभी क्षेत्र",
  mapLabel: "भारत का नक्शा। किसी राज्य का पेज खोलने के लिए उसे चुनें।",
  places: (n) => `${n} ${n === 1 ? "जगह" : "जगहें"}`,
  openStatePage: "राज्य का पेज खोलें",
  legendMost: "6+ जगहें",
  legendDot: "जगह",
  summary: (n, category, region, query) =>
    [
      region ? `${region} भारत में` : "",
      query ? `“${query}” से मिलती` : "",
      category ? `${category} की` : "",
      `${n} ${n === 1 ? "जगह" : "जगहें"}`,
    ]
      .filter(Boolean)
      .join(" "),
  emptyTitle: "अभी कुछ नहीं मिला",
  emptyText:
    "खोज को थोड़ा व्यापक करें या कोई फ़िल्टर हटाएँ। आप पूरी साइट पर त्योहार, खान-पान और संस्कृति भी खोज सकते हैं।",
  clearFilters: "फ़िल्टर हटाएँ",
  searchEverything: "सब कुछ खोजें",
  browseByState: "राज्य के अनुसार देखें",
};

export const exploreText = { en: exploreEn, hi: exploreHi };
