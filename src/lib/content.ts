// All site copy and facts live here. Sources: research/01-what-khojj-is.md
// (Instagram @fromkhojj / @eatwitharmaan captions + press). Edit here, not in the pages.

export const site = {
  name: "KHOJJ",
  email: "fromkhojj@gmail.com",
  oneLiner:
    "a nomadic cultural studio working across food, art, space and collective experience.",
  instagram: "https://www.instagram.com/fromkhojj/",
  founderInstagram: "https://www.instagram.com/eatwitharmaan/",
};

export const beliefs = [
  {
    title: "Food is a medium",
    body: "Like film, paper or sound. A course can tell a story.",
  },
  {
    title: "Constraint is a creative tool",
    body: "Not a hurdle. Not something to work around. Too broke to be boring.",
  },
  {
    title: "Knowledge lives in people",
    body: "Not archives. So we go to the people who carry it.",
  },
  {
    title: "There’s a seat for you",
    body: "If you make things. Every chapter is built with artists, not just for guests.",
  },
  {
    title: "No fixed address",
    body: "We go where curiosity takes us and let each place change us.",
  },
];

export const pillars = [
  {
    name: "Tables",
    body: "Small-seat dinners where every course is a story.",
    eg: "Tideline · Broke Meals · Elsewhere",
  },
  {
    name: "Inquiries",
    body: "Research into food, land and the knowledge around them, as photo, film, sound and archive.",
    eg: "What the Land Knows",
  },
  {
    name: "Artists",
    body: "Creatives who shape, shoot, design or perform each chapter.",
    eg: "Ashley · Tanvi · Abhi · EID · Abel",
  },
  {
    name: "Archives",
    body: "Proof it happened: recaps, zines, postcards, photobooks.",
    eg: "ARCHIVE//001 · Tideline zine",
  },
];

export type Chapter = {
  slug: string;
  number: string;
  name: string;
  kind: "Table" | "Inquiry" | "Gathering";
  city: string;
  when: string;
  skin: string;
  skinInk: string;
  question: string;
  summary: string;
  body: string[];
  facts: [string, string][];
  list?: { title: string; items: string[] };
  credits: [string, string][];
  links: { label: string; href: string }[];
  images?: { src: string; alt: string }[];
  /** design skin: the hero field colour (defaults to skin) and its type colour */
  field?: string;
  fieldInk?: string;
  /** colour for the chapter's drawings */
  illo: string;
  /** design skin: a clashing second colour for stickers, tape and type */
  accent: string;
  /** ink colour to use on top of the accent */
  accentInk: string;
  /** illustration names from /public/illustrations (missing ones are skipped) */
  illos: string[];
  /** words for this chapter's ticker tape */
  ticker: string[];
  /** a short line for the chapter's sticker */
  sticker: string;
};

