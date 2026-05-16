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
  /** Local-language category name (e.g. "Hugur"). Staged for the IS/EN lang toggle. */
  localName: string;
  /** Short tagline for the description column */
  tagline: string;
  /** Longer supporting text */
  description: string;
  /** Inline pull-quote on the featured hero plate */
  featuredQuote: string;
  /** Pull-quote section */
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

// ─── Category masthead blurbs (Raggi) ─────────────────────────────────────────
// Source of truth for the tagline + description shown on every category
// masthead. MIND_CATEGORY references CATEGORY_BLURBS.mind below; Body, Spirit,
// Health, and Relationship are staged here for when those category pages land.

export const CATEGORY_BLURBS: Record<
  string,
  { tagline: string; description: string }
> = {
  mind: {
    tagline:
      "Writing on thought, attention, and the way the mind shapes the life we end up living.",
    description:
      "Essays, field notes and conversations on belief, perspective, awareness, and the quiet practices that keep a clear head through the year.",
  },
  body: {
    tagline:
      "Writing on the body as the instrument through which everything is actually felt.",
    description:
      "Essays, field notes and conversations on breath, movement, nourishment, rest, and the daily work of inhabiting the physical experience of being alive.",
  },
  spirit: {
    tagline:
      "Writing on the part of you that knows without needing to think.",
    description:
      "Essays, field notes and conversations on stillness, presence, meaning, connection, and the deeper intelligence that has been there all along.",
  },
  health: {
    tagline:
      "Writing on nutrition, longevity, and the practical work of staying well for the long arc of a life.",
    description:
      "Essays, field notes and conversations on food, sleep, hormones, rest, and the credible information that helps you make conscious decisions about your own care.",
  },
  relationship: {
    tagline:
      "Writing on connection, intimacy, and the lifelong work of finding our way to one another.",
    description:
      "Essays, field notes and conversations on partnership, sexuality, friendship, family, and what it takes to build real belonging in a lonelier age.",
  },
};

// ─── Mind category data ───────────────────────────────────────────────────────

