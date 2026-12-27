/**
 * Virtual India media. Every item here is a real file on Wikimedia Commons, checked by hand:
 *
 * - Panoramas are genuine stitched 360° horizontal panoramas (a full circle, about 5:1).
 *   They are not full-sphere VR images, and the page says so.
 * - Videos are real footage hosted on Commons.
 * - Photo walks reuse each site's ordinary photo gallery and are labelled as photo walks,
 *   never as 360° tours.
 */

export type Panorama = {
  id: string;
  title: string;
  place: string;
  /** Link to a destination page when one exists, else to the state page. */
  destinationId?: string;
  stateId: string;
  text: string;
  file: string;
  src: string;
  /** Aspect ratio of the full panorama (width ÷ height). */
  ratio: number;
  credit: string;
  license: string;
};

export const panoramas: Panorama[] = [
  {
    id: "sikandra",
    title: "Akbar's Tomb and its southern gateway",
    place: "Sikandra, Agra",
    stateId: "uttar-pradesh",
    destinationId: "taj-mahal",
    text: "Akbar's mausoleum stands in a walled garden on the edge of Agra. It was begun in his lifetime and finished by his son Jahangir around 1613. Turn round to see the inlaid sandstone gateway with its four white minarets.",
    file: "File:Akbar Mausoleum and Southern Gateway - 360 Degree View - Sikandra - Agra 2014-05-14 3632-3641 Compress.JPG",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Akbar_Mausoleum_and_Southern_Gateway_-_360_Degree_View_-_Sikandra_-_Agra_2014-05-14_3632-3641_Compress.JPG/3840px-Akbar_Mausoleum_and_Southern_Gateway_-_360_Degree_View_-_Sikandra_-_Agra_2014-05-14_3632-3641_Compress.JPG",
    ratio: 30514 / 5770,
    credit: "Biswarup Ganguly",
    license: "CC BY 3.0",
  },
  {
    id: "purana-qila",
    title: "South-western gate of the Old Fort",
    place: "Purana Qila, New Delhi",
    stateId: "delhi",
    text: "The Purana Qila's walls date from the 16th century, when Humayun and then Sher Shah Suri built a new city here. Today the gardens inside are a quiet escape in the middle of Delhi.",
    file: "File:South-western Gate with Garden - 360 Degree View - Old Fort - New Delhi 2014-05-13 2759-2770 Compress.JPG",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/South-western_Gate_with_Garden_-_360_Degree_View_-_Old_Fort_-_New_Delhi_2014-05-13_2759-2770_Compress.JPG/3840px-South-western_Gate_with_Garden_-_360_Degree_View_-_Old_Fort_-_New_Delhi_2014-05-13_2759-2770_Compress.JPG",
    ratio: 31744 / 6316,
    credit: "Biswarup Ganguly",
    license: "CC BY 3.0",
  },
  {
    id: "hazarduari",
    title: "Hazarduari Palace and the Nizamat Fort campus",
    place: "Murshidabad",
    stateId: "west-bengal",
    text: "Murshidabad was the capital of the Nawabs of Bengal. Hazarduari, the 'palace of a thousand doors', was completed in 1837; many of its doors are false. It now houses a museum.",
    file: "File:Hazarduari Complex - 360 Degree View - Nizamat Fort Campus - Murshidabad 2017-03-28 6335-6346.tif",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Hazarduari_Complex_-_360_Degree_View_-_Nizamat_Fort_Campus_-_Murshidabad_2017-03-28_6335-6346.tif/lossy-page1-3840px-Hazarduari_Complex_-_360_Degree_View_-_Nizamat_Fort_Campus_-_Murshidabad_2017-03-28_6335-6346.tif.jpg",
    ratio: 31744 / 5818,
    credit: "Biswarup Ganguly",
    license: "CC BY 3.0",
  },
  {
    id: "indian-museum",
    title: "Buddhist art gallery, Indian Museum",
    place: "Kolkata",
    stateId: "west-bengal",
    destinationId: "indian-museum",
    text: "The Indian Museum, founded in 1814, is the oldest museum in India. This gallery on the mezzanine floor holds Buddhist sculpture.",
    file: "File:Indian Buddhist Art Exhibition - 360 Degree View - Mezzanine Floor - Indian Museum - Kolkata 2016-03-06 1876-1891.tif",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Indian_Buddhist_Art_Exhibition_-_360_Degree_View_-_Mezzanine_Floor_-_Indian_Museum_-_Kolkata_2016-03-06_1876-1891.tif/lossy-page1-3840px-Indian_Buddhist_Art_Exhibition_-_360_Degree_View_-_Mezzanine_Floor_-_Indian_Museum_-_Kolkata_2016-03-06_1876-1891.tif.jpg",
    ratio: 32256 / 6136,
    credit: "Biswarup Ganguly",
    license: "CC BY-SA 3.0",
  },
];

export type Video = {
  id: string;
  title: string;
  text: string;
  file: string;
  src: string;
  poster: string;
  /** Seconds. */
  duration: number;
  credit: string;
  license: string;
  destinationId?: string;
  cultureId?: string;
};