export const chapters: Chapter[] = [
  {
    slug: "tideline",
    number: "KHOJJ//001",
    name: "Tideline",
    kind: "Table",
    city: "Kochi",
    when: "Jan – Mar 2026",
    skin: "#F3F0EA",
    skinInk: "#0D0D0F",
    question: "what remains after something passes.",
    summary:
      "A dinner shaped by the rhythms of water and the landscapes where land meets sea.",
    body: [
      "Created in Kochi during the Kochi-Muziris Biennale, Tideline explored movement, labour, trade, waiting, and time through a shared meal.",
      "Guests sit down without knowing what they’ll be eating. The meal unfolds one dish at a time, leaving room for curiosity, surprise, and their own associations.",
      "Postcards invite guests to record their reactions. A hand-made zine documents the making of Tideline, carrying part of the experience beyond the table.",
    ],
    facts: [
      ["Format", "Shared-table dinner"],
      ["First service", "23 & 25 Jan 2026"],
      ["Ran until", "End of March 2026"],
      ["Themes", "Movement · Labour · Trade · Waiting · Time"],
    ],
    field: "#123C46",
    fieldInk: "#F3F0EA",
    illo: "#F3F0EA",
    accent: "#2E6F78",
    accentInk: "#FBF6E9",
    illos: ["fish", "waves", "coconut", "palm", "pokkali-rice", "clay-cup"],
    ticker: [
      "Movement",
      "Labour",
      "Trade",
      "Waiting",
      "Time",
      "what remains after something passes",
    ],
    sticker: "the menu stays a surprise",
    credits: [
      ["Food", "Armaan Essa"],
      ["Artist//001", "Ashley Zacharias"],
    ],
    links: [
      {
        label: "Homegrown: At ‘Tideline’, Kochi is served in courses",
        href: "https://homegrown.co.in/homegrown-explore/at-tideline-kochi-is-served-in-courses-as-a-means-of-documenting-a-city-in-motion",
      },
      {
        label: "Platform: Tideline",
        href: "https://www.platform-mag.com/lifestyle/tideline.html",
      },
      {
        label: "Instagram: Tideline //001",
        href: "https://www.instagram.com/fromkhojj/p/DTpyZQWkgbQ/",
      },
    ],
  },
  {
    slug: "kulam",
    number: "WITH KULAM FESTIVAL",
    name: "Francis Itty Cora, tasted",
    kind: "Table",
    city: "Fort Kochi",
    when: "Mar – Apr 2026",
    skin: "#1C1C1C",
    skinInk: "#F3F0EA",
    question: "some stories are meant to be read. some are meant to be tasted.",
    summary:
      "Translating Francis Itty Cora into a living experience through food, space, and conversation.",
    body: [
      "At Kulam Festival in Fort Kochi, we translated the world of Francis Itty Cora into a living experience. Drawing on Dr Priya K. Nair’s translation, the book moved from the page into food, space, and conversations around the table.",
    ],
    facts: [
      ["Format", "Literary supper"],
      ["Host", "Kulam Festival"],
      ["City", "Fort Kochi"],
    ],
    illo: "#B8322F",
    accent: "#B8322F",
    accentInk: "#FBF6E9",
    illos: [
      "brass-lamp",
      "banana-leaf",
      "table-setting",
      "marigold",
      "clay-cup",
    ],
    ticker: [
      "Francis Itty Cora",
      "tasted",
      "a literary supper",
      "Kulam Festival",
      "Fort Kochi",
    ],
    sticker: "read it. then taste it.",
    credits: [
      ["Food", "Armaan Essa"],
      ["Words", "Dr Priya K. Nair (translation)"],
    ],
    links: [
      {
        label: "Instagram: Kulam Festival",
        href: "https://www.instagram.com/kulam.festival/p/DXHL816EU1M/",
      },
    ],
  },
  {
    slug: "broke-meals",
    number: "KHOJJ//002",
    name: "Broke Meals",
    kind: "Table",
    city: "Bangalore",
    when: "From June 2026",
    skin: "#F2B632",
    skinInk: "#0D0D0F",
    question: "too broke to be boring.",
    summary:
      "Constraint as a creative medium. Building Khojj fully bootstrapped, across cities.",
    body: [
      "We built Khojj as a fully bootstrapped company, moving cities and working with what we had.",
      "Broke Meals treats constraint as a creative medium, shaping how we cook, collaborate, and bring people together.",
    ],
    facts: [],
    illo: "#0D0D0F",
    accent: "#E0362C",
    accentInk: "#FBF6E9",
    illos: [
      "chilli",
      "starburst",
      "chef-knife",
      "steel-tiffin",
      "hand-holding-plate",
      "asterisk",
    ],
    ticker: [
      "Too broke to be boring",
      "Constraint as a creative medium",
      "Fully bootstrapped",
    ],
    sticker: "too broke to be boring",
    credits: [
      ["Food", "Armaan Essa"],
      ["Identity", "Tanvi Shrimali (Artist//002)"],
      ["Artist//003", "Abhi"],
    ],
    links: [
      {
        label: "Instagram: What is Broke Meals?",
        href: "https://www.instagram.com/fromkhojj/p/DZKgjvDBBVF/",
      },
      {
        label: "Instagram: ARCHIVE//001",
        href: "https://www.instagram.com/fromkhojj/p/DaC8uVumrf-/",
      },
    ],
  },
  {
    slug: "what-the-land-knows",
    number: "WHAT THE LAND KNOWS//001–002",
    name: "What the Land Knows",
    kind: "Inquiry",
    city: "Kerala",
    when: "October 2026",
    skin: "#0D0D0F",
    skinInk: "#FFFFFF",
    question:
      "what can we preserve when the knowledge itself lives in people, not archives?",
    summary:
      "A photographic inquiry into Pokkali rice, an indigenous, flood-resistant rice grown in the coastal wetlands of Kerala, and the people who still know how to grow it.",
    body: [
      "Pokkali is grown in rotation with prawns. For half the year the rice and the prawns grow together. For the other half the prawns and seafood thrive, and their shells become the compost. The farmers read the moon and the tides. Very few people still do the work.",
      "Chapter //001 is a short film and a photo essay. Chapter //002 follows the voices of the people who have lived it. Because preserving something isn’t always about saving what remains. Sometimes it’s about making sure the next generation knows it ever existed.",
      "This is the first part of an ongoing inquiry into the people, land and knowledge behind our food. Installations, documentaries and photo series will follow.",
    ],
    facts: [
      ["Subject", "Pokkali rice, Kerala wetlands"],
      ["Chapters", "//001 film + photo essay · //002"],
      ["Published", "16–27 Oct 2026"],
    ],
    illo: "#9AA845",
    accent: "#5A1A12",
    accentInk: "#FBF6E9",
    illos: ["pokkali-rice", "prawn", "waves", "fish", "banana-leaf"],
    ticker: [
      "Pokkali",
      "the rice",
      "the rotation",
      "the people",
      "read the moon",
      "read the tides",
    ],
    sticker: "knowledge lives in people",
    credits: [
      ["Inquiry", "KHOJJ · Armaan Essa"],
      ["Photography", "EID (@31.ooo)"],
      ["Film //001", "Abel Felton"],
    ],
    links: [
      {
        label:
          "Homegrown: ‘What The Land Knows’ unearths the stories our lands hold",
        href: "https://homegrown.co.in/homegrown-creators/what-the-land-knows-unearths-the-stories-our-lands-hold-the-people-who-know-them-best",
      },
      {
        label: "Instagram: What the Land Knows //001",
        href: "https://www.instagram.com/fromkhojj/p/DeuK8gHGp4M/",
      },
      {
        label: "Instagram: //002",
        href: "https://www.instagram.com/eatwitharmaan/p/De84vD1Ccyx/",
      },
      {
        label: "Instagram: Pokkali archive by @31.ooo",
        href: "https://www.instagram.com/31.ooo/p/DfAILd-j68O/",
      },
    ],
  },
  {
    slug: "elsewhere",
    number: "ELSEWHERE//001",
    name: "Elsewhere",
    kind: "Gathering",
    city: "Bangalore",
    when: "21 – 22 Nov 2026",
    skin: "#2F5BE0",
    skinInk: "#FBF6E9",
    question: "come, sit with the story.",
    summary:
      "A cultural gathering with Gully Labs Baithak in Indiranagar. Stories of land, food and the people who shape it.",
    body: [
      "For our first edition of Elsewhere, we brought the culinary traditions of Kochi to Bangalore. The menu drew on heritage, lived experience, and the generations of hands that have kept a centuries-old practice alive.",
      "Guests were welcomed with clay cups in the skylit courtyard of Gully Labs, then sat down to a lamp-lit table dressed in banana leaf. Three hanging circles glowed above the room: the brush k, an ELSEWHERE portal and the Gully Labs mark.",
    ],
    facts: [
      ["With", "Gully Labs Baithak"],
      ["Where", "Indiranagar, Bangalore"],
      ["When", "21 & 22 Nov 2026 · 7 PM"],
    ],
    illo: "#F2B632",
    accent: "#F2B632",
    accentInk: "#0D0D0F",
    illos: [
      "table-setting",
      "marigold",
      "brass-lamp",
      "banana-leaf",
      "clay-cup",
      "steel-tiffin",
    ],
    ticker: [
      "Come, sit with the story",
      "Gully Labs Baithak",
      "Indiranagar",
      "21 & 22 Nov",
      "7 PM",
      "come hungry",
    ],
    sticker: "come hungry",
    credits: [
      ["Food", "Armaan Essa"],
      ["Space", "Gully Labs Baithak"],
    ],
    links: [
      {
        label: "Instagram: Elsewhere with Gully Labs Baithak",
        href: "https://www.instagram.com/gullylabs.baithak/p/Dft7dXNjbHi/",
      },
    ],
    images: [
      {
        src: "/images/arrive-come-home.jpg",
        alt: "An easel poster reading COME HOME outside Gully Labs at night",
      },
      { src: "/images/arrive-sign.jpg", alt: "The blue Gully Labs signboard" },
      {
        src: "/images/prep-banana-leaf.jpg",
        alt: "Armaan smoothing a banana-leaf runner down the long table",
      },
      {
        src: "/images/prep-stove.jpg",
        alt: "The chef stirring a pan at the induction counter",
      },
      {
        src: "/images/welcome-courtyard.jpg",
        alt: "Guests in the skylit courtyard around a tree",
      },
      {
        src: "/images/welcome-clay-cups.jpg",
        alt: "Guests sipping from clay cups",
      },
      {
        src: "/images/welcome-armaan.jpg",
        alt: "Armaan talking to guests at the kitchen counter",
      },
      {
        src: "/images/dinner-lamps.jpg",
        alt: "Two glowing lamps on the dark dinner table",
      },
      {
        src: "/images/dinner-card.jpg",
        alt: "A black ELSEWHERE card on a white napkin under lamplight",
      },
      {
        src: "/images/dinner-circles.jpg",
        alt: "Three hanging circles: the brush k, the ELSEWHERE portal and the Gully Labs mark",
      },
      {
        src: "/images/dinner-guests.jpg",
        alt: "The lamp-lit table full of guests",
      },
      {
        src: "/images/space-records.jpg",
        alt: "A shelf of vinyl records and Indian comics",
      },
    ],
  },
];