export const MIND_CATEGORY: Category = {
  slug: "mind",
  name: "Mind",
  localName: "Hugur",
  tagline: CATEGORY_BLURBS.mind.tagline,
  description: CATEGORY_BLURBS.mind.description,
  featuredQuote:
    "“Some winters you carry. Others you let carry you.”",

  pullQuoteText:
    "“A clear head is not a quiet one — it is one that has learned which voices to listen to.”",
  pullQuoteAttribution:
    "— Halla Jónsdóttir, on the year she stopped reading the news",

  gridEyebrow: "ALL MIND WRITING",
  gridHeadingPrefix: "More from the ",
  gridHeadingAccent: "Mind",
  gridHeadingDesk: " desk.",
  gridSubtext:
    "Short essays, long conversations, and quiet instructions for the work of paying attention.",

  paginationLabel: "Showing 1–10 of 36 Mind posts · archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other ",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Seven categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Body",
      is: "Líkami",
      href: "/",
      desc: "Bath culture, walking, cold water, the body’s own clock.",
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
      desc: "Food, sleep, recovery — practical writing on the everyday.",
    },
    {
      en: "Relationship",
      is: "Sambönd",
      href: "/",
      desc: "Friendship, love, the long conversations between people.",
    },
    {
      en: "Events",
      is: "Viðburðir",
      href: "/",
      desc: "Small gatherings — music, readings, baths, bread.",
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
    "A short note from the editors with the month’s best writing on attention, rest and the quiet work. Sent on the first Sunday. Unsubscribe any time.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe →",
  newsletterNote: "Joined by 12,400 readers · 4 weekly issues a year",

  posts: [
    {
      num: "01",
      title: "On sleeping through the dark months.",
      excerpt:
        "Field notes from an editor who stopped fighting the winter and started keeping its hours instead. What happens when you let the season set the pace.",
      by: "Halla Jónsdóttir",
      date: "09.04.26",
      read: "14",
      loc: "Reykjavík",
      views: 9870,
      image: U("photo-1520206183501-b80df61043c2"),
    },
    {
      num: "02",
      title: "A short guide to morning breath work.",
      excerpt:
        "Five minutes, by the window, before you look at your phone. A simple practice for the first month of spring, and the one habit that actually stuck.",
      by: "Guðmundur S.",
      date: "21.04.26",
      read: "6",
      loc: "Reykjavík",
      views: 8340,
      image: U("photo-1545389336-cf090694435e"),
    },
    {
      num: "03",
      title: "The case for doing less, on purpose.",
      excerpt:
        "Against the cult of productivity. An argument for slow weeks, empty Sundays, and the quiet intelligence of an unfilled calendar.",
      by: "Sigrún Ólafsdóttir",
      date: "16.04.26",
      read: "9",
      loc: "Hafnarfjörður",
      views: 6450,
      image: U("photo-1506126613408-eca07ce68773"),
    },
    {
      num: "04",
      title: "Reading before sleep, without screens.",
      excerpt:
        "How one editor rebuilt a bedtime practice around paper, lamplight and twenty minutes of nothing else. A small ritual with an outsized effect.",
      by: "Katrín Þorsteinsдóttir",
      date: "12.04.26",
      read: "7",
      loc: "Reykjavík",
      views: 5220,
      image: U("photo-1519682337058-a94d519337bc"),
    },
    {
      num: "05",
      title: "Notes on loneliness in a small country.",
      excerpt:
        "A long essay on solitude, the winter ferry, and the particular quiet of an island with 400,000 people. What the dark teaches about company.",
      by: "Ástráður E.",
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
        "Why a slow hour outside does more than any app, any supplement, any breathing technique. An editor’s log of sixty days of daily walks.",
      by: "Eva Kristín Þórsdóttir",
      date: "28.03.26",
      read: "8",
      loc: "Þingvellir",
      views: 4780,
      image: U("photo-1501785888041-af3ef285b470"),
    },
    {
      num: "07",
      title: "A journal that survives the year.",
      excerpt:
        "Five prompts, one notebook, and a method that has held for four winters. On writing briefly, honestly, and only for yourself.",
      by: "Halla Jónsdóttir",
      date: "22.03.26",
      read: "5",
      loc: "Reykjavík",
      views: 3910,
      image: U("photo-1455390582262-044cdead277a"),
    },
    {
      num: "08",
      title: "Silence as a room you can visit.",
      excerpt:
        "Ten minutes each morning, a chair, no phone. A practice borrowed from Nordic monasteries and adapted for an apartment in the city.",
      by: "Jón Ari Helgason",
      date: "14.03.26",
      read: "6",
      loc: "Reykjavík",
      views: 3220,
      image: U("photo-1507608616759-54f48f0af0ee"),
    },
    {
      num: "09",
      title: "On the weather inside the body.",
      excerpt:
        "A conversation with a Reykjavík therapist about anxiety, interoception, and why learning to name what you feel is half the work.",
      by: "Editors",
      date: "07.03.26",
      read: "11",
      loc: "Reykjavík",
      views: 4610,
      image: U("photo-1470115636492-6d2b56f9146d"),
    },
    {
      num: "10",
      title: "Twelve books for the dark quarter.",
      excerpt:
        "A reading list for the months between November and February — memoir, essays, one novel, one book of poems. Short, quiet, essential.",
      by: "Editors",
      date: "28.02.26",
      read: "4",
      loc: "Reykjavík",
      views: 2870,
      image: U("photo-1512820790803-83ca734da794"),
    },
  ],
};

// ─── Body category data ───────────────────────────────────────────────────────

