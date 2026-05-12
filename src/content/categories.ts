// ─── Category content ─────────────────────────────────────────────────────────
// Single source of truth for all strings on the `/category/[slug]` route.
// page.tsx has ZERO hardcoded content strings.

// ─── Helpers ──────────────────────────────────────────────────────────────────

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// ─── Types ────────────────────────────────────────────────────────────────────

export type CategoryPost = {
  num: string;
  title: string;
  excerpt: string;
  by: string;
  date: string;
  read: string;
  loc: string;
  views: number;
  /** Full image URL — categories page uses remote Unsplash URLs, not /cd-assets/. */
  image: string;
};

export type OtherCategory = {
  en: string;
  is: string;
  href: string;
  desc: string;
};

export type Category = {
  slug: string;
  name: string;
  localName: string;
  /** Icelandic label used below the big heading */
  localLabel: string;
  /** Category position label e.g. "01 OF 07" */
  positionLabel: string;
  /** Short tagline for the description column */
  tagline: string;
  /** Longer supporting text */
  description: string;
  /** Meta strip — left side */
  metaLeft: string;
  /** Meta strip — right side */
  metaRight: string;
  /** Editor's pick eyebrow */
  featuredEyebrow: string;
  /** Inline pull-quote on the featured hero plate */
  featuredQuote: string;
  /** Author role label under featured byline */
  featuredRole: string;
  /** Pull-quote section */
  pullQuoteEyebrow: string;
  pullQuoteText: string;
  pullQuoteAttribution: string;
  /** Grid section headings */
  gridEyebrow: string;
  gridHeadingPrefix: string;
  gridHeadingAccent: string;
  gridHeadingDesk: string;
  gridSubtext: string;
  /** Pagination label */
  paginationLabel: string;
  /** Other categories for the dark section */
  otherCategoriesEyebrow: string;
  otherCategoriesHeadingPrefix: string;
  otherCategoriesHeadingAccent: string;
  otherCategoriesSubtext: string;
  otherCategories: OtherCategory[];
  /** Newsletter section */
  newsletterEyebrow: string;
  newsletterHeadingLine1: string;
  newsletterHeadingAccent: string;
  newsletterBody: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  newsletterNote: string;
  posts: CategoryPost[];
};

// ─── Sort options ─────────────────────────────────────────────────────────────

export type SortId = "recent" | "popular" | "long";

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "recent", label: "Most recent" },
  { id: "popular", label: "Most read" },
  { id: "long", label: "Longform first" },
];

// ─── Nav categories ───────────────────────────────────────────────────────────

export const NAV_CATEGORIES = [
  "Mind",
  "Body",
  "Spirit",
  "Health",
  "Relationship",
  "Events",
  "Retreats",
];

// ─── Footer links ─────────────────────────────────────────────────────────────

export const FOOTER_DESKS = [
  { label: "Mind", href: "/category/mind", accent: true },
  { label: "Body", href: "/" },
  { label: "Spirit", href: "/" },
  { label: "Health", href: "/" },
];

export const FOOTER_MORE = [
  { label: "Journal", href: "/" },
  { label: "Retreats", href: "/retreat/couples" },
  { label: "Events", href: "/" },
];

export const FOOTER_CONTACT = [
  { label: "wooom@wooom.is", href: "mailto:wooom@wooom.is" },
  { label: "Íslenska", href: "/" },
];

export const FOOTER_TAGLINE = "Health & wellness, from the north";
export const FOOTER_COPY = "© 2026 wooom. All rights reserved.";
export const FOOTER_COORDS = "Reykjavík · 64°08′ N · 21°56′ W";

// ─── Mind category data ───────────────────────────────────────────────────────

