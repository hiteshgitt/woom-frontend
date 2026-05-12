// ─── Types ────────────────────────────────────────────────────────────────────

export type AlternatingSection = {
  /** Optional uppercase eyebrow above the heading. */
  label?: string;
  /** Heading. Wrap the accent phrase in *asterisks* — rendered as italic. */
  heading: string;
  /** Body copy. Use blank lines between paragraphs. */
  body: string;
  /** Image filename under /retreat/. */
  image: string;
  imageAlt: string;
  /** Image side. Determines the alternating rhythm. */
  imageSide: "left" | "right";
};

export type PhotoItem = { src: string; alt: string; caption?: string };

export type PhotoStripData = {
  eyebrow: string;
  heading: string;
  body?: string;
  images: PhotoItem[];
};

export type Guide = {
  name: string;
  role: string;
  bio: string;
  quote: string;
  image: string;
};

export type Faq = { q: string; a: string };

export type PricingFact = { k: string; v: string };

export type Retreat = {
  slug: string;

  // Hero
  heroPretitle: string;
  heroTitle: string; // accept *italic* markers
  heroSubtitle: string;
  heroImage: string;
  heroQuote: string;
  heroCoords: string;

  // Pricing card (in hero + standalone pricing section)
  price: string;
  priceUnit: string;
  pricingFacts: PricingFact[];
  cta: { label: string; href: string };
  ctaSecondary: { label: string; href: string };

  // Alternating text + image sections
  whyIceland: AlternatingSection;
  experience: AlternatingSection;
  whoFor: AlternatingSection;
  privateRetreat: AlternatingSection;
  whatsDifferent: AlternatingSection;

  // Photo collections
  homeInMountains: PhotoStripData;
  privateExperience: PhotoStripData;

  // Guides
  guidesEyebrow: string;
  guidesHeading: string;
  guides: Guide[];

  // Pricing section
  pricingEyebrow: string;
  pricingHeading: string;
  inclusions: string[];
  pricingCapacity: string;

  // Philosophy
  philosophyEyebrow: string;
  philosophyHeading: string;
  philosophyBody: string;
  philosophyQuote: string;

  // FAQ
  faqEyebrow: string;
  faqHeading: string;
  faqs: Faq[];

  // Closing
  closingHeading: string;
};

// ─── Couples retreat ──────────────────────────────────────────────────────────