export const BODY_CATEGORY: Category = {
  slug: "body",
  name: "Body",
  localName: "Líkami",
  tagline: CATEGORY_BLURBS.body.tagline,
  description: CATEGORY_BLURBS.body.description,
  featuredQuote:
    "“The body keeps the season. Listen and it will tell you the date.”",

  pullQuoteText:
    "“Health is rarely a regimen. It is far more often a series of small returns — to the breath, the walk, the table, the water.”",
  pullQuoteAttribution:
    "— Guðmundur S., on twenty years of teaching breath work in Reykjavík",

  gridEyebrow: "ALL BODY WRITING",
  gridHeadingPrefix: "More from the ",
  gridHeadingAccent: "Body",
  gridHeadingDesk: " desk.",
  gridSubtext:
    "On heat, cold, breath, walking and the slow work of inhabiting the only instrument you have.",

  paginationLabel: "Showing 1–10 of 28 Body posts · archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other ",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Five categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Mind",
      is: "Hugur",
      href: "/category/mind",
      desc: "Attention, rest, the quiet practices that keep a clear head.",
    },
    {
      en: "Spirit",
      is: "Andi",
      href: "/category/spirit",
      desc: "Ritual, long conversations, the examined life.",
    },
    {
      en: "Health",
      is: "Heilsa",
      href: "/category/health",
      desc: "Food, sleep, recovery — practical writing on the everyday.",
    },
    {
      en: "Relationship",
      is: "Sambönd",
      href: "/category/relationship",
      desc: "Friendship, love, the long conversations between people.",
    },
    {
      en: "Events",
      is: "Viðburðir",
      href: "/events",
      desc: "Small gatherings — music, readings, baths, bread.",
    },
    {
      en: "Retreats",
      is: "Afdrep",
      href: "/retreat/couples",
      desc: "Longer journeys, in small groups, at the edges of the country.",
    },
  ],

  newsletterEyebrow: "THE BODY EDIT · MONTHLY",
  newsletterHeadingLine1: "One letter, once a month.",
  newsletterHeadingAccent: "No regimens.",
  newsletterBody:
    "A short note from the editors with the month’s best writing on movement, breath, heat and sleep. Sent on the first Sunday. Unsubscribe any time.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe →",
  newsletterNote: "Joined by 9,800 readers · sent the first Sunday of each month",

  posts: [
    {
      num: "01",
      title: "On bathing as the day’s last meeting.",
      excerpt:
        "Why a slow soak in the evening does more than any nightcap, any podcast, any final email. Notes from a year of treating the bath as a fixed appointment.",
      by: "Guðmundur S.",
      date: "11.04.26",
      read: "8",
      loc: "Reykjavík",
      views: 7340,
      image: U("photo-1583416750470-965b2707b355"),
    },
    {
      num: "02",
      title: "What walking taught me about the weather.",
      excerpt:
        "Sixty days, sixty walks, no exceptions. An editor’s log on how the body learns the wind — and what changes when you stop checking the forecast.",
      by: "Eva Kristín Þórsdóttir",
      date: "06.04.26",
      read: "7",
      loc: "Þingvellir",
      views: 5880,
      image: U("photo-1501785888041-af3ef285b470"),
    },
    {
      num: "03",
      title: "Cold water, slowly: a beginner’s guide.",
      excerpt:
        "Not the viral version. A patient introduction to short, regular cold exposure — written for people who would rather not gasp through their first month.",
      by: "Tómas Oddur Eriksson",
      date: "29.03.26",
      read: "6",
      loc: "Hvammsvík",
      views: 6420,
      image: U("photo-1607861716497-e65ab29fc7ac"),
    },
    {
      num: "04",
      title: "Breathing through the sternum, not the throat.",
      excerpt:
        "Five minutes a day with a hand on the chest. A small attention shift that quietly resets the nervous system, and what changes after a season of it.",
      by: "Guðmundur S.",
      date: "22.03.26",
      read: "5",
      loc: "Reykjavík",
      views: 4980,
      image: U("photo-1545389336-cf090694435e"),
    },
    {
      num: "05",
      title: "The case for an hour outside, every day.",
      excerpt:
        "On the simplest health intervention there is, and the reason almost no one does it. An argument for treating the outdoor hour as a non-negotiable.",
      by: "Eva Kristín Þórsdóttir",
      date: "17.03.26",
      read: "9",
      loc: "Reykjavík",
      views: 7110,
      image: U("photo-1542596594-649edbc13630"),
    },
    {
      num: "06",
      title: "Sleeping with the windows open, in Iceland.",
      excerpt:
        "Cool air, a heavy blanket, and no screen by the bed. A short field guide to building a bedroom your body actually wants to sleep in.",
      by: "Halla Jónsdóttir",
      date: "11.03.26",
      read: "6",
      loc: "Reykjavík",
      views: 5230,
      image: U("photo-1505693416388-ac5ce068fe85"),
    },
    {
      num: "07",
      title: "Eating with the season, not the supermarket.",
      excerpt:
        "A short essay on root vegetables in March, fish in April, and the quiet pleasure of letting the calendar set the menu.",
      by: "Sigrún Ólafsdóttir",
      date: "04.03.26",
      read: "7",
      loc: "Reykjavík",
      views: 4470,
      image: U("photo-1490645935967-10de6ba17061"),
    },
    {
      num: "08",
      title: "Standing more, sitting less — slowly.",
      excerpt:
        "Against the productivity-app version of standing desks. A patient look at how the body actually adapts to spending more of the day on its feet.",
      by: "Guðmundur S.",
      date: "25.02.26",
      read: "5",
      loc: "Reykjavík",
      views: 3120,
      image: U("photo-1521334884684-d80222895322"),
    },
    {
      num: "09",
      title: "Recovery is a practice, not a reward.",
      excerpt:
        "Why the strongest people you know take recovery seriously every week, not just after they’re injured. Notes from a season of unhurried training.",
      by: "Tómas Oddur Eriksson",
      date: "18.02.26",
      read: "8",
      loc: "Reykjavík",
      views: 3890,
      image: U("photo-1517836357463-d25dfeac3438"),
    },
    {
      num: "10",
      title: "The long, quiet walk after dinner.",
      excerpt:
        "A twenty-minute Italian habit borrowed for an Icelandic winter. On what a walk after the last meal of the day does to sleep, mood, and digestion.",
      by: "Eva Kristín Þórsdóttir",
      date: "10.02.26",
      read: "4",
      loc: "Reykjavík",
      views: 2740,
      image: U("photo-1476611317561-60117649dd94"),
    },
  ],
};