export type Artist = {
  number: string;
  name: string;
  role?: string;
  handle: string;
  instagram?: string;
  chapter?: string;
  bio?: string;
};

export const artists: Artist[] = [
  {
    number: "ARTIST//001",
    name: "Ashley Zacharias",
    role: "Creative designer",
    handle: "ashleymzach",
    instagram: "https://www.instagram.com/ashleymzach/",
    chapter: "Tideline",
    bio: "Works across videography, photography and visual direction. Her personal projects focus on experimental storytelling: stories that often go untold.",
  },
  {
    number: "ARTIST//002",
    name: "Tanvi Shrimali",
    role: "Visual & graphic designer",
    handle: "the.idea.junkyard",
    instagram: "https://www.instagram.com/the.idea.junkyard/",
    chapter: "Broke Meals",
    bio: "Born in Udaipur and raised between sketchbooks and signboards. One of the first people to believe in Broke Meals. She designed its logo and identity.",
  },
  {
    number: "ARTIST//003",
    name: "Abhi",
    role: "Design · tech · film",
    handle: "oh.its.abhi",
    instagram: "https://www.instagram.com/oh.its.abhi/",
    chapter: "Broke Meals",
    bio: "Moves between design, technology, filmmaking, software and storytelling. Known to us since before Khojj was Khojj.",
  },
  {
    number: "DOCUMENTED BY",
    name: "EID",
    role: "Photographer",
    handle: "31.ooo",
    instagram: "https://www.instagram.com/31.ooo/",
    chapter: "What the Land Knows",
    bio: "Photographed What the Land Knows and the Pokkali archive: the dying crop and the people around it.",
  },
  {
    number: "SHOT BY",
    name: "Abel Felton",
    role: "Filmmaker",
    handle: "abelfelton_",
    instagram: "https://www.instagram.com/abelfelton_/",
    chapter: "What the Land Knows",
    bio: "Shot the What the Land Knows //001 film about the people who grow our food.",
  },
  { number: "ARTIST//006", name: "Urja Srivastava", handle: "urja-srivastava" },
  { number: "ARTIST//007", name: "Aaron Roy", handle: "aaron-roy" },
  { number: "ARTIST//008", name: "NOT RED INDIA", handle: "not-red-india" },
  { number: "ARTIST//009", name: "Siddhi Sawant", handle: "siddhi-sawant" },
  { number: "ARTIST//010", name: "Akash", handle: "akash" },
  { number: "ARTIST//011", name: "Allen Thomas", handle: "allen-thomas" },
  { number: "ARTIST//012", name: "Darsh Bhat", handle: "darsh-bhat" },
  { number: "ARTIST//013", name: "Joshua", handle: "joshua" },
  { number: "ARTIST//014", name: "Namrata", handle: "namrata" },
  { number: "ARTIST//015", name: "Anushka Sattiraju", handle: "anushka-sattiraju" },
  { number: "ARTIST//016", name: "Siddharth / Pablo", handle: "siddharth-pablo" },
  { number: "ARTIST//017", name: "Armaan", handle: "armaan" },
];