export const COUPLES_RETREAT: Retreat = {
  slug: "couples",

  heroPretitle: "Wake up in Iceland",
  heroTitle: "A luxury *couples retreat* in Iceland.",
  heroSubtitle: "September 2026 · 7 couples only",
  heroImage: "/retreat/hero-bg.png",
  heroQuote:
    "Sometimes the most powerful thing a couple can do is pause long enough to remember why they chose each other.",
  heroCoords: "Kleif Farm · 64°22′ N · 21°44′ W",

  price: "$8,600",
  priceUnit: "per couple",
  pricingFacts: [
    { k: "Dates", v: "September 10–13, 2026" },
    { k: "Couples", v: "7 only · private buyout" },
    { k: "Nights", v: "3 nights · 4 days" },
    { k: "Meals", v: "All included" },
  ],
  cta: { label: "Reserve your place →", href: "#pricing" },
  ctaSecondary: { label: "Have questions?", href: "#" },

  whyIceland: {
    label: "Exclusive",
    heading: "Why Iceland for a *couples retreat*.",
    body: `Iceland carries an energy unlike anywhere else on earth. For couples, this landscape does something extraordinary. It strips away the noise of everyday life and creates space for real connection.

The hot springs, the volcanic landscape, the clean air and magical light. It reconnects you to yourself. And when you find yourself again, you find each other.`,
    image: "/retreat/strip-hotsprings.png",
    imageAlt: "Hvammsvík hot springs, Iceland",
    imageSide: "right",
  },

  experience: {
    heading: "The retreat *experience*.",
    body: `Over the course of four days we invite you to bring your relationship into this extraordinary landscape and let it breathe. To nourish it. Celebrate it. Strengthen it through joy, real connection, meaningful experiences and new friendships.

Dance, nature walks and fire ceremony under the stars. We explore masculinity and femininity, the energies that attract, balance and strengthen a relationship. We look at love languages, personal needs and shared dreams. We ask the questions most couples never find time for.

Come to strengthen the love, the joy and the connection.`,
    image: "/retreat/experience.png",
    imageAlt: "Couples gathered for the retreat experience",
    imageSide: "left",
  },

  whoFor: {
    heading: "Who this *retreat* is for.",
    body: `This retreat is for couples who are ready to invest in their relationship — not because something is broken, but because something is worth protecting. For couples who feel the pull of busy lives, full schedules and too little time for each other.

For couples who want to reconnect, reignite the spark and remember what it feels like to truly be present together.

You do not need to be in crisis to come. You need to be curious. About each other. About what is possible when you step away from everything else and step toward each other.`,
    image: "/retreat/who-its-for.png",
    imageAlt: "Couple connecting on the retreat",
    imageSide: "right",
  },

  privateRetreat: {
    heading: "Kleif Farm — your *private retreat* in Iceland.",
    body: `Kleif Farm is a beautifully renovated boutique luxury farmhouse just outside Reykjavík, nestled in the heart of the Icelandic mountains. It is booked exclusively for Wooom. Seven couples, total privacy — the entire farm is yours.

Everything is taken care of. All meals included, three-course group dinners prepared by our chef using the finest Icelandic ingredients. Group transport included — we pick you up in Reykjavík, stop at the legendary Hvammsvík hot springs on the way, and drop you back in Reykjavík at the end of the retreat.`,
    image: "/retreat/kleif-main.png",
    imageAlt: "Kleif Farm, the private retreat",
    imageSide: "left",
  },

  whatsDifferent: {
    label: "One of a kind",
    heading: "What makes this couples retreat *different*.",
    body: `Most retreats give you a schedule. We give you an experience. Wooom is the only couples retreat in Iceland that combines exclusive private accommodation, curated couples exercises, our acclaimed chef, hot springs, ecstatic dance and fire ceremony — all in one seamless four-day journey.

Seven couples. An extraordinary, exclusive farmhouse. The raw, untamed energy of Iceland.

This is not couples therapy. It is something far more joyful. Four days of real attention, laughter, depth and celebration for your relationship, in one of the most extraordinary places on earth.

This is an alcohol-free retreat. We find that the most memorable evenings happen when everyone is fully present. Exclusive. Intimate. Joyful. And one of a kind.`,
    image: "/retreat/whats-different.png",
    imageAlt: "What makes this couples retreat different",
    imageSide: "right",
  },

  homeInMountains: {
    eyebrow: "Your home — in the mountains",
    heading: "A landscape that holds *you*.",
    images: [
      { src: "/retreat/strip-horses.png", alt: "Horses at Kleif farm" },
      { src: "/retreat/strip-mountains.png", alt: "Icelandic mountains" },
      { src: "/retreat/strip-fire.png", alt: "Fireplace at Kleif Farm" },
      { src: "/retreat/strip-dining.png", alt: "Dining at Kleif Farm" },
      { src: "/retreat/strip-villa.png", alt: "Kleif Farm villa exterior" },
      { src: "/retreat/strip-morning.png", alt: "Morning at Kleif Farm" },
    ],
  },

  privateExperience: {
    eyebrow: "Your private experience",
    heading: "Inside the *farmhouse*.",
    images: [
      { src: "/retreat/kleif-lounge.png", alt: "Kleif lounge area" },
      { src: "/retreat/kleif-bedroom.png", alt: "Bedroom at Kleif" },
      { src: "/retreat/kleif-bathroom.png", alt: "Bathroom at Kleif" },
      { src: "/retreat/kleif-detail.png", alt: "Detail at Kleif" },
      { src: "/retreat/kleif-bedroom2.png", alt: "Bedroom at Kleif" },
    ],
  },

  guidesEyebrow: "Your guides",
  guidesHeading: "People who hold *the space*.",
  guides: [
    {
      name: "Elín Ellingsen",
      role: "Life Coach · Healer · Hypnotherapist · Shamanic Practitioner",
      bio: "Elín is a life coach, healer, hypnotherapist, and shamanic practitioner with 30 years of experience helping people remove what holds them back and step into their fullest potential. Trained personally by the legendary Dolores Cannon, and shaped by 15 years of Buddhist practice and years of deep study in India, the Americas, and Europe — she brings rare depth and authenticity to everything she does.",
      quote:
        "She doesn't fix people. She walks beside them as they find their own way home.",
      image: "/retreat/elin.webp",
    },
    {
      name: "Ragnar Vilberg Gunnarsson",
      role: "Facilitator · Co-Host · Leadership & Human Dynamics",
      bio: "Ragnar is a facilitator, leader, and explorer of human dynamics with over 25 years of experience guiding people through the conversations that actually matter — trust, communication, and the kind of change that sticks.",
      quote:
        "When people step away from the noise and show up fully — to themselves and to each other — something important begins to shift.",
      image: "/retreat/ragnargunnars.webp",
    },
    {
      name: "Tómas Oddur Eriksson",
      role: "Movement & Mindfulness Guide",
      bio: "Tómas is a movement guide, mindfulness teacher, and joy-bringer with over a decade of experience helping people let go, move freely, and reconnect with themselves through dance, yoga, and meditation. Holding a Master's in Dance Movement Psychotherapy — he brings both depth and a genuinely infectious energy to everything he does.",
      quote: "He doesn't teach steps. He opens doors.",
      image: "/retreat/tommi.webp",
    },
    {
      name: "Halldóra Geirharðsdóttir",
      role: "Actress · Theatre Director · Storyteller",
      bio: "Halldóra is one of Iceland's most celebrated actresses and theatre creators. For 30 years a leading figure at the City Theatre of Reykjavík, with a career spanning drama, comedy, film, and television that has earned her recognition both at home and internationally.",
      quote: "Can waking up be a fun journey? There is only one way to find out.",
      image: "/retreat/halldora.webp",
    },
  ],

  pricingEyebrow: "Pricing",
  pricingHeading: "Retreat pricing and *what's included*.",
  inclusions: [
    "Four days, three nights at Kleif Farm — a full private buyout, the entire farmhouse is yours. Each couple has a private room with en-suite bathroom.",
    "All meals by our chef — breakfast, lunch and three-course dinners.",
    "Full couples programme — couples exercises, men's session, women's session.",
    "Hvammsvík hot springs — included in your arrival journey.",
    "Ecstatic dance, fire ceremony and nature walks.",
    "Exclusive evening performance with stand-up and storytelling.",
    "Transport from Reykjavík to Kleif and all experiences.",
    "Geothermally heated hot tubs at the farm.",
  ],
  pricingCapacity: "Limited to 7 couples · September 10–13, 2026",

  philosophyEyebrow: "The wooom philosophy",
  philosophyHeading: "This retreat is not about *fixing* relationships.",
  philosophyBody: `It is about creating the conditions where connection can grow naturally. Time. Presence. Nature. Conversation. Shared experiences. And yes — laughter, dancing and moments of pure joy together.

Relationships do not take care of themselves. They deepen when we nourish them with attention, curiosity and play. This retreat is an invitation to step out of everyday life for a few days and rediscover the simple things that bring two people closer.`,
  philosophyQuote:
    "Because sometimes the most powerful thing a couple can do is pause long enough to remember why they chose each other — and then celebrate it.",

  faqEyebrow: "Questions",
  faqHeading: "Frequently *asked* questions.",
  faqs: [
    {
      q: "Is this couples therapy?",
      a: "No. This is not couples therapy and we are not therapists. This is a luxury retreat experience that creates space, time and the conditions for real connection. Think of it as a powerful reset — one that happens through nature, shared experiences, music, movement and honest conversation. Many couples come simply because they want more of each other, not because something is wrong.",
    },
    {
      q: "Where does the retreat take place?",
      a: "The retreat is held at Kleif Farm in Hvalfjörður, 35 minutes from Reykjavík. The farm sits in one of Iceland's most dramatic and unspoiled fjords, close to Þingvellir National Park, the Golden Circle, Glymur waterfall, Hvammsvík hot springs and the Blue Lagoon. Borgarfjörður and the Snæfellsnes Peninsula are also within easy reach. We handle all transport — we pick you up in Reykjavík and bring you home at the end.",
    },
    {
      q: "Can we come if our relationship is in a good place?",
      a: "Absolutely — and most of our couples do. You do not need to be struggling to benefit from three nights of focused time together. The retreat is designed to deepen connection that is already there, not just repair what is missing. Couples who come from a strong place often find the experience takes them somewhere they did not expect.",
    },
    {
      q: "What happens on each day?",
      a: "Thursday is arrival — we meet in Reykjavík, travel together to Hvammsvík hot springs and arrive at Kleif Farm in the evening. Friday and Saturday are the heart of the programme — couples exercises, men's and women's sessions, ecstatic dance, nature walks, fire ceremony, shared meals and an exclusive evening performance. Sunday the 13th is integration and departure. The pace is intentional — full but never rushed.",
    },
    {
      q: "Is the retreat really alcohol free?",
      a: "Yes. The retreat is fully alcohol free. This is a deliberate choice — presence is everything here, and alcohol gets in the way of it. Most couples tell us afterwards that the alcohol-free environment contributed more to the experience than they expected.",
    },
    {
      q: "What is included in the price?",
      a: "Four days, three nights at Kleif Farm, all meals prepared by a private chef, transport from Reykjavík, and the full programme. Hvammsvík hot springs on arrival, ecstatic dance, fire ceremony, nature walks, exclusive evening performance, and full access to the farm and hot tubs. Your flights are not included.",
    },
    {
      q: "How do we apply?",
      a: "Fill in the enquiry form above and we will be in touch within 48 hours. Because we take only 7 couples, we have a short conversation before confirming your place — to make sure the retreat is the right fit for you and that you are the right fit for the group.",
    },
  ],

  closingHeading:
    "Exclusive. Intimate. Joyful. *And one of a kind.*",
};