// ─── Spirit category data ─────────────────────────────────────────────────────

export const SPIRIT_CATEGORY: Category = {
  slug: "spirit",
  name: "Spirit",
  localName: "Andi",
  tagline: CATEGORY_BLURBS.spirit.tagline,
  description: CATEGORY_BLURBS.spirit.description,
  featuredQuote:
    "“The part of you that knows was here before you started thinking.”",

  pullQuoteText:
    "“What we call spirit is often just the willingness to sit somewhere quiet long enough to hear the rest of yourself.”",
  pullQuoteAttribution:
    "— Elín Ellingsen, on twenty years of group practice",

  gridEyebrow: "ALL SPIRIT WRITING",
  gridHeadingPrefix: "More from the ",
  gridHeadingAccent: "Spirit",
  gridHeadingDesk: " desk.",
  gridSubtext:
    "Field notes on ritual, fire, drum, and the older traditions of arriving fully in the room.",

  paginationLabel: "Showing 1–10 of 24 Spirit posts · archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other ",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Five categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Mind",
      is: "Hugur",
      href: "/category/mind",
      desc: "Attention, rest, the quiet practices that keep a clear head.",
    },
    {
      en: "Body",
      is: "Líkami",
      href: "/category/body",
      desc: "Bath culture, walking, cold water, the body’s own clock.",
    },
    {
      en: "Health",
      is: "Heilsa",
      href: "/category/health",
      desc: "Food, sleep, recovery — practical writing on the everyday.",
    },
    {
      en: "Relationship",
      is: "Sambönd",
      href: "/category/relationship",
      desc: "Friendship, love, the long conversations between people.",
    },
    {
      en: "Events",
      is: "Viðburðir",
      href: "/events",
      desc: "Small gatherings — music, readings, baths, bread.",
    },
    {
      en: "Retreats",
      is: "Afdrep",
      href: "/retreat/couples",
      desc: "Longer journeys, in small groups, at the edges of the country.",
    },
  ],

  newsletterEyebrow: "THE SPIRIT EDIT · MONTHLY",
  newsletterHeadingLine1: "One letter, once a month.",
  newsletterHeadingAccent: "Quietly.",
  newsletterBody:
    "A short note from the editors with the month’s best writing on ritual, attention, and the practices that ask very little and return a great deal.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe →",
  newsletterNote: "Joined by 7,200 readers · sent the first Sunday of each month",

  posts: [
    {
      num: "01",
      title: "Why we light fires in March.",
      excerpt:
        "A long essay on the Icelandic tradition of the spring fire — and why the practice has quietly migrated into modern retreat work, ceremony rooms, and ordinary back gardens.",
      by: "Elín Ellingsen",
      date: "10.04.26",
      read: "11",
      loc: "Kleif Farm",
      views: 8120,
      image: U("photo-1542435503-956c469947f6"),
    },
    {
      num: "02",
      title: "Ten minutes of silence at the start of the day.",
      excerpt:
        "Not meditation. Not breathing. Just silence, a chair, and the willingness to be uninterrupted for the length of a kettle. A practice that has held for nine years.",
      by: "Jón Ari Helgason",
      date: "01.04.26",
      read: "5",
      loc: "Reykjavík",
      views: 6840,
      image: U("photo-1507608616759-54f48f0af0ee"),
    },
    {
      num: "03",
      title: "On the drum, and the part of you that listens.",
      excerpt:
        "A conversation with a Reykjavík shamanic practitioner about the steady pulse that has been a doorway for human beings for as long as we have had hands.",
      by: "Elín Ellingsen",
      date: "24.03.26",
      read: "9",
      loc: "Reykjavík",
      views: 5390,
      image: U("photo-1559757175-5700dde675bc"),
    },
    {
      num: "04",
      title: "Notes from a year of attending ceremonies.",
      excerpt:
        "Twelve gatherings, twelve different traditions. What an editor learned from showing up monthly without trying to make anything happen.",
      by: "Halla Jónsdóttir",
      date: "16.03.26",
      read: "12",
      loc: "Iceland",
      views: 4880,
      image: U("photo-1469474968028-56623f02e42e"),
    },
    {
      num: "05",
      title: "A small ritual for putting the day to bed.",
      excerpt:
        "Three minutes by the kitchen window before sleep. A blow-out, a sentence, a glass of water. On the smallest possible practice that still counts.",
      by: "Sigrún Ólafsdóttir",
      date: "09.03.26",
      read: "4",
      loc: "Hafnarfjörður",
      views: 3950,
      image: U("photo-1519681393784-d120267933ba"),
    },
    {
      num: "06",
      title: "What I learned from sitting with strangers.",
      excerpt:
        "An essay on group practice, the quiet courage it takes to share a room, and what happens to a person who shows up for forty Sundays in a row.",
      by: "Jón Ari Helgason",
      date: "02.03.26",
      read: "7",
      loc: "Reykjavík",
      views: 3420,
      image: U("photo-1511632765486-a01980e01a18"),
    },
    {
      num: "07",
      title: "Praying without believing.",
      excerpt:
        "A short, careful essay on contemplative practice for the non-religious. On how the form still works, even when the metaphysics has fallen away.",
      by: "Ástráður E.",
      date: "23.02.26",
      read: "10",
      loc: "Westfjords",
      views: 5870,
      image: U("photo-1518837695005-2083093ee35b"),
    },
    {
      num: "08",
      title: "The candle on the kitchen window.",
      excerpt:
        "Why a tiny domestic ritual outperforms most apps for marking the start and end of a working day. A practice borrowed from grandmothers, intact.",
      by: "Sigrún Ólafsdóttir",
      date: "15.02.26",
      read: "4",
      loc: "Reykjavík",
      views: 2960,
      image: U("photo-1481931715705-36f5f6dbc1ed"),
    },
    {
      num: "09",
      title: "On grief, and the company of fire.",
      excerpt:
        "A piece written in the year after a loss. How a small fire, kept once a week, became the room where grief could finally sit down.",
      by: "Elín Ellingsen",
      date: "07.02.26",
      read: "8",
      loc: "Kleif Farm",
      views: 4310,
      image: U("photo-1518837695005-2083093ee35b"),
    },
    {
      num: "10",
      title: "A reading list for slow afternoons.",
      excerpt:
        "Eight short books for the hour between three and four. Poetry, memoir, essays — chosen because they leave more silence behind than they take in.",
      by: "Editors",
      date: "30.01.26",
      read: "5",
      loc: "Reykjavík",
      views: 2410,
      image: U("photo-1512820790803-83ca734da794"),
    },
  ],
};