export const press = [
  {
    outlet: "Homegrown",
    title: "‘What The Land Knows’ unearths the stories our lands hold",
    date: "Oct 2026",
    href: "https://homegrown.co.in/homegrown-creators/what-the-land-knows-unearths-the-stories-our-lands-hold-the-people-who-know-them-best",
  },
  {
    outlet: "Svasa Life",
    title: "Turning culinary memories into a business",
    date: "Sep 2026",
    href: "https://www.instagram.com/svasalife/p/DdedzwkkzHW/",
  },
  {
    outlet: "Local Samosa",
    title:
      "At 22, chef Armaan Essa has built Khojj into a research-driven cultural practice",
    date: "Aug 2026",
    href: "https://www.instagram.com/localsamosavyapaar/p/Db76vHQDlVv/",
  },
  {
    outlet: "Rentomojo · Brave to be Free",
    title: "Episode 1: Armaan started with ₹3,264",
    date: "Aug 2026",
    href: "https://www.instagram.com/rentomojo/reel/DcDZdTSSZHf/",
  },
  {
    outlet: "Tangerine",
    title: "The art of gathering around food",
    date: "May 2026",
    href: "https://www.instagram.com/tangerinemag.art/p/DYeoki3EkrY/",
  },
  {
    outlet: "Outlook Traveller",
    title: "A wedding shaped by Śūnyatā (an eight-course menu by Armaan Essa)",
    date: "2026",
    href: "https://www.outlooktraveller.com/destinations/india/a-wedding-shaped-by-%C5%9B%C5%ABnyat%C4%81-shreya-daffney-and-pradyot-bharadwajs-coastal-celebration-in-udupi",
  },
  {
    outlet: "LocalHost",
    title: "Meet Armaan, cooking since he was 11, now building Khojj",
    date: "Apr 2026",
    href: "https://www.instagram.com/localhosthq/reel/DXt9ut7kvmj/",
  },
  {
    outlet: "Platform",
    title: "Tideline",
    date: "Apr 2026",
    href: "https://www.platform-mag.com/lifestyle/tideline.html",
  },
  {
    outlet: "Homegrown",
    title: "At ‘Tideline’, Kochi is served in courses",
    date: "Feb 2026",
    href: "https://homegrown.co.in/homegrown-explore/at-tideline-kochi-is-served-in-courses-as-a-means-of-documenting-a-city-in-motion",
  },
];

