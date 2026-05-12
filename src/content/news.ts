// ─── News home content ────────────────────────────────────────────────────────
// Single source of truth for all strings on the `/` route.
// page.tsx has ZERO hardcoded content strings (except layout chrome like "·" separators).

// ─── Types ────────────────────────────────────────────────────────────────────

export type NewsChapter = {
  /** Two-digit padded index, e.g. "01" */
  num: string;
  cat: string;
  /** Article headline */
  title: string;
  excerpt: string;
  by: string;
  /** Format: "DD.MM.YY" */
  date: string;
  /** Read time in minutes (string so "12" stays as-is) */
  read: string;
  /** Image filename in /cd-assets/ */
  img: string;
  loc: string;
  views: number;
  /** URL slug for the article detail page */
  slug?: string;
};

export type NewsCategory = {
  en: string;
  /** Icelandic translation — null when same as en */
  is: string | null;
};

export type NewsNavItem = {
  label: string;
  href: string;
};

// ─── Chapters (articles) ──────────────────────────────────────────────────────

export const NEWS_CHAPTERS: NewsChapter[] = [
  {
    num: "01",
    cat: "Spirit",
    title: "Northern lights in Iceland in September — what you actually need to know.",
    excerpt:
      "Why September is statistically one of the best months for the aurora — better on average than deep winter — and what it takes to give yourself the best chance of actually seeing them.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "23.04.26",
    read: "12",
    img: "img-northern-lights.webp",
    loc: "Hvalfjörður",
    slug: "northern-lights-in-september",
    views: 11420,
  },
  {
    num: "02",
    cat: "Relationship",
    title: "How to reconnect with your partner — and why a retreat works.",
    excerpt:
      "Why ordinary life flattens connection, and what changes when two people are taken out of context for four days together.",
    by: "Elín Ellingsen",
    date: "15.04.26",
    read: "7",
    img: "img-reconnect.webp",
    loc: "Kleif Farm",
    slug: "how-to-reconnect-with-your-partner",
    views: 8340,
  },
  {
    num: "03",
    cat: "Body",
    title: "Hvammsvík hot springs: the hidden gem on the way to Wooom.",
    excerpt:
      "A run of geothermal pools in Hvalfjörður — the first warm landing on the road north, and the quiet beginning of the retreat.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "06.04.26",
    read: "6",
    img: "img-hvammsvik.webp",
    loc: "Hvammsvík",
    slug: "hvammsvik-hot-springs",
    views: 6140,
  },
  {
    num: "04",
    cat: "Relationship",
    title: "What does it mean to invest in a relationship?",
    excerpt:
      "On commitment as a practice rather than a feeling — and the small, deliberate acts that compound over years.",
    by: "Elín Ellingsen",
    date: "30.03.26",
    read: "8",
    img: "img-invest-relationship.webp",
    loc: "Iceland",
    slug: "invest-in-a-relationship",
    views: 5420,
  },
  {
    num: "05",
    cat: "Body",
    title: "The man who gets people dancing.",
    excerpt:
      "A profile of Tómas Oddur Eriksson — movement guide, ecstatic dance facilitator, and the reason most retreat guests end the week sweating.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "28.03.26",
    read: "5",
    img: "img-tomas-dancing.webp",
    loc: "Iceland",
    slug: "the-man-who-gets-people-dancing",
    views: 3870,
  },
  {
    num: "06",
    cat: "Relationship",
    title: "The questions most couples never find time for.",
    excerpt:
      "A reading list of conversation prompts — the kind that take a long evening, an open fire, and no agenda.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "25.03.26",
    read: "7",
    img: "img-couple-questions.webp",
    loc: "Iceland",
    slug: "questions-most-couples-never-find-time-for",
    views: 9870,
  },
  {
    num: "07",
    cat: "Spirit",
    title: "Elín Ellingsen on shamanic healing — and what it has to do with love.",
    excerpt:
      "On drum, breath, and the older traditions of opening the body — and why these practices keep finding their way into modern relationship work.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "23.03.26",
    read: "9",
    img: "img-shamanic-drum.webp",
    loc: "Reykjavík",
    slug: "elin-ellingsen-on-shamanic-healing",
    views: 4820,
  },
  {
    num: "08",
    cat: "Relationship",
    title: "Why busy couples stop connecting and what actually helps.",
    excerpt:
      "On the slow drift that begins when calendars run a household — and the small, repeatable practices that pull two people back into the same room.",
    by: "Elín Ellingsen",
    date: "21.03.26",
    read: "8",
    img: "img-busy-couples.webp",
    loc: "Iceland",
    slug: "why-busy-couples-stop-connecting",
    views: 7620,
  },
  {
    num: "09",
    cat: "Retreats",
    title: "The most romantic retreat in Iceland.",
    excerpt:
      "Four days at Kleif Farm in the Icelandic mountains. Seven couples, full board, hot springs and long silences. What the experience is actually like.",
    by: "Elín Ellingsen",
    date: "19.03.26",
    read: "6",
    img: "img-romantic-retreat.webp",
    loc: "Kleif Farm",
    slug: "the-most-romantic-retreat-in-iceland",
    views: 12180,
  },
  {
    num: "10",
    cat: "Spirit",
    title: "What is a fire ceremony and what does it do?",
    excerpt:
      "On the practice of gathering around an open fire to mark something — release, intention, gratitude — and why it lands so differently than talking about it indoors.",
    by: "Elín Ellingsen",
    date: "17.03.26",
    read: "5",
    img: "img-fire-ceremony-real.webp",
    loc: "Kleif Farm",
    slug: "what-is-a-fire-ceremony",
    views: 2150,
  },
  {
    num: "11",
    cat: "Retreats",
    title: "Why Iceland is the perfect destination for a couples retreat.",
    excerpt:
      "On the particular quality of attention this landscape produces — the silence, the scale, the way the weather makes plans for you — and what that does for two people travelling together.",
    by: "Ragnar Vilberg Gunnarsson",
    date: "15.03.26",
    read: "6",
    img: "img-iceland-perfect.webp",
    loc: "Hvalfjörður",
    slug: "why-iceland-is-the-perfect-destination",
    views: 6890,
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────

export const NEWS_CATEGORIES: NewsCategory[] = [
  { en: "Mind", is: "Hugur" },
  { en: "Body", is: "Líkami" },
  { en: "Spirit", is: "Andi" },
  { en: "Health", is: "Heilsa" },
  { en: "Relationship", is: "Sambönd" },
  { en: "Events", is: null },
  { en: "Retreats", is: null },
];

// ─── Nav items ────────────────────────────────────────────────────────────────

export const NEWS_NAV_ITEMS: NewsNavItem[] = [
  { label: "Journal", href: "/" },
  { label: "Mind", href: "/category/mind" },
  { label: "Body", href: "/category/body" },
  { label: "Spirit", href: "/category/spirit" },
  { label: "Health", href: "/category/health" },
  { label: "Relationship", href: "/category/relationship" },
  { label: "Events", href: "/category/events" },
  { label: "Retreats", href: "/retreat/couples" },
];

// ─── Lunar data ───────────────────────────────────────────────────────────────

export type LunarDay = {
  d: string;
  date: string;
  phase: number;
  today?: boolean;
};

export const LUNAR_TODAY = {
  phase: 0.18,
  name: "Waxing crescent",
  illum: "32%",
  age: "5 d",
  rise: "10:48",
  set: "01:22",
  nextFull: "01.05",
  nextFullDays: "+10 d",
  label: "Lunar cycle · week of 21.04.2026",
  coords: "Reykjavík · 64°08′ N · 21°56′ W",
};

export const LUNAR_14_STRIP: LunarDay[] = [
  { d: "Sat", date: "15", phase: 0.94 },
  { d: "Sun", date: "16", phase: 0.98 },
  { d: "Mon", date: "17", phase: 0.02 },
  { d: "Tue", date: "18", phase: 0.06 },
  { d: "Wed", date: "19", phase: 0.10 },
  { d: "Thu", date: "20", phase: 0.14 },
  { d: "Fri", date: "21", phase: 0.18, today: true },
  { d: "Sat", date: "22", phase: 0.22 },
  { d: "Sun", date: "23", phase: 0.26 },
  { d: "Mon", date: "24", phase: 0.30 },
  { d: "Tue", date: "25", phase: 0.36 },
  { d: "Wed", date: "26", phase: 0.42 },
  { d: "Thu", date: "27", phase: 0.48 },
  { d: "Fri", date: "28", phase: 0.54 },
];

// ─── Field data (wellness snapshot) ──────────────────────────────────────────

export const FIELD_DATA = {
  eyebrow: "WELLNESS LIVE · THIS WEEK IN THE NORTH",
  headline1: "Longer days.",
  headline2: "Warmer water.",
  headline3: "Slower mornings.",
  stats: [
    { label: "Avg. sleep", numeral: "8.4", unit: "hours / night · readers" },
    { label: "Daylight gained", numeral: "+54", unit: "minutes vs. last week" },
    { label: "Sauna sessions", numeral: "06", unit: "average · this month" },
  ],
  dotTotal: 42,
  dotFilled: 28,
  legendDaylight: "daylight hours",
  legendDarkness: "darkness",
  legendLocation: "Reykjavík · week 16 · 67% light",
};

// ─── Static chrome strings ────────────────────────────────────────────────────

export const NEWS_META = {
  /** Top data bar — full string used as SSR fallback. */
  siteLabel: "wooom.is · health & wellness · 18.04.2026",
  /** Static prefix; the date is appended live on the client (see useToday). */
  siteLabelPrefix: "wooom.is · health & wellness",
  locationFull: "Reykjavík · 64°08′ N · 21°56′ W · +2°C · NE 7 m/s · Partly cloudy · Daylight 14h 49m",
  locationShort: "Reykjavík · 64°08′ N · +2°C",
  weatherDetail: "Daylight 14h 49m · NE 7 m/s · Partly cloudy",
  lang: "EN",

  /** Masthead */
  subheading: "Health & wellness · writing from the north",

  /** Featured hero section */
  heroEyebrow: "TODAY'S FEATURE · LONGFORM",

  /** Index table section */
  indexEyebrow: "THE JOURNAL · LATEST WRITING",
  indexH2Line1: "Reading for the",
  indexH2Line2: "week ahead.",
  indexDek: "Dispatches from the north — on heat, sleep, food, movement and quiet. New writing every Friday.",
  indexViewAll: "View all posts →",
  indexPaginationInfo: "Showing 1–6 of 112 posts · archive back to 2023",
  filterLabel: "Filter:",
  sortLabel: "sorted by date",

  /** Recent and popular section */
  recentEyebrow: "FRESH · UPDATED DAILY",
  recentTitle: "Most recent.",
  popularEyebrow: "WHAT READERS ARE READING",
  popularTitle: "Most read this month.",
  viewAll: "View all →",

  /** Lunar section */
  lunarEyebrow: "NATURAL RHYTHMS · FOR YOUR PRACTICE",
  lunarH2: "Let the moon\nset the pace.",
  lunarDek:
    "Sleep, breath, bathing and stillness all respond to the lunar cycle. A simple read-out of where we are in the month — because knowing helps.",
  lunarCta: "Read on lunar practice →",
  lunarStripLabel: "Fourteen days · new moon → first quarter → full",
  lunarFullMoonLabel: "04.05 full moon",

  /** Newsletter section */
  newsletterEyebrow: "THE SUNDAY LETTER · ONE EMAIL / WEEK",
  newsletterH3Line1: "Read slowly,",
  newsletterH3Line2: "Sunday mornings.",
  newsletterPlaceholder: "your@email.com",
  newsletterCta: "Subscribe →",
  newsletterNote: "No advertising · one-click unsubscribe",

  /** Subscribe nav pill */
  subscribeCta: "→ Subscribe",

  /** Colophon / footer */
  footerTagline: "Health & wellness, from the north",
  footerDesksLabel: "Desks",
  footerMoreLabel: "More",
  footerContactLabel: "Contact",
  footerEmail: "wooom@wooom.is",
  footerEmailLabel: "wooom@wooom.is",
  footerLangSwitch: "Íslenska",
  footerCopyright: "© 2026 wooom. All rights reserved. · Set in Space Grotesk & JetBrains Mono",
  footerCoords: "Reykjavík · 64°08′ N · 21°56′ W",
};

// ─── Footer link groups ────────────────────────────────────────────────────────

export type FooterLink = { label: string; href: string };
export type FooterGroup = { heading: string; links: FooterLink[] };

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    heading: "Desks",
    links: [
      { label: "Mind", href: "#" },
      { label: "Body", href: "#" },
      { label: "Spirit", href: "#" },
      { label: "Health", href: "#" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Journal", href: "#" },
      { label: "Retreats", href: "#" },
      { label: "Events", href: "#" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "wooom@wooom.is", href: "mailto:wooom@wooom.is" },
      { label: "Íslenska", href: "#" },
    ],
  },
];