// ─── Health category data ─────────────────────────────────────────────────────

export const HEALTH_CATEGORY: Category = {
  slug: "health",
  name: "Health",
  localName: "Heilsa",
  tagline: CATEGORY_BLURBS.health.tagline,
  description: CATEGORY_BLURBS.health.description,
  featuredQuote:
    "“Health is the long game. The dramatic interventions almost never win it.”",

  pullQuoteText:
    "“The credible advice has barely changed in a generation. The volume around it has gone up several thousand percent.”",
  pullQuoteAttribution:
    "— Dr. Þorbjörg M., on twenty years in general practice",

  gridEyebrow: "ALL HEALTH WRITING",
  gridHeadingPrefix: "More from the ",
  gridHeadingAccent: "Health",
  gridHeadingDesk: " desk.",
  gridSubtext:
    "Plain writing on food, sleep, hormones and the long arc of staying well — sourced from clinicians, not feeds.",

  paginationLabel: "Showing 1–10 of 32 Health posts · archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other ",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Five categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Mind",
      is: "Hugur",
      href: "/category/mind",
      desc: "Attention, rest, the quiet practices that keep a clear head.",
    },
    {
      en: "Body",
      is: "Líkami",
      href: "/category/body",
      desc: "Bath culture, walking, cold water, the body’s own clock.",
    },
    {
      en: "Spirit",
      is: "Andi",
      href: "/category/spirit",
      desc: "Ritual, long conversations, the examined life.",
    },
    {
      en: "Relationship",
      is: "Sambönd",
      href: "/category/relationship",
      desc: "Friendship, love, the long conversations between people.",
    },
    {
      en: "Events",
      is: "Viðburðir",
      href: "/events",
      desc: "Small gatherings — music, readings, baths, bread.",
    },
    {
      en: "Retreats",
      is: "Afdrep",
      href: "/retreat/couples",
      desc: "Longer journeys, in small groups, at the edges of the country.",
    },
  ],

  newsletterEyebrow: "THE HEALTH EDIT · MONTHLY",
  newsletterHeadingLine1: "One letter, once a month.",
  newsletterHeadingAccent: "Plainly written.",
  newsletterBody:
    "A short note from the editors with the month’s most credible writing on nutrition, sleep and the work of staying well. Sourced from clinicians, not feeds.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe →",
  newsletterNote: "Joined by 14,600 readers · sent the first Sunday of each month",

  posts: [
    {
      num: "01",
      title: "What an Icelandic doctor actually thinks about supplements.",
      excerpt:
        "A long conversation with a Reykjavík GP about what is worth taking, what is worth ignoring, and the small list of things she has been recommending for fifteen years.",
      by: "Editors",
      date: "12.04.26",
      read: "13",
      loc: "Reykjavík",
      views: 11340,
      image: U("photo-1559757148-5c350d0d3c56"),
    },
    {
      num: "02",
      title: "Eating fish, twice a week — and not much else changes.",
      excerpt:
        "On the one piece of nutrition advice that the evidence still backs, decades after the headlines moved on. A short essay on doing the simple thing forever.",
      by: "Dr. Þorbjörg M.",
      date: "05.04.26",
      read: "6",
      loc: "Reykjavík",
      views: 7820,
      image: U("photo-1467003909585-2f8a72700288"),
    },
    {
      num: "03",
      title: "Sleep before midnight, every night.",
      excerpt:
        "Why the old advice has more research behind it than almost anything else in modern health writing. On the deceptive simplicity of going to bed earlier.",
      by: "Dr. Þorbjörg M.",
      date: "28.03.26",
      read: "8",
      loc: "Reykjavík",
      views: 9610,
      image: U("photo-1531353826977-0941b4779a1c"),
    },
    {
      num: "04",
      title: "On hormones, in plain language.",
      excerpt:
        "A patient explainer for women in their thirties and forties, written without supplements to sell. What is known, what is debated, and what to ask your doctor.",
      by: "Dr. Þorbjörg M.",
      date: "20.03.26",
      read: "11",
      loc: "Reykjavík",
      views: 8470,
      image: U("photo-1576091160550-2173dba999ef"),
    },
    {
      num: "05",
      title: "The case for vegetables before everything else.",
      excerpt:
        "The one nutritional intervention that almost every clinician agrees on. On building meals around the plate’s loudest, leafiest part.",
      by: "Sigrún Ólafsdóttir",
      date: "13.03.26",
      read: "5",
      loc: "Reykjavík",
      views: 5240,
      image: U("photo-1540420773420-3366772f4999"),
    },
    {
      num: "06",
      title: "Recovery weeks: a quiet practice.",
      excerpt:
        "On planning the lighter weeks into the year on purpose. Why the strongest, healthiest people tend to take recovery as seriously as effort.",
      by: "Tómas Oddur Eriksson",
      date: "06.03.26",
      read: "7",
      loc: "Reykjavík",
      views: 4180,
      image: U("photo-1518611012118-696072aa579a"),
    },
    {
      num: "07",
      title: "Why the dark months ask for more sleep.",
      excerpt:
        "A short essay on seasonal sleep — and why a winter that adds an hour to the night quietly does more for health than most other interventions combined.",
      by: "Halla Jónsdóttir",
      date: "27.02.26",
      read: "6",
      loc: "Reykjavík",
      views: 5890,
      image: U("photo-1502136969935-8d8eef54d77b"),
    },
    {
      num: "08",
      title: "A simple framework for thinking about food.",
      excerpt:
        "Five guiding sentences a dietician keeps coming back to. Useful for anyone who has read fifty contradictory books and still feels they ate the wrong thing today.",
      by: "Dr. Þorbjörg M.",
      date: "19.02.26",
      read: "9",
      loc: "Reykjavík",
      views: 6720,
      image: U("photo-1490645935967-10de6ba17061"),
    },
    {
      num: "09",
      title: "The longevity question, asked plainly.",
      excerpt:
        "On the few interventions with serious evidence, the many with none, and the very short list a careful person actually needs to think about.",
      by: "Editors",
      date: "11.02.26",
      read: "10",
      loc: "Reykjavík",
      views: 8240,
      image: U("photo-1485827404703-89b55fcc595e"),
    },
    {
      num: "10",
      title: "When to trust your own body, and when to ask.",
      excerpt:
        "A short essay on interoception, second opinions, and the underrated skill of paying close enough attention to know when something is genuinely off.",
      by: "Dr. Þorbjörg M.",
      date: "03.02.26",
      read: "7",
      loc: "Reykjavík",
      views: 4520,
      image: U("photo-1505751172876-fa1923c5c528"),
    },
  ],
};