// Lines for the ticker tapes, stickers and stamps. Same voice: lowercase, scrappy, generous.
export const tickers = {
  main: [
    "Too broke to be boring",
    "In search of",
    "Tideline",
    "Kulam",
    "Broke Meals",
    "What the Land Knows",
    "Elsewhere",
    "No fixed address",
  ],
  cities: [
    "Kochi",
    "Fort Kochi",
    "Bangalore",
    "Kerala",
    "the next city is coming",
  ],
  call: [
    "Writers",
    "Musicians",
    "Designers",
    "Film kids",
    "People mid-idea",
    "People overthinking everything",
  ],
};

// A few objects from the table, shown like specimens at the top of the home page
export const objects = [
  { illo: "brass-lamp", name: "Brass lamp", note: "Elsewhere, on the table" },
  { illo: "clay-cup", name: "Clay cup", note: "The welcome, in the courtyard" },
  {
    illo: "steel-tiffin",
    name: "Steel tiffin",
    note: "Packed for the next city",
  },
  {
    illo: "banana-leaf",
    name: "Banana leaf",
    note: "The runner down the long table",
  },
  { illo: "marigold", name: "Marigold", note: "For whoever sits down" },
  { illo: "chilli", name: "Chilli", note: "Too broke to be boring" },
];