export const videos: Video[] = [
  {
    id: "hampi",
    title: "Destination: Hampi",
    text: "A short film about the ruins of the Vijayanagara capital, by India's tourism board.",
    file: "File:Destination - Hampi - India.webm",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/92/Destination_-_Hampi_-_India.webm",
    poster:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Destination_-_Hampi_-_India.webm/960px-Destination_-_Hampi_-_India.webm.jpg",
    duration: 30,
    credit: "Incredible India",
    license: "CC BY 3.0",
    destinationId: "hampi",
  },
  {
    id: "kathakali-rasas",
    title: "The nine rasas of Kathakali",
    text: "A master of Kathakali shows the emotions (rasas) using only his eyes and face, at a festival in Kannur.",
    file: "File:Kathakali Rasas - by Padmasree Sadanam P. V. Balakrishnan.webm",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/59/Kathakali_Rasas_-_by_Padmasree_Sadanam_P._V._Balakrishnan.webm",
    poster:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Kathakali_Rasas_-_by_Padmasree_Sadanam_P._V._Balakrishnan.webm/960px-Kathakali_Rasas_-_by_Padmasree_Sadanam_P._V._Balakrishnan.webm.jpg",
    duration: 41,
    credit: "Vinayaraj",
    license: "CC BY-SA 4.0",
    cultureId: "kathakali",
  },
  {
    id: "kathakali-kochi",
    title: "A Kathakali performance in Kochi",
    text: "A full performance at the Cochin Cultural Centre, from make-up and costume to the drama itself.",
    file: "File:Kathakali-Full Video.webm",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/85/Kathakali-Full_Video.webm",
    poster:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Kathakali-Full_Video.webm/960px-Kathakali-Full_Video.webm.jpg",
    duration: 247,
    credit: "Rainer Halama",
    license: "CC BY-SA 4.0",
    destinationId: "fort-kochi",
    cultureId: "kathakali",
  },
];

/** Destinations offered as photo walks (their Commons gallery plus the site's history). */
export const photoWalks = [
  "taj-mahal",
  "hampi",
  "konark-sun-temple",
  "khajuraho",
  "ajanta-caves",
  "amer-fort",
  "meenakshi-temple",
  "brihadisvara-temple",
  "rani-ki-vav",
  "mahabalipuram",
  "qutb-minar",
  "golden-temple",
  "jaisalmer-fort",
  "humayuns-tomb",
  "mysuru-palace",
  "victoria-memorial",
];

export type StoryChapter = { destinationId: string; era: string; title: string; text: string };

export const story = {
  title: "Five thousand years in eight places",
  text: "Scroll through India's past, from a Harappan city to a modernist capital. Each chapter is a place you can visit today.",
  chapters: [
    {
      destinationId: "dholavira",
      era: "c. 3000–1500 BCE",
      title: "A city that harvested the rain",
      text: "Dholavira was one of the largest cities of the Harappan civilisation. Its people cut reservoirs into the rock to store rain in the dry Rann of Kutch.",
    },
    {
      destinationId: "sanchi",
      era: "3rd century BCE",
      title: "Ashoka's stupa",
      text: "The emperor Ashoka commissioned the Great Stupa at Sanchi after turning to Buddhism. Its four carved gateways were added about two centuries later.",
    },
    {
      destinationId: "ajanta-caves",
      era: "2nd century BCE – 5th century CE",
      title: "Paintings in the dark",
      text: "Monks carved prayer halls and monasteries into a horseshoe cliff at Ajanta. Their murals of the Buddha's lives are among the finest surviving ancient paintings.",
    },
    {
      destinationId: "brihadisvara-temple",
      era: "1010 CE",
      title: "The Chola temple",
      text: "Rajaraja I completed the Brihadisvara temple at Thanjavur in 1010. Its tower rises about 66 metres, a statement of Chola power.",
    },
    {
      destinationId: "hampi",
      era: "14th–16th century",
      title: "The city of victory",
      text: "Vijayanagara grew into one of the largest cities of its time, and visitors from Portugal and Persia wrote about its markets. It was sacked after the battle of Talikota in 1565.",
    },
    {
      destinationId: "taj-mahal",
      era: "17th century",
      title: "A tomb of white marble",
      text: "Shah Jahan built the Taj Mahal for his wife Mumtaz Mahal. Thousands of craftsmen worked on it for about two decades.",
    },
    {
      destinationId: "victoria-memorial",
      era: "1921",
      title: "A marble hall for an empire",
      text: "The Victoria Memorial in Kolkata, then the capital of British India, opened in 1921. It is now a museum of the city's colonial past.",
    },
    {
      destinationId: "chandigarh-capitol",
      era: "1950s",
      title: "A new city for a new nation",
      text: "After independence, Le Corbusier planned Chandigarh as a modern capital in raw concrete. Meanwhile, the road inspector Nek Chand quietly built a garden of sculptures from the city's waste.",
    },
  ] satisfies StoryChapter[],
};

export const virtualPage = {
  eyebrow: "Virtual India",
  title: "Walk through India from wherever you are",
  text: "Turn round inside real 360° panoramas, watch short films, take photo walks through famous sites, and scroll through five thousand years of history.",
  honesty:
    "What's real here: the panoramas are genuine stitched 360° views that turn left and right; they aren't full-sphere VR. The photo walks are ordinary photographs, shown in order. All media comes from Wikimedia Commons and is credited.",
  panoramas: {
    eyebrow: "360° panoramas",
    title: "Stand in the courtyard and look around",
    text: "Drag, swipe or use the arrow keys to turn. Each panorama is a full circle stitched from a dozen photographs.",
  },
  videos: {
    eyebrow: "Films",
    title: "Watch, then go",
    text: "Short films and performances, hosted on Wikimedia Commons. They load only when you press play.",
  },
  walks: {
    eyebrow: "Photo walks",
    title: "Step through a site, photo by photo",
    text: "A guided sequence of photographs with the history of each place. These are flat photos, not 360° views.",
  },
};
