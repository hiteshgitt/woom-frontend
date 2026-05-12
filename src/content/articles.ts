// ─── Article content ──────────────────────────────────────────────────────────
// Single source of truth for all strings on the `/article/[slug]` route.
// page.tsx has ZERO hardcoded content strings.
//
// Discriminated-union body blocks allow the renderer to handle:
//  - prose paragraphs with inline marks and footnote refs
//  - section headings (h3)
//  - pull-quotes (blockquote)

// ─── Prose types ──────────────────────────────────────────────────────────────

export type ProseRun =
  | { kind: "text"; text: string }
  | { kind: "mark"; text: string } // yellow highlight
  | { kind: "fn"; n: number }; // superscript footnote ref

export type ArticleBodyBlock =
  | { type: "p"; runs: ProseRun[] }
  | { type: "h3"; text: string; id?: string }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; caption: string };

// ─── Article type ─────────────────────────────────────────────────────────────

export type RelatedItem = {
  num: string;
  cat: string;
  title: string;
  img: string;
  readTime: string;
  by: string;
  href: string;
};

export type TocItem = {
  id: string;
  label: string;
};

export type Article = {
  slug: string;
  /** Top-left breadcrumb trail items */
  breadcrumb: string[];
  /** Top-right breadcrumb data (location + weather) */
  breadcrumbMeta: string;
  /** Eyebrow above h1 */
  kicker: string;
  title: string;
  /** Italic dek / subheadline */
  dek: string;
  /** Hero image filename in /cd-assets/ */
  heroImage: string;
  /** Hero image caption */
  heroCaption: string;
  /** Hero photo index label (e.g. "01 / 08") */
  heroIndex: string;
  /** Article body blocks */
  body: ArticleBodyBlock[];
  /** Table of contents items for the left side rail */
  toc: TocItem[];
  /** Filed-by section */
  filedBy: string;
  /** Footnotes */
  footnotes: { n: number; text: string; emText?: string }[];
  /** Related articles section */
  relatedEyebrow: string;
  relatedHeading: string;
  related: RelatedItem[];
  /** Newsletter section */
  newsletterEyebrow: string;
  newsletterHeading: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  newsletterNote: string;
  /** Colophon */
  colophonLine1: string;
  colophonLine2: string;
  colophonLine3: string;
  colophonCopyright: string;
  /** Read time used in TopNav right slot */
  readTime: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
// Featured article — sourced from the wooom journal:
// https://www.wooom.is/en/journal/northern-lights-in-iceland-in-september-what-you-actually-need-to-know

export const FEATURED_ARTICLE: Article = {
  slug: "northern-lights-in-september",

  breadcrumb: ["Journal", "Spirit", "Longform"],
  breadcrumbMeta: "Hvalfjörður · 64°22′ N · 21°44′ W · +4°C · NW 6 m/s",

  kicker: "FEATURE · SPIRIT · LONGFORM",
  title: "Northern lights\nin Iceland\nin September.",
  dek: "Why September is statistically one of the best months for the aurora — better on average than deep winter — and what it actually takes to give yourself the best chance of seeing them.",

  heroImage: "img-northern-lights.webp",
  heroCaption:
    "Fig. 01 · Green aurora over snow-covered mountains near Kleif Farm in Hvalfjörður. Photograph by Daniel Mirlea (Unsplash).",
  heroIndex: "01 / 04",

  body: [
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Every year, as summer turns, we start receiving the same question from our customers. Some version of: will we see the northern lights?",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "It is a fair question and it deserves an honest answer rather than the enthusiastic but vague reassurance that most Iceland travel guides offer. So here is what we actually know, what September specifically means for the aurora, and what you can do to give yourself the best possible chance.",
        },
      ],
    },
    {
      type: "h3",
      id: "september-best",
      text: "Why September is actually the best month — not just the start of the season",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The northern lights require two things in combination: darkness and solar activity. For much of the Icelandic summer, the first of those is simply not available. The midnight sun means the sky never gets dark enough for the aurora to be visible, regardless of how active the solar wind is.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "September is when that changes. The nights return. By the time the Wooom retreat takes place in mid September, Iceland has around twelve hours of darkness. The sky gets genuinely dark and it does so early enough in the evening that you do not have to stay up until three in the morning to have a chance.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "But here is the part that most aurora guides miss entirely. ",
        },
        {
          kind: "mark",
          text: "September is not just the opening of the season. For a specific scientific reason, it is statistically one of the best months of the entire year — better, on average, than the deep darkness of December or January.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The reason is the Russell McPherron effect. Geophysicists James Russell and Robert McPherron identified in the 1970s that around the equinoxes, in late March and late September, the geometry of the Earth's magnetic field relative to the sun creates a particular alignment that makes it unusually receptive to the solar wind.",
        },
        { kind: "fn", n: 1 },
        {
          kind: "text",
          text: " The magnetic field opens, in effect, and the charged particles that produce the aurora get in more easily. The result is a documented statistical peak in geomagnetic activity at the equinoxes that consistently outperforms mid winter.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The autumn equinox in 2026 falls on 23 September. The Wooom retreat runs from 10 to 13 September — sitting inside the window when the Russell McPherron effect is building toward its peak. This is not coincidence. It is one of the reasons September was chosen.",
        },
      ],
    },
    {
      type: "quote",
      text: "“The Russell McPherron effect means Earth’s magnetic field is unusually receptive to solar wind around equinoxes. September is statistically one of the best months for aurora — better on average than deep winter.”",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "September also has practical advantages over winter that matter for the experience of actually watching the lights. The storms that make January and February viewing unpredictable are less common. The temperatures are cold but comfortable. You can stand outside for an hour without losing feeling in your hands. The roads are fully clear. And the landscape, the mountains, the fjords, the particular quality of September light during the day is at its finest. Viewing the aurora in mid winter often means watching from a car park in a blizzard. September lets you stand still and actually look.",
        },
      ],
    },
    {
      type: "image",
      src: "img-hvammsvik.webp",
      caption:
        "Fig. 02 · Geothermal pools at Hvammsvík, the first warm landing of the retreat.",
    },
    {
      type: "h3",
      id: "good-year",
      text: "2026 is a particularly good year",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The sun operates on an eleven year cycle of activity, moving between solar minimum and solar maximum. At solar maximum, the sun produces more solar flares and coronal mass ejections, the events that drive geomagnetic storms and create the most vivid aurora displays.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Solar Cycle 25 peaked around 2025, one of the most active cycles in over a decade. In 2026, solar activity remains elevated. This means the probability of strong geomagnetic storms, and therefore dramatic aurora displays, is significantly higher than in quieter years. Guides who visited Iceland three or four years ago and saw modest displays are working from a different solar environment than the one that exists now.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "We are not promising a display. No one can promise a display. But the conditions that make displays possible are as favourable as they have been in many years, and September sits squarely within the window when those conditions can be seen.",
        },
      ],
    },
    {
      type: "image",
      src: "img-romantic-retreat.webp",
      caption: "Fig. 03 · Kleif Farm at dusk on a clear September evening.",
    },
    {
      type: "h3",
      id: "what-determines",
      text: "What actually determines whether you see them",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Three factors determine whether you see the northern lights on any given night. In order of importance they are cloud cover, solar activity, and light pollution.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Cloud cover is the one most people underestimate. The aurora can be blazing above Iceland and completely invisible to anyone under a cloud. This is why flexibility matters more than any other preparation. The best aurora viewers are the ones who check the forecast, watch where the clouds are moving, and are willing to drive twenty minutes in any direction to find a gap in the sky.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Solar activity is measured using the Kp index, a scale from zero to nine. Anything above Kp 3 is generally promising for Iceland given its latitude. The Icelandic Meteorological Office publishes an aurora forecast daily at vedur.is, updated around six in the evening. The app My Aurora Forecast is also reliable and will send notifications when activity increases. Check both before going out.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Light pollution matters less in Iceland than in most countries, because most of Iceland has very little of it. Reykjavík itself has enough to reduce a modest display to near invisibility, but fifteen minutes outside the city the sky opens up completely. Hvalfjörður specifically, the fjord where the Wooom retreat arrives, is listed by aurora experts as one of the finest viewing locations near Reykjavík precisely because it has almost no artificial light.",
        },
      ],
    },
    {
      type: "image",
      src: "img-iceland-perfect.webp",
      caption: "Fig. 04 · The valley around Kleif, mid September light.",
    },
    {
      type: "h3",
      id: "what-its-like",
      text: "What seeing them is actually like",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "There is a gap between the photographs and the experience that is worth closing before you arrive.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The long exposure photography that fills Instagram makes every aurora look like a blazing green curtain filling the entire sky. Most real aurora displays are quieter than that. A faint smear of pale green or white moving slowly across the northern horizon. A brighter pulse that comes and goes over twenty minutes. Occasionally, during a strong geomagnetic storm, something that does fill the sky, moving fast, green and sometimes pink and purple, overhead and in every direction at once. But that is the exception rather than the rule.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "This does not mean the modest displays are disappointing. The experience of standing outside in cold dark Iceland, watching something move in the sky that has no sound and no explanation that fully satisfies, is one that almost everyone describes as singular. The scale of it. The silence around it. The particular feeling of being very small and very present at the same time.",
        },
      ],
    },
    {
      type: "quote",
      text: "“Standing in cold dark Iceland watching something move silently across the sky is an experience almost everyone describes as singular. Photographs never quite capture it.”",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Watching the northern lights with a partner adds something that solo viewing does not have. The shared astonishment. The standing in the dark together, neither of you with anything useful to say. The looking at each other afterwards with the particular expression that means: that was real and we were both here for it.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "That shared experience is not something you can plan. But you can create the conditions for it. Being in the right place, at the right time of year, in a landscape dark enough to see what the sky is doing.",
        },
      ],
    },
    {
      type: "image",
      src: "img-fire-ceremony-real.webp",
      caption: "Fig. 05 · Fire ceremony at the farm, before the night sky opens.",
    },
    {
      type: "h3",
      id: "hvalfjordur",
      text: "Hvammsvík and Hvalfjörður at night",
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "The Wooom retreat begins at Hvammsvík hot springs in Hvalfjörður. The fjord is one of the recommended aurora viewing locations near Reykjavík, for the simple reason that the 1998 tunnel means almost nobody comes here and the sky is correspondingly dark.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "Sitting in a warm geothermal hot tub in Hvalfjörður on a clear September night, with the mountains on both sides of the fjord and the steam rising into cold air, is already an extraordinary experience. If the aurora appears above it, we would ask you kindly not to tell us about it because we will be unbearably jealous.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "At Kleif Farm, the nights in September are dark in the way that very few places accessible from a European capital city can offer. The farmhouse sits in the mountains away from any significant light source. There is no town nearby. No road with traffic. The light pollution that makes aurora hunting from Reykjavík, or from most hotels within convenient distance of the city, a compromised experience simply does not exist here. On clear nights the stars are visible in the way that city dwellers rarely see them. Not a scattering but a density that takes a moment to process.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "This matters more than people expect before they arrive. A modest aurora display that would be nearly invisible from a hotel window in Reykjavík is a clear, vivid event from the farmyard at Kleif. The darkness is a genuine asset. It is one of the things the September retreat date and the Kleif Farm location were chosen for.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "And on the nights when the Kp index rises and the clouds part and the Russell McPherron window is open and the solar wind arrives, Kleif Farm in Hvalfjörður on a September night is exactly the kind of place that produces the experience people spend years trying to have.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          kind: "text",
          text: "We cannot promise it. We hope very much that it happens. And we can tell you that the conditions — the darkness, the latitude, the season, the solar activity — are as well aligned as they have been in a decade.",
        },
      ],
    },
  ],

  toc: [
    { id: "september-best", label: "Why September is the best month" },
    { id: "good-year", label: "2026 is a particularly good year" },
    { id: "what-determines", label: "What actually determines whether you see them" },
    { id: "what-its-like", label: "What seeing them is actually like" },
    { id: "hvalfjordur", label: "Hvammsvík and Hvalfjörður at night" },
  ],

  filedBy: "Ragnar Vilberg Gunnarsson",

  footnotes: [
    {
      n: 1,
      text: "Russell, C. T., & McPherron, R. L. (1973). Semiannual variation of geomagnetic activity. ",
      emText: "Journal of Geophysical Research, 78(1)",
    },
  ],

  relatedEyebrow: "KEEP READING · WOOOM JOURNAL",
  relatedHeading: "Three more from\nthis season.",
  related: [
    {
      num: "03",
      cat: "Body",
      title: "Hvammsvík hot springs: the hidden gem on the way to Wooom.",
      img: "img-hvammsvik.webp",
      readTime: "6 min",
      by: "Ragnar V. G.",
      href: "/article/northern-lights-in-september",
    },
    {
      num: "09",
      cat: "Retreats",
      title: "The most romantic retreat in Iceland.",
      img: "img-romantic-retreat.webp",
      readTime: "6 min",
      by: "Elín E.",
      href: "/article/northern-lights-in-september",
    },
    {
      num: "11",
      cat: "Retreats",
      title: "Why Iceland is the perfect destination for a couples retreat.",
      img: "img-iceland-perfect.webp",
      readTime: "6 min",
      by: "Ragnar V. G.",
      href: "/article/northern-lights-in-september",
    },
  ],

  newsletterEyebrow: "THE WOOOM LETTER · ONE EMAIL / MONTH",
  newsletterHeading: "Quiet writing\nfrom the north.",
  newsletterPlaceholder: "your@email.com",
  newsletterCta: "Subscribe →",
  newsletterNote: "No advertising · one-click unsubscribe",

  colophonLine1: "Published from Reykjavík · MMXXIII → MMXXVI",
  colophonLine2: "Set in Space Grotesk & JetBrains Mono",
  colophonCopyright: "© 2026 wooom ehf",
  colophonLine3: "",

  readTime: "12",
};