// Footer and utility headings, in the Khojj voice
export const voice = {
  footerA: "Still searching",
  footerB: "Ask us anything",
  footerC: "Boring stuff",
  searchQ: "What are you looking for?",
  hungry: "I’m feeling hungry",
  notFound: "We looked. Nothing here.",
};

export const stamps = {
  search: "in search of · khoj = search · in search of · ",
  studio: "a nomadic food & culture studio · from khojj · ",
  seat: "there’s a seat for you · come hungry · ",
  address: "no fixed address · one city at a time · ",
};

export const nav = [
  { href: "/chapters", label: "Chapters" },
  { href: "/labs", label: "Labs" },
  { href: "/awara", label: "Awara" },
  { href: "/sit-with-us", label: "Sit with us" },
  { href: "/press", label: "Press" },
  { href: "/about", label: "About" },
  { href: "/brand", label: "Brand" },
  { href: "/contact", label: "Get in touch" },
];

// ── v3 "the tasting menu": the homepage is an eight-course menu ──
// Course names and the lines between the facts. New copy only, no new facts:
// every number and name on the homepage still comes from the data above.
export type Course = {
  id: string;
  no: string;
  name: string;
  line: string;
  bg: string;
  fg: string;
  ac: string;
};

export const courses: Course[] = [
  {
    id: "amuse",
    no: "01",
    name: "The Amuse",
    line: "the eye opens",
    bg: "#0D0D0F",
    fg: "#FBF6E9",
    ac: "#F2B632",
  },
  {
    id: "name",
    no: "02",
    name: "The Name",
    line: "a word, looked up",
    bg: "#FBF6E9",
    fg: "#0D0D0F",
    ac: "#E0362C",
  },
  {
    id: "cities",
    no: "03",
    name: "The Cities",
    line: "one street of painted signs",
    bg: "#5A1A12",
    fg: "#FBF6E9",
    ac: "#F2B632",
  },
  {
    id: "inquiry",
    no: "04",
    name: "The Inquiry",
    line: "what the land knows",
    bg: "#0B1410",
    fg: "#FBF6E9",
    ac: "#9AA845",
  },
  {
    id: "table",
    no: "05",
    name: "The Table",
    line: "seen from above",
    bg: "#2F5BE0",
    fg: "#FBF6E9",
    ac: "#F2B632",
  },
  {
    id: "makers",
    no: "06",
    name: "The Makers",
    line: "a seat for you",
    bg: "#F2B632",
    fg: "#0D0D0F",
    ac: "#E0362C",
  },
  {
    id: "bill",
    no: "07",
    name: "The Bill",
    line: "as seen in",
    bg: "#E0362C",
    fg: "#0D0D0F",
    ac: "#FBF6E9",
  },
  {
    id: "mithai",
    no: "08",
    name: "The Mithai",
    line: "something sweet to end",
    bg: "#F3F0EA",
    fg: "#0D0D0F",
    ac: "#E0362C",
  },
];

export const menuCopy = {
  amuseMeta: "a menu in eight courses · never revealed in advance",
  scroll: "the first course is a look. scroll for the second.",
  nameSenses: [
    "search, quest, discovery.",
    "to be in search of. our spelling: the double j is deliberate.",
    "a nomadic cultural studio working across food, art, space and collective experience.",
  ],
  nameUsage: "we don’t have a fixed address. we go where curiosity takes us.",
  nameSketch: "the eye, first drawn on a lined page",
  citiesHead: ["one city", "at a time."],
  citiesLine:
    "every chapter, we move cities. we find a new place, meet new people, work with new artists, and build something completely from scratch.",
  signHint: "hover a sign. it swings. click it. you’re in.",
  tableLine:
    "clay cups in a skylit courtyard, then a lamp-lit table dressed in banana leaf.",
  placeCard: "reserved for whoever sits down",
  makersCall:
    "writers. musicians. designers. film kids. people mid-idea. people overthinking everything.",
  billTip: "tip: tell a friend",
  billThanks: "thank you. come hungry, leave with a little more.",
  mithaiLine:
    "the last course is a postcard. tell us what you’re making, where we should go next, or just hello.",
  paid: "the bill is paid.",
};