// ─── Relationship category data ───────────────────────────────────────────────

export const RELATIONSHIP_CATEGORY: Category = {
  slug: "relationship",
  name: "Relationship",
  localName: "Sambönd",
  tagline: CATEGORY_BLURBS.relationship.tagline,
  description: CATEGORY_BLURBS.relationship.description,
  featuredQuote:
    "“Belonging is built. It is rarely found and never finished.”",

  pullQuoteText:
    "“What two people share, over decades, is the room they kept showing up to — long after the first reason for being there had moved on.”",
  pullQuoteAttribution:
    "— Elín Ellingsen, on twenty years of couples work in Iceland",

  gridEyebrow: "ALL RELATIONSHIP WRITING",
  gridHeadingPrefix: "More from the ",
  gridHeadingAccent: "Relationship",
  gridHeadingDesk: " desk.",
  gridSubtext:
    "Long-form writing on partnership, friendship, family — and what it takes to belong to another person on purpose.",

  paginationLabel: "Showing 1–10 of 30 Relationship posts · archive back to 2024",

  otherCategoriesEyebrow: "KEEP READING",
  otherCategoriesHeadingPrefix: "Browse the other ",
  otherCategoriesHeadingAccent: "desks",
  otherCategoriesSubtext:
    "Five categories, one northern perspective. If this page spoke to you, a few others likely will too.",
  otherCategories: [
    {
      en: "Mind",
      is: "Hugur",
      href: "/category/mind",
      desc: "Attention, rest, the quiet practices that keep a clear head.",
    },
    {
      en: "Body",
      is: "Líkami",
      href: "/category/body",
      desc: "Bath culture, walking, cold water, the body’s own clock.",
    },
    {
      en: "Spirit",
      is: "Andi",
      href: "/category/spirit",
      desc: "Ritual, long conversations, the examined life.",
    },
    {
      en: "Health",
      is: "Heilsa",
      href: "/category/health",
      desc: "Food, sleep, recovery — practical writing on the everyday.",
    },
    {
      en: "Events",
      is: "Viðburðir",
      href: "/events",
      desc: "Small gatherings — music, readings, baths, bread.",
    },
    {
      en: "Retreats",
      is: "Afdrep",
      href: "/retreat/couples",
      desc: "Longer journeys, in small groups, at the edges of the country.",
    },
  ],

  newsletterEyebrow: "THE RELATIONSHIP EDIT · MONTHLY",
  newsletterHeadingLine1: "One letter, once a month.",
  newsletterHeadingAccent: "On belonging.",
  newsletterBody:
    "A short note from the editors with the month’s best writing on partnership, friendship, and the long work of finding our way to one another.",
  newsletterPlaceholder: "you@wherever.is",
  newsletterCta: "Subscribe →",
  newsletterNote: "Joined by 11,300 readers · sent the first Sunday of each month",

  posts: [
    {
      num: "01",
      title: "The Sunday phone call.",
      excerpt:
        "On the smallest possible ritual for staying close to the people you love — and why a weekly habit beats every grand reunion you have been meaning to plan.",
      by: "Halla Jónsdóttir",
      date: "13.04.26",
      read: "6",
      loc: "Reykjavík",
      views: 7820,
      image: U("photo-1517245386807-bb43f82c33c4"),
    },
    {
      num: "02",
      title: "What good listening actually looks like.",
      excerpt:
        "A long essay on the difference between waiting to speak and listening as a practice. With a small set of prompts borrowed from a Reykjavík therapist.",
      by: "Elín Ellingsen",
      date: "06.04.26",
      read: "9",
      loc: "Reykjavík",
      views: 9450,
      image: U("photo-1494790108377-be9c29b29330"),
    },
    {
      num: "03",
      title: "On the conversations we put off.",
      excerpt:
        "Why the talk you have been avoiding is rarely as bad as the avoiding. A short essay on going first — and what often shifts in the room once you do.",
      by: "Elín Ellingsen",
      date: "28.03.26",
      read: "7",
      loc: "Iceland",
      views: 6240,
      image: U("photo-1521119989659-a83eee488004"),
    },
    {
      num: "04",
      title: "Friendship after thirty, with no time to spare.",
      excerpt:
        "An honest look at the friendships of adulthood — calendars, distances, drift — and the small practices that hold the close ones together anyway.",
      by: "Ástráður E.",
      date: "21.03.26",
      read: "10",
      loc: "Reykjavík",
      views: 8910,
      image: U("photo-1543269865-cbf427effbad"),
    },
    {
      num: "05",
      title: "How to disagree, without ending the conversation.",
      excerpt:
        "A patient piece on the form of useful disagreement. With prompts and a few sentences worth practicing before the next time you really need them.",
      by: "Elín Ellingsen",
      date: "13.03.26",
      read: "8",
      loc: "Reykjavík",
      views: 5630,
      image: U("photo-1573497019418-b400bb3ab074"),
    },
    {
      num: "06",
      title: "Living alone, well.",
      excerpt:
        "An editor’s notes from a year of solo living — without loneliness as the headline. On rooms, rhythms, and the small rituals that hold a single life together.",
      by: "Katrín Þorsteinsdóttir",
      date: "06.03.26",
      read: "9",
      loc: "Reykjavík",
      views: 4980,
      image: U("photo-1493815793585-d94ccbc86df8"),
    },
    {
      num: "07",
      title: "Notes on long marriages.",
      excerpt:
        "Interviews with six couples who have been together more than thirty years. What they say about the work — and what they no longer bother to argue about.",
      by: "Editors",
      date: "27.02.26",
      read: "11",
      loc: "Iceland",
      views: 7220,
      image: U("photo-1469371670807-013ccf25f16a"),
    },
    {
      num: "08",
      title: "The small rituals that hold a couple together.",
      excerpt:
        "Not anniversaries. The kettle in the morning. The five minutes before bed. A short essay on the unspectacular practices that quietly do the heaviest lifting.",
      by: "Elín Ellingsen",
      date: "19.02.26",
      read: "6",
      loc: "Kleif Farm",
      views: 6140,
      image: U("photo-1518621736915-f3b1c41bfd00"),
    },
    {
      num: "09",
      title: "Loneliness, and what to do about it.",
      excerpt:
        "A careful essay on the modern shape of loneliness — and a short, practical list of what tends to actually help. Written without advice-column tone.",
      by: "Ástráður E.",
      date: "11.02.26",
      read: "10",
      loc: "Westfjords",
      views: 5870,
      image: U("photo-1500964757637-c85e8a162699"),
    },
    {
      num: "10",
      title: "When to leave, and when to stay.",
      excerpt:
        "On the question almost every long partnership eventually meets — and on the difference between a chapter ending and a story being over.",
      by: "Elín Ellingsen",
      date: "03.02.26",
      read: "12",
      loc: "Iceland",
      views: 8340,
      image: U("photo-1487412720507-e7ab37603c6f"),
    },
  ],
};

// ─── Category lookup map ──────────────────────────────────────────────────────

export const CATEGORIES: Record<string, Category> = {
  mind: MIND_CATEGORY,
  body: BODY_CATEGORY,
  spirit: SPIRIT_CATEGORY,
  health: HEALTH_CATEGORY,
  relationship: RELATIONSHIP_CATEGORY,
};
