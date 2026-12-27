import type { CultureEntry } from "./types";

export { cultureCategoryLabels } from "./labels";

export const cultureEntries: CultureEntry[] = [
  // Festivals (the full calendar lives in festivals.ts)
  {
    id: "diwali",
    name: "Diwali",
    category: "festivals",
    region: "North",
    stateIds: ["uttar-pradesh", "rajasthan", "gujarat", "maharashtra", "delhi", "punjab"],
    summary: "The festival of lights, celebrating the victory of light over darkness.",
    description:
      "Over five days in October or November, homes are cleaned and lit with clay diyas, rangoli patterns decorate doorways, families worship Lakshmi and share sweets. It marks Rama's return to Ayodhya in much of the north and is also significant for Jains and Sikhs.",
    facts: [
      "Sikhs celebrate Bandi Chhor Divas on the same day.",
      "For Jains, Diwali marks the nirvana of Mahavira.",
      "In Gujarat, the day after Diwali is the new year.",
    ],
    wiki: "Diwali",
  },
  {
    id: "durga-puja",
    name: "Durga Puja",
    category: "festivals",
    region: "East",
    stateIds: ["west-bengal", "assam", "odisha", "tripura"],
    summary: "Bengal's grand autumn celebration of the goddess Durga.",
    description:
      "For ten days, neighbourhoods build elaborate pandals housing clay images of Durga slaying the buffalo demon Mahishasura. The festival ends with immersion processions to the river.",
    facts: [
      "Durga Puja in Kolkata was inscribed on UNESCO's intangible heritage list in 2021.",
      "Many idols are sculpted in Kumartuli, Kolkata's potters' quarter.",
      "Pandal designs often take themes from art, architecture and current events.",
    ],
    wiki: "Durga Puja",
  },
  {
    id: "onam",
    name: "Onam",
    category: "festivals",
    region: "South",
    stateIds: ["kerala"],
    summary: "Kerala's harvest festival of flower carpets and feasts.",
    description:
      "Onam welcomes the legendary king Mahabali back to his people. Families lay pookalam flower carpets, prepare a sadya feast on banana leaves and race snake boats on the backwaters.",
    facts: [
      "A full sadya can include more than 20 dishes.",
      "Pulikali performers paint themselves as tigers.",
      "It falls in the Malayalam month of Chingam (August–September).",
    ],
    wiki: "Onam",
  },
  {
    id: "hornbill-festival",
    name: "Hornbill Festival",
    category: "festivals",
    region: "Northeast",
    stateIds: ["nagaland"],
    summary: "A festival of festivals bringing all Naga tribes together.",
    description:
      "Held each December at Kisama heritage village near Kohima, it showcases the dances, songs, crafts, sports and food of Nagaland's tribes in one place.",
    facts: [
      "It is named after the hornbill, revered in Naga folklore.",
      "It runs from 1 to 10 December.",
      "Each tribe has its own morung (traditional house) at the venue.",
    ],
    wiki: "Hornbill Festival",
  },
  // Cuisine
  {
    id: "awadhi-cuisine",
    name: "Awadhi cuisine",
    category: "cuisine",
    region: "North",
    stateIds: ["uttar-pradesh"],
    summary: "Lucknow's slow-cooked royal kitchen.",
    description:
      "Shaped by the Nawabs of Awadh, this cuisine is known for dum cooking in sealed pots, delicate kebabs such as the galouti, and fragrant biryanis.",
    facts: [
      "Galouti kebab is said to have been created for a toothless nawab.",
      "Dum pukht means 'breathing in' — food cooked in its own steam.",
      "Lucknow was named a UNESCO Creative City of Gastronomy in 2025.",
    ],
    wiki: "Awadhi cuisine",
  },
  {
    id: "kerala-cuisine",
    name: "Kerala cuisine",
    category: "cuisine",
    region: "South",
    stateIds: ["kerala"],
    summary: "Coconut, curry leaf and the spice coast.",
    description:
      "Kerala's food draws on coconut, black pepper, cardamom and fresh seafood, with Syrian Christian, Mappila Muslim and Hindu traditions each adding their own dishes.",
    facts: [
      "Black pepper from Kerala drew traders from Rome and Arabia.",
      "The sadya is traditionally eaten with the right hand on a banana leaf.",
      "Appam is made with fermented rice batter and coconut milk.",
    ],
    wiki: "Cuisine of Kerala",
  },
  {
    id: "bengali-cuisine",
    name: "Bengali cuisine",
    category: "cuisine",
    region: "East",
    stateIds: ["west-bengal", "tripura"],
    summary: "Fish, rice, mustard and an extraordinary sweet tooth.",
    description:
      "A coursed meal moving from bitter to sweet, with mustard-oil fish curries, panch phoron spice blends and sweets made from chhena.",
    facts: [
      "Panch phoron is a blend of five whole spices.",
      "A Bengali meal traditionally begins with something bitter, such as shukto.",
      "Rosogolla received a Geographical Indication tag for West Bengal in 2017.",
    ],
    wiki: "Bengali cuisine",
  },
  {
    id: "gujarati-cuisine",
    name: "Gujarati thali",
    category: "cuisine",
    region: "West",
    stateIds: ["gujarat"],
    summary: "Sweet, salty and tangy in one vegetarian plate.",
    description:
      "A Gujarati thali balances sweet, sour and spicy dishes: dal, kadhi, farsan snacks such as dhokla, rotli and seasonal vegetables.",
    facts: [
      "Jaggery is often added to dals for a sweet note.",
      "Farsan refers to savoury snacks served with meals.",
      "Many dishes are steamed rather than fried.",
    ],
    wiki: "Gujarati cuisine",
  },
  // Clothing
  {
    id: "saree",
    name: "The saree",
    category: "clothing",
    region: "South",
    stateIds: ["tamil-nadu", "west-bengal", "uttar-pradesh", "karnataka", "odisha"],
    summary: "Six to nine yards of unstitched fabric, draped in a hundred ways.",
    description:
      "One of the oldest garments still worn, the saree is draped differently from region to region, from the Bengali style with a key bunch to the Maharashtrian nauvari.",
    facts: [
      "Kanjeevaram silk sarees often have contrasting borders woven separately.",
      "Banarasi sarees use gold and silver brocade.",
      "There are more than 80 recorded draping styles.",
    ],
    wiki: "Sari",
  },
  {
    id: "mekhela-chador",
    name: "Mekhela chador",
    category: "clothing",
    region: "Northeast",
    stateIds: ["assam"],
    summary: "Assam's two-piece silk drape.",
    description:
      "Worn by Assamese women, it pairs a cylindrical lower garment with a draped upper cloth, often woven in golden muga silk.",
    facts: [
      "Muga silk is produced only in Assam.",
      "Muga is known for its natural golden sheen.",
      "Weaving is done on traditional looms in many households.",
    ],
    wiki: "Mekhela chador",
  },
  {
    id: "pheran",
    name: "Pheran",
    category: "clothing",
    region: "North",
    stateIds: ["jammu-kashmir"],
    summary: "Kashmir's loose winter gown.",
    description:
      "A long woollen gown worn by men and women in Kashmir, roomy enough to hold a kangri fire-pot underneath for warmth.",
    facts: [
      "The kangri is a wicker-wrapped clay pot filled with embers.",
      "Pherans are often decorated with tilla embroidery.",
      "It is worn through the cold months.",
    ],
    wiki: "Pheran",
  },
  {
    id: "mundu",
    name: "Mundu & veshti",
    category: "clothing",
    region: "South",
    stateIds: ["kerala", "tamil-nadu"],
    summary: "The white wrap of the south.",
    description:
      "A white or off-white cotton cloth wrapped at the waist, worn in Kerala and Tamil Nadu, often with a gold kasavu border on special occasions.",
    facts: [
      "It can be folded up to knee length in the heat.",
      "The Kerala kasavu saree shares the same gold border.",
      "It is still common daily wear in villages.",
    ],
    wiki: "Mundu",
  },
  // Dance
  {
    id: "bharatanatyam",
    name: "Bharatanatyam",
    category: "dance",
    region: "South",
    stateIds: ["tamil-nadu"],
    summary: "Tamil Nadu's classical dance of geometry and expression.",
    description:
      "One of India's oldest classical forms, combining crisp footwork in a half-seated posture (aramandi) with expressive storytelling through hand gestures and the eyes.",
    facts: [
      "Its codified forms draw on the Natya Shastra.",
      "The modern repertoire was organised by the Thanjavur Quartet in the 19th century.",
      "Rukmini Devi Arundale helped revive it in the 20th century.",
    ],
    wiki: "Bharatanatyam",
  },
  {
    id: "kathakali",
    name: "Kathakali",
    category: "dance",
    region: "South",
    stateIds: ["kerala"],
    summary: "Painted faces and epic dance-drama from Kerala.",
    description:
      "Performers in elaborate costumes and green, red or black facial make-up enact stories from the Ramayana and Mahabharata, traditionally through the night.",
    facts: [
      "Make-up can take several hours to apply.",
      "Actors train their eye movements for years.",
      "Green paint (pacha) represents noble characters.",
    ],
    wiki: "Kathakali",
  },
  {
    id: "kathak",
    name: "Kathak",
    category: "dance",
    region: "North",
    stateIds: ["uttar-pradesh", "rajasthan"],
    summary: "Storytelling dance of spins and ankle bells.",
    description:
      "Kathak grew from wandering storytellers and was refined in Hindu temples and Mughal courts. Its hallmarks are rapid footwork, chakkars (spins) and improvised rhythm.",
    facts: [
      "Dancers can wear more than 100 bells on each ankle.",
      "The Lucknow, Jaipur and Banaras gharanas are the main schools.",
      "Its name comes from katha, meaning story.",
    ],
    wiki: "Kathak",
  },
  {
    id: "odissi",
    name: "Odissi",
    category: "dance",
    region: "East",
    stateIds: ["odisha"],
    summary: "Sculpture in motion from Odisha's temples.",
    description:
      "Odissi is known for the tribhangi posture that bends the body in three places, echoing temple sculptures such as those at Konark.",
    facts: [
      "Archaeological evidence for it dates back to the 2nd century BCE.",
      "It was traditionally performed by maharis (temple dancers).",
      "Kelucharan Mohapatra was central to its revival.",
    ],
    wiki: "Odissi",
  },
  {
    id: "bhangra",
    name: "Bhangra",
    category: "dance",
    region: "North",
    stateIds: ["punjab", "chandigarh", "haryana"],
    summary: "Punjab's exuberant harvest dance.",
    description:
      "Danced to the dhol drum at the Vaisakhi harvest, bhangra is all energy: jumps, shoulder lifts and joyous shouts of 'balle balle'.",
    facts: [
      "Women traditionally perform the related giddha.",
      "It is now a global music and dance genre.",
      "The dhol is played with two different sticks.",
    ],
    wiki: "Bhangra (dance)",
  },
  {
    id: "bihu",
    name: "Bihu dance",
    category: "dance",
    region: "Northeast",
    stateIds: ["assam"],
    summary: "Assam's spring dance of youth and courtship.",
    description:
      "Performed during Rongali Bihu in April, with brisk steps, hip movements and the music of the dhol, pepa (buffalo-horn pipe) and gogona.",
    facts: [
      "There are three Bihu festivals a year.",
      "Over 11,000 performers set a Guinness record in 2023.",
      "The pepa is made from buffalo horn.",
    ],
    wiki: "Bihu dance",
  },
  {
    id: "ghoomar",
    name: "Ghoomar",
    category: "dance",
    region: "West",
    stateIds: ["rajasthan"],
    summary: "Swirling skirts of Rajasthan.",
    description:
      "A graceful dance by women in flowing ghagras, turning in circles so the skirts flare. It is danced at weddings and festivals.",
    facts: [
      "It was introduced by the Bhil tribe and adopted by Rajput royalty.",
      "Dancers often keep their faces veiled.",
      "Ghagras can be several metres wide at the hem.",
    ],
    wiki: "Ghoomar",
  },
  // Music & performing arts
  {
    id: "hindustani",
    name: "Hindustani classical music",
    category: "music",
    region: "North",
    stateIds: ["uttar-pradesh", "maharashtra", "west-bengal", "delhi", "madhya-pradesh"],
    summary: "Ragas that change with the time of day.",
    description:
      "North India's classical tradition, built on raga (melody) and tala (rhythm), passed down through gharanas. Ragas are associated with particular times of day and seasons.",
    facts: [
      "The sitar, sarod and tabla are its iconic instruments.",
      "Khayal and dhrupad are major vocal forms.",
      "Teaching follows the guru–shishya tradition.",
    ],
    wiki: "Hindustani classical music",
  },
  {
    id: "carnatic",
    name: "Carnatic music",
    category: "music",
    region: "South",
    stateIds: ["tamil-nadu", "karnataka", "andhra-pradesh", "kerala"],
    summary: "South India's devotional classical music.",
    description:
      "A song-centred tradition shaped by composers such as Tyagaraja. Chennai's December music season hosts hundreds of concerts.",
    facts: [
      "Purandara Dasa is called the father of Carnatic music.",
      "The veena and mridangam are central instruments.",
      "The Chennai season is one of the largest music festivals anywhere.",
    ],
    wiki: "Carnatic music",
  },
  {
    id: "baul",
    name: "Baul songs",
    category: "music",
    region: "East",
    stateIds: ["west-bengal"],
    summary: "Wandering minstrels of Bengal.",
    description:
      "Mystic singers who travel with the one-stringed ektara, singing of the divine within. The tradition influenced Rabindranath Tagore.",
    facts: [
      "UNESCO listed Baul songs as intangible heritage in 2008.",
      "The Joydeb Kenduli mela in January is a major gathering.",
      "Lalon Fakir is the best known Baul poet.",
    ],
    wiki: "Baul",
  },
  {
    id: "yakshagana",
    name: "Yakshagana",
    category: "music",
    region: "South",
    stateIds: ["karnataka"],
    summary: "All-night theatre of the Karnataka coast.",
    description:
      "A form of dance-drama with song, drums, spectacular headgear and improvised dialogue, performed in open fields after the harvest.",
    facts: [
      "The bhagavata singer leads the performance.",
      "Performances often run from dusk to dawn.",
      "Stories come from the Puranas and epics.",
    ],
    wiki: "Yakshagana",
  },
  // Crafts
  {
    id: "madhubani",
    name: "Madhubani painting",
    category: "crafts",
    region: "East",
    stateIds: ["bihar"],
    summary: "Bold folk art from Mithila.",
    description:
      "Traditionally painted by women on walls for weddings and festivals, with dense line patterns, natural colours and themes of nature and gods.",
    facts: [
      "It is also called Mithila art.",
      "It received a Geographical Indication tag.",
      "No space is left empty in a traditional composition.",
    ],
    wiki: "Madhubani art",
  },
  {
    id: "blue-pottery",
    name: "Jaipur blue pottery",
    category: "crafts",
    region: "West",
    stateIds: ["rajasthan"],
    summary: "Turquoise-glazed ceramics without clay.",
    description:
      "Made from quartz powder, powdered glass and fuller's earth rather than clay, and painted with Persian-inspired cobalt blue designs.",
    facts: [
      "It is fired at low temperatures.",
      "The technique arrived via Persia and Central Asia.",
      "Kripal Singh Shekhawat revived it in the 20th century.",
    ],
    wiki: "Blue Pottery of Jaipur",
  },
  {
    id: "pashmina",
    name: "Pashmina",
    category: "crafts",
    region: "North",
    stateIds: ["jammu-kashmir", "ladakh"],
    summary: "Featherlight wool from the Changthangi goat.",
    description:
      "Fine wool from goats of the Changthang plateau is hand-spun and woven in Kashmir into shawls, sometimes with years of sozni embroidery.",
    facts: [
      "Pashmina fibres are around 12–16 microns thick.",
      "Kani shawls are woven with small wooden bobbins.",
      "Kashmir pashmina has a GI tag.",
    ],
    wiki: "Pashmina",
  },
  {
    id: "dhokra",
    name: "Dhokra metal casting",
    category: "crafts",
    region: "Central",
    stateIds: ["chhattisgarh", "west-bengal", "odisha", "jharkhand"],
    summary: "A 4,000-year-old lost-wax casting technique.",
    description:
      "Artisans shape figures in wax over a clay core, cover them in clay and pour in molten brass, so each piece is unique.",
    facts: [
      "The Mohenjo-daro 'Dancing Girl' was made using a similar method.",
      "Each mould is broken to release the casting.",
      "Bastar and Bengal have distinct styles.",
    ],
    wiki: "Dhokra",
  },
  {
    id: "pattachitra",
    name: "Pattachitra",
    category: "crafts",
    region: "East",
    stateIds: ["odisha", "west-bengal"],
    summary: "Cloth scroll painting of Odisha.",
    description:
      "Paintings on treated cloth with natural colours, depicting Jagannath and myths in fine detail, from the artists' village of Raghurajpur.",
    facts: [
      "Patta means cloth and chitra means picture.",
      "Colours come from conch shells, lamp soot and stones.",
      "Raghurajpur is a heritage crafts village.",
    ],
    wiki: "Pattachitra",
  },
  {
    id: "kanjeevaram",
    name: "Kanjeevaram silk",
    category: "crafts",
    region: "South",
    stateIds: ["tamil-nadu"],
    summary: "Temple-town silk with zari borders.",
    description:
      "Heavy mulberry silk sarees woven in Kanchipuram, with temple-inspired motifs and borders interlocked with the body.",
    facts: [
      "A saree can take two weeks or more to weave.",
      "It has a Geographical Indication tag.",
      "Motifs include temple towers and peacocks.",
    ],
    wiki: "Kanchipuram silk sari",
  },
  // Languages
  {
    id: "tamil-language",
    name: "Tamil",
    category: "languages",
    region: "South",
    stateIds: ["tamil-nadu", "puducherry"],
    summary: "One of the world's oldest living classical languages.",
    description:
      "Tamil has a literary tradition over 2,000 years old, from Sangam poetry to modern cinema, and is spoken by more than 80 million people.",
    facts: [
      "It was the first language declared classical by India in 2004.",
      "The Tirukkural has been translated into dozens of languages.",
      "It is an official language in Sri Lanka and Singapore too.",
    ],
    wiki: "Tamil language",
  },
  {
    id: "sanskrit",
    name: "Sanskrit",
    category: "languages",
    region: "North",
    stateIds: ["uttar-pradesh", "uttarakhand"],
    summary: "The classical language of the Vedas.",
    description:
      "The language of the Vedas, epics and much of India's philosophy and science, whose grammar was codified by Panini around the 4th century BCE.",
    facts: [
      "Panini's grammar has nearly 4,000 rules.",
      "Many Indian languages borrow its vocabulary.",
      "It is one of India's 22 scheduled languages.",
    ],
    wiki: "Sanskrit",
  },
  {
    id: "scripts-of-india",
    name: "Brahmic scripts",
    category: "languages",
    region: "Central",
    stateIds: [],
    summary: "A family of scripts descended from Brahmi.",
    description:
      "Devanagari, Bengali, Tamil, Telugu, Kannada, Gujarati and many more scripts descend from the ancient Brahmi script used in Ashoka's edicts.",
    facts: [
      "Ashoka's edicts are among the earliest Brahmi inscriptions.",
      "Indian banknotes show amounts in 15 languages.",
      "Scripts of Southeast Asia, such as Thai, share the same root.",
    ],
    wiki: "Brahmic scripts",
  },
  // Customs
  {
    id: "rangoli",
    name: "Rangoli & kolam",
    category: "customs",
    region: "South",
    stateIds: ["tamil-nadu", "maharashtra", "gujarat", "karnataka"],
    summary: "Daily welcome patterns at the threshold.",
    description:
      "Women draw geometric patterns with rice flour or coloured powder outside homes. In Tamil Nadu the daily kolam is made at dawn and also feeds ants and birds.",
    facts: [
      "Kolam uses a grid of dots.",
      "Patterns become elaborate during Pongal and Diwali.",
      "Rice-flour kolams are an act of generosity to small creatures.",
    ],
    wiki: "Rangoli",
  },
  {
    id: "namaste",
    name: "Namaste",
    category: "customs",
    region: "North",
    stateIds: [],
    summary: "The bow to the divine in each other.",
    description:
      "Palms pressed together and a slight bow form the common greeting across India, used for hello, goodbye and thanks.",
    facts: [
      "The word comes from Sanskrit: 'I bow to you'.",
      "In the south, vanakkam is used in Tamil.",
      "Touching elders' feet is a further sign of respect.",
    ],
    wiki: "Namaste",
  },
  {
    id: "langar",
    name: "Langar",
    category: "customs",
    region: "North",
    stateIds: ["punjab", "chandigarh", "delhi"],
    summary: "The free community kitchen of the gurdwara.",
    description:
      "Started by Guru Nanak, langar serves a free vegetarian meal to everyone who comes, all seated together on the floor regardless of caste, creed or status.",
    facts: [
      "Volunteers do all the cooking and cleaning.",
      "Sitting together symbolises equality.",
      "Amritsar's Golden Temple runs one of the largest.",
    ],
    wiki: "Langar (Sikhism)",
  },
  {
    id: "mehndi",
    name: "Mehndi",
    category: "customs",
    region: "North",
    stateIds: ["rajasthan", "punjab", "uttar-pradesh"],
    summary: "Henna art for celebrations.",
    description:
      "Intricate henna designs on hands and feet are applied before weddings and festivals such as Karva Chauth and Teej.",
    facts: [
      "Rajasthan's Sojat henna has a GI tag.",
      "Brides sometimes hide the groom's name in the design.",
      "Darker stains are said to bring luck.",
    ],
    wiki: "Mehndi",
  },
  {
    id: "yoga",
    name: "Yoga",
    category: "customs",
    region: "North",
    stateIds: ["uttarakhand"],
    summary: "An ancient practice of body, breath and mind.",
    description:
      "Systematised by Patanjali in the Yoga Sutras, yoga is practised daily by millions. International Day of Yoga is held on 21 June.",
    facts: [
      "UNESCO inscribed yoga as intangible heritage in 2016.",
      "Rishikesh calls itself the yoga capital of the world.",
      "Patanjali describes eight limbs of yoga.",
    ],
    wiki: "Yoga",
  },
  {
    id: "kuchipudi",
    name: "Kuchipudi",
    category: "dance",
    region: "South",
    stateIds: ["andhra-pradesh", "telangana"],
    summary: "Andhra Pradesh's classical dance-drama, named after the village where it grew.",
    description:
      "Kuchipudi combines fast footwork, expressive storytelling and dialogue. It began as dance-drama performed by Brahmin men in the village of Kuchipudi in Krishna district, and was later taken up by women and solo dancers.",
    facts: [
      "Dancers sometimes perform on the rim of a brass plate.",
      "The 17th-century saint Siddhendra Yogi is credited with shaping it.",
      "It is one of India's recognised classical dance forms.",
    ],
    wiki: "Kuchipudi",
  },
  {
    id: "kalamkari",
    name: "Kalamkari",
    category: "crafts",
    region: "South",
    stateIds: ["andhra-pradesh", "telangana"],
    summary: "Hand-painted and block-printed cotton coloured with natural dyes.",
    description:
      "In Srikalahasti, artists draw temple stories freehand with a bamboo pen, or kalam; in Machilipatnam, designs are block-printed. Both use natural dyes from plants and minerals and many rounds of washing and bleaching.",
    facts: [
      "Srikalahasti and Machilipatnam styles both have GI tags.",
      "Machilipatnam's designs were traded to Persia.",
      "Some pieces go through more than twenty stages.",
    ],
    wiki: "Kalamkari",
  },
  {
    id: "bathukamma",
    name: "Bathukamma",
    category: "festivals",
    region: "South",
    stateIds: ["telangana"],
    summary: "Telangana's flower festival celebrating women and the goddess.",
    description:
      "For nine days before Dussehra, women stack seasonal flowers into tall cones, sing and dance around them in circles, and set them afloat on lakes on the final day.",
    facts: [
      "Bathukamma means 'come alive, mother goddess'.",
      "Flowers such as celosia and senna are chosen for their colours.",
      "It is Telangana's state festival.",
    ],
    wiki: "Bathukamma",
  },
  {
    id: "pochampally-ikat",
    name: "Pochampally ikat",
    category: "crafts",
    region: "South",
    stateIds: ["telangana"],
    summary: "Geometric ikat saris woven in Bhoodan Pochampally.",
    description:
      "Threads are tied and dyed before weaving so that the pattern appears as the cloth is woven, producing sharp diamonds and lattices.",
    facts: [
      "Pochampally ikat has a GI tag.",
      "Pochampally has been called the Silk City of India.",
      "In 2021 the UN World Tourism Organization named Pochampally one of its Best Tourism Villages.",
    ],
    wiki: "Pochampally sari",
  },
  {
    id: "warli-painting",
    name: "Warli painting",
    category: "crafts",
    region: "West",
    stateIds: ["maharashtra", "dnh-dd"],
    summary: "White wall paintings of village life by the Warli people.",
    description:
      "Using rice paste on mud walls, Warli artists draw circles, triangles and lines to show farming, dancing in circles, and weddings. The paintings were traditionally made by women for marriages and harvests.",
    facts: [
      "The figures are made of two triangles joined at the tip.",
      "The artist Jivya Soma Mashe brought it worldwide fame.",
      "Warli painting has a GI tag.",
    ],
    wiki: "Warli painting",
  },
  {
    id: "goa-carnival",
    name: "Goa Carnival",
    category: "festivals",
    region: "West",
    stateIds: ["goa"],
    summary: "Four days of parades, music and King Momo before Lent.",
    description:
      "Introduced in the Portuguese era, the carnival opens with King Momo's decree to party. Floats, bands and dancers fill the streets of Panaji, Margao and Vasco before the fasting season of Lent.",
    facts: [
      "It is held in February or early March.",
      "King Momo is the carnival's mythical ruler.",
      "The festival is celebrated by Goans of all faiths.",
    ],
    wiki: "Carnival in Goa",
  },
  {
    id: "konkani",
    name: "Konkani",
    category: "languages",
    region: "West",
    stateIds: ["goa", "karnataka", "maharashtra", "kerala"],
    summary: "Goa's official language, spoken along the Konkan coast.",
    description:
      "Konkani is spoken in Goa and the coastal regions of Karnataka, Maharashtra and Kerala, and is written in Devanagari, Roman, Kannada and Malayalam scripts depending on the community.",
    facts: [
      "It was added to the Eighth Schedule in 1992.",
      "It is one of the few Indian languages written in several scripts.",
      "Goan tiatr theatre is performed in Konkani.",
    ],
    wiki: "Konkani language",
  },
  {
    id: "phulkari",
    name: "Phulkari",
    category: "crafts",
    region: "North",
    stateIds: ["punjab", "haryana", "chandigarh"],
    summary: "Bright silk-thread embroidery of Punjab and Haryana.",
    description:
      "Phulkari, 'flower work', is darned on the back of hand-spun cotton with untwisted silk floss. Densely covered pieces called baghs were made by mothers and grandmothers for a bride's trousseau.",
    facts: [
      "Phulkari has a GI tag for Punjab, Haryana and Rajasthan.",
      "A bagh can take months to complete.",
      "The stitch is worked from the back of the fabric.",
    ],
    wiki: "Phulkari",
  },
  {
    id: "haryanvi",
    name: "Haryanvi",
    category: "languages",
    region: "North",
    stateIds: ["haryana", "delhi"],
    summary: "The earthy language of Haryana's villages and its popular songs.",
    description:
      "Haryanvi is spoken across Haryana and in parts of Delhi. It has a rich tradition of folk theatre called saang, ragini songs, and today a booming music video industry.",
    facts: [
      "It is often grouped with Western Hindi.",
      "Ragini songs tell stories of love and valour.",
      "Saang performers once travelled from village to village.",
    ],
    wiki: "Haryanvi language",
  },
  {
    id: "nati",
    name: "Nati",
    category: "dance",
    region: "North",
    stateIds: ["himachal-pradesh"],
    summary: "Himachal's circle dance for village fairs and festivals.",
    description:
      "Dancers hold hands in long lines or circles and move in slow, graceful steps to drums and wind instruments. It is danced at Kullu Dussehra and village fairs.",
    facts: [
      "Kullu Nati is in the Guinness World Records for the largest folk dance.",
      "It is danced by men and women.",
      "Dancers wear woollen caps and shawls.",
    ],
    wiki: "Nati (dance)",
  },
  {
    id: "kullu-shawl",
    name: "Kullu shawl",
    category: "crafts",
    region: "North",
    stateIds: ["himachal-pradesh"],
    summary: "Woollen shawls with bright geometric borders from the Kullu valley.",
    description:
      "Woven on handlooms from sheep wool, pashmina or angora, Kullu shawls are known for their bands of geometric patterns in bright colours.",
    facts: [
      "Kullu shawls received a GI tag in 2004.",
      "Many patterns came from weavers who moved from Bushahr.",
      "Weaving cooperatives support thousands of families.",
    ],
    wiki: "Kullu shawl",
  },
  {
    id: "thangka",
    name: "Thangka",
    category: "crafts",
    region: "Northeast",
    stateIds: ["sikkim", "ladakh", "arunachal-pradesh", "himachal-pradesh"],
    summary: "Buddhist scroll paintings used for teaching and meditation.",
    description:
      "Thangkas are painted on cotton or silk with mineral pigments, following strict rules of proportion. They show deities, mandalas and the life of the Buddha, and are hung in monasteries and homes.",
    facts: [
      "Giant thangkas are unrolled on festival days, such as at Hemis.",
      "Painters train for years under a master.",
      "Some pigments are ground from minerals and gold.",
    ],
    wiki: "Thangka",
  },
  {
    id: "lepcha",
    name: "Lepcha heritage",
    category: "customs",
    region: "Northeast",
    stateIds: ["sikkim", "west-bengal"],
    summary: "The traditions of Sikkim's earliest inhabitants.",
    description:
      "The Lepcha people, who call themselves Rongkup, revere Kanchenjunga as a guardian deity. Dzongu in North Sikkim is reserved for Lepchas to protect their land and way of life.",
    facts: [
      "The Lepcha have their own script.",
      "Many Lepcha festivals honour mountains, lakes and rivers.",
      "Their bamboo crafts and weaving are distinctive.",
    ],
    wiki: "Lepcha people",
  },
  {
    id: "kolkali",
    name: "Kolkali",
    category: "dance",
    region: "Islands",
    stateIds: ["lakshadweep", "kerala"],
    summary: "A rhythmic stick dance of Lakshadweep and Malabar.",
    description:
      "Men dance in a circle, striking short sticks together in time with songs. The pace gradually quickens until the dancers are moving at speed.",
    facts: [
      "It is performed at weddings and festivals.",
      "Lakshadweep's Parichakali dance uses shields and swords.",
      "Songs are sung in Malayalam.",
    ],
    wiki: "Kolkali",
  },
  {
    id: "andamanese-languages",
    name: "Andamanese languages",
    category: "languages",
    region: "Islands",
    stateIds: ["andaman-nicobar"],
    summary: "Some of the world's most endangered languages.",
    description:
      "The Great Andamanese, Jarawa, Onge and Sentinelese peoples speak languages that are unrelated to any other on the mainland. Several Great Andamanese languages have already disappeared.",
    facts: [
      "The last speaker of the Bo language died in 2010.",
      "Andamanese peoples are among the earliest humans to have settled in South Asia.",
      "The law protects the Jarawa and Sentinelese from outside contact.",
    ],
    wiki: "Andamanese languages",
  },
  {
    id: "nicobarese",
    name: "Nicobarese life",
    category: "customs",
    region: "Islands",
    stateIds: ["andaman-nicobar"],
    summary: "Community life on the Nicobar Islands.",
    description:
      "Nicobarese families live in extended household groups and traditionally built raised huts on stilts. Land and coconut groves are shared, and canoe races and community feasts are central to island life.",
    facts: [
      "Coconuts were once used as currency.",
      "Most Nicobar islands are closed to visitors.",
      "Many villages were rebuilt after the 2004 tsunami.",
    ],
    wiki: "Nicobarese people",
  },
  {
    id: "chanderi",
    name: "Chanderi sari",
    category: "crafts",
    region: "Central",
    stateIds: ["madhya-pradesh"],
    summary: "Sheer, light saris woven in the old town of Chanderi.",
    description:
      "Weavers in Chanderi combine silk and cotton into fabric so fine it is almost transparent, with gold zari borders and small motifs called butis.",
    facts: [
      "Chanderi weaving has a GI tag.",
      "The weaving tradition goes back centuries.",
      "Popular motifs include coins, flowers and peacocks.",
    ],
    wiki: "Chanderi sari",
  },
  {
    id: "manipuri-dance",
    name: "Manipuri dance",
    category: "dance",
    region: "Northeast",
    stateIds: ["manipur"],
    summary: "A gentle, devotional classical dance of Manipur.",
    description:
      "Manipuri dance, or Jagoi, is known for its soft, flowing movements and its Ras Lila performances of the love of Krishna and Radha. Dancers wear stiff, barrel-shaped skirts called potloi.",
    facts: [
      "Dancers' feet never strike the ground hard.",
      "The Pung Cholom drum dance is performed alongside it.",
      "Rabindranath Tagore introduced it at Santiniketan.",
    ],
    wiki: "Manipuri dance",
  },
  {
    id: "thang-ta",
    name: "Thang-ta",
    category: "customs",
    region: "Northeast",
    stateIds: ["manipur"],
    summary: "Manipur's martial art of the sword and spear.",
    description:
      "Thang-ta, from the words for sword and spear, was the fighting art of the Meitei kings. Today it is practised as a sport and in ritual and dance displays.",
    facts: [
      "It was banned under British rule and revived after Independence.",
      "Movements are linked to breathing control.",
      "It is now a competitive sport in India.",
    ],
    wiki: "Thang Ta",
  },
  {
    id: "wangala",
    name: "Wangala",
    category: "festivals",
    region: "Northeast",
    stateIds: ["meghalaya"],
    summary: "The Garo harvest festival of a hundred drums.",
    description:
      "After the harvest, the Garo people thank Saljong, the Sun god, with drumming, dance and rice beer. The festival is famous for its 100-drum performances.",
    facts: [
      "It takes place in November.",
      "Dancers move in two lines to the drums.",
      "The festival marks the end of the farming year.",
    ],
    wiki: "Wangala",
  },
  {
    id: "cheraw",
    name: "Cheraw",
    category: "dance",
    region: "Northeast",
    stateIds: ["mizoram"],
    summary: "Mizoram's bamboo dance.",
    description:
      "Men sit facing each other and clap long bamboo poles together in rhythm, while women dance nimbly in and out between them.",
    facts: [
      "It is one of the oldest Mizo dances.",
      "It is performed at Chapchar Kut and other festivals.",
      "The poles are opened and closed in time with gongs.",
    ],
    wiki: "Cheraw (dance)",
  },
  {
    id: "apatani",
    name: "Apatani farming",
    category: "customs",
    region: "Northeast",
    stateIds: ["arunachal-pradesh"],
    summary: "Rice and fish farmed together in the Ziro valley.",
    description:
      "The Apatani people grow rice and raise fish in the same terraced fields, irrigated by channels from the hills, without draught animals or machines. The landscape is on UNESCO's tentative World Heritage list.",
    facts: [
      "The Myoko and Dree festivals follow the farming cycle.",
      "Pine and bamboo groves are carefully managed by each family.",
      "Facial tattoos and nose plugs on women are a past practice.",
    ],
    wiki: "Apatani people",
  },
  {
    id: "chhau",
    name: "Chhau",
    category: "dance",
    region: "East",
    stateIds: ["jharkhand", "odisha", "west-bengal"],
    summary: "A martial masked dance of eastern India.",
    description:
      "Chhau mixes martial movement, acrobatics and stories from the epics. Seraikela (Jharkhand) and Purulia (West Bengal) dancers wear masks; Mayurbhanj (Odisha) dancers do not.",
    facts: [
      "Chhau was inscribed on UNESCO's intangible heritage list in 2010.",
      "Purulia masks are made of papier-mâché.",
      "It is performed at the spring Chaitra Parva.",
    ],
    wiki: "Chhau",
  },
  {
    id: "sohrai",
    name: "Sohrai painting",
    category: "crafts",
    region: "East",
    stateIds: ["jharkhand"],
    summary: "Harvest murals painted on village walls in Hazaribagh.",
    description:
      "During the Sohrai harvest festival, women paint animals, plants and patterns on mud walls using earth colours and their fingers or twigs.",
    facts: [
      "Sohrai Khovar painting has a GI tag.",
      "Khovar wall paintings are made for weddings.",
      "Colours come from local soils.",
    ],
    wiki: "Sohrai",
  },
  {
    id: "bhojpuri",
    name: "Bhojpuri",
    category: "languages",
    region: "East",
    stateIds: ["bihar", "uttar-pradesh", "jharkhand"],
    summary: "A language spoken by tens of millions in India and abroad.",
    description:
      "Bhojpuri is spoken in western Bihar, eastern Uttar Pradesh and Jharkhand, and by descendants of indentured workers in Mauritius, Fiji, Suriname and Trinidad.",
    facts: [
      "It has a large film and music industry.",
      "Bhojpuri songs are central to Chhath celebrations.",
      "It is related to Maithili and Magahi.",
    ],
    wiki: "Bhojpuri language",
  },
  {
    id: "pandavani",
    name: "Pandavani",
    category: "music",
    region: "Central",
    stateIds: ["chhattisgarh"],
    summary: "Chhattisgarh's sung retelling of the Mahabharata.",
    description:
      "A lead singer narrates and acts out stories of the Pandavas, holding a tambura decorated with peacock feathers, while musicians accompany them.",
    facts: [
      "Teejan Bai is its most famous performer.",
      "There are two styles, Vedamati and Kapalik.",
      "Performances can last all night.",
    ],
    wiki: "Pandavani",
  },
];

export const cultureById = new Map(cultureEntries.map((entry) => [entry.id, entry]));