export const MIND_CATEGORY: Category = {
  slug: "mind",
  name: "Mind",
  localName: "Hugur",
  localLabel: "HUGUR · ÍSL.",
  positionLabel: "CATEGORY · 01 OF 07",
  tagline:
    "Writing on attention, rest, and the quiet work of keeping a clear head through the year.",
  description:
    "Essays, field notes and conversations on sleep, breath, solitude and the small daily practices that hold a life together.",
  metaLeft: "10 POSTS IN THIS CATEGORY · ARCHIVE BACK TO 2024",
  metaRight: "NEW WRITING EVERY FRIDAY · SUBSCRIBE FOR THE MIND EDIT →",

  featuredEyebrow: "EDITOR'S PICK · LONGFORM",
  featuredQuote:
    "\u201cSome winters you carry. Others you let carry you.\u201d",
  featuredRole: "Contributing editor",

  pullQuoteEyebrow: "FROM THE EDITORS",
  pullQuoteText:
    "\u201cA clear head is not a quiet one \u2014 it is one that has learned which voices to listen to.\u201d",
  pullQuoteAttribution:
    "\u2014 Halla J\u00f3nsd\u00f3ttir, on the year she stopped reading the news",

  gridEyebrow: "ALL MIND WRITING",
  gridHeadingPrefix: "More from the\u00a0",
  gridHeadingAccent: "Mind",
  gridHeadingDesk: "\u00a0desk.",
  gridSubtext:
    "Short essays, long conversations, and quiet instructions for the work of paying attention.",

  paginationLabel: "Showing 1\u201310 of 36 Mind posts \u00b7 archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other\u00a0",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Seven categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Body",
      is: "Líkami",
      href: "/",
      desc: "Bath culture, walking, cold water, the body\u2019s own clock.",
    },
    {
      en: "Spirit",
      is: "Andi",
      href: "/",
      desc: "Ritual, long conversations, the examined life.",
    },
    {
      en: "Health",
      is: "Heilsa",
      href: "/",
      desc: "Food, sleep, recovery \u2014 practical writing on the everyday.",
    },
    {
      en: "Relationship",
      is: "Samb\u00f6nd",
      href: "/",
      desc: "Friendship, love, the long conversations between people.",
    },
    {
      en: "Events",
      is: "Vi\u00f0bur\u00f0ir",
      href: "/",
      desc: "Small gatherings \u2014 music, readings, baths, bread.",
    },
    {
      en: "Retreats",
      is: "Afdrep",
      href: "/retreat/couples",
      desc: "Longer journeys, in small groups, at the edges of the country.",
    },
  ],

  newsletterEyebrow: "THE MIND EDIT · MONTHLY",
  newsletterHeadingLine1: "One letter, once a month.",
  newsletterHeadingAccent: "No noise.",
  newsletterBody:
    "A short note from the editors with the month\u2019s best writing on attention, rest and the quiet work. Sent on the first Sunday. Unsubscribe any time.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe \u2192",
  newsletterNote: "Joined by 12,400 readers \u00b7 4 weekly issues a year",

  posts: [
    {
      num: "01",
      title: "On sleeping through the dark months.",
      excerpt:
        "Field notes from an editor who stopped fighting the winter and started keeping its hours instead. What happens when you let the season set the pace.",
      by: "Halla J\u00f3nsd\u00f3ttir",
      date: "09.04.26",
      read: "14",
      loc: "Reykjav\u00edk",
      views: 9870,
      image: U("photo-1520206183501-b80df61043c2"),
    },
    {
      num: "02",
      title: "A short guide to morning breath work.",
      excerpt:
        "Five minutes, by the window, before you look at your phone. A simple practice for the first month of spring, and the one habit that actually stuck.",
      by: "Gu\u00f0mundur S.",
      date: "21.04.26",
      read: "6",
      loc: "Reykjav\u00edk",
      views: 8340,
      image: U("photo-1545389336-cf090694435e"),
    },
    {
      num: "03",
      title: "The case for doing less, on purpose.",
      excerpt:
        "Against the cult of productivity. An argument for slow weeks, empty Sundays, and the quiet intelligence of an unfilled calendar.",
      by: "Sigr\u00fan \u00d3lafsd\u00f3ttir",
      date: "16.04.26",
      read: "9",
      loc: "Hafnarfj\u00f6r\u00f0ur",
      views: 6450,
      image: U("photo-1506126613408-eca07ce68773"),
    },
    {
      num: "04",
      title: "Reading before sleep, without screens.",
      excerpt:
        "How one editor rebuilt a bedtime practice around paper, lamplight and twenty minutes of nothing else. A small ritual with an outsized effect.",
      by: "Katr\u00edn \u00deorsteinsд\u00f3ttir",
      date: "12.04.26",
      read: "7",
      loc: "Reykjav\u00edk",
      views: 5220,
      image: U("photo-1519682337058-a94d519337bc"),
    },
    {
      num: "05",
      title: "Notes on loneliness in a small country.",
      excerpt:
        "A long essay on solitude, the winter ferry, and the particular quiet of an island with 400,000 people. What the dark teaches about company.",
      by: "\u00c1str\u00e1\u00f0ur E.",
      date: "05.04.26",
      read: "18",
      loc: "Westfjords",
      views: 7120,
      image: U("photo-1507525428034-b723cf961d3e"),
    },
    {
      num: "06",
      title: "The walking cure, rewritten.",
      excerpt:
        "Why a slow hour outside does more than any app, any supplement, any breathing technique. An editor\u2019s log of sixty days of daily walks.",
      by: "Eva Krist\u00edn \u00de\u00f3rsd\u00f3ttir",
      date: "28.03.26",
      read: "8",
      loc: "\u00deingvellir",
      views: 4780,
      image: U("photo-1501785888041-af3ef285b470"),
    },
    {
      num: "07",
      title: "A journal that survives the year.",
      excerpt:
        "Five prompts, one notebook, and a method that has held for four winters. On writing briefly, honestly, and only for yourself.",
      by: "Halla J\u00f3nsd\u00f3ttir",
      date: "22.03.26",
      read: "5",
      loc: "Reykjav\u00edk",
      views: 3910,
      image: U("photo-1455390582262-044cdead277a"),
    },
    {
      num: "08",
      title: "Silence as a room you can visit.",
      excerpt:
        "Ten minutes each morning, a chair, no phone. A practice borrowed from Nordic monasteries and adapted for an apartment in the city.",
      by: "J\u00f3n Ari Helgason",
      date: "14.03.26",
      read: "6",
      loc: "Reykjav\u00edk",
      views: 3220,
      image: U("photo-1507608616759-54f48f0af0ee"),
    },
    {
      num: "09",
      title: "On the weather inside the body.",
      excerpt:
        "A conversation with a Reykjav\u00edk therapist about anxiety, interoception, and why learning to name what you feel is half the work.",
      by: "Editors",
      date: "07.03.26",
      read: "11",
      loc: "Reykjav\u00edk",
      views: 4610,
      image: U("photo-1470115636492-6d2b56f9146d"),
    },
    {
      num: "10",
      title: "Twelve books for the dark quarter.",
      excerpt:
        "A reading list for the months between November and February \u2014 memoir, essays, one novel, one book of poems. Short, quiet, essential.",
      by: "Editors",
      date: "28.02.26",
      read: "4",
      loc: "Reykjav\u00edk",
      views: 2870,
      image: U("photo-1512820790803-83ca734da794"),
    },
  ],
};

// ─── Category lookup map ──────────────────────────────────────────────────────

export const CATEGORIES: Record<string, Category> = {
  mind: MIND_CATEGORY,
};
