// ─── Events content ────────────────────────────────────────────────────────────
//
// Mock events for the <EventStrip /> on /sections (and any future production
// surface). Events are advertised activities — yoga classes, walks, meetups,
// retreats — that organisers pay to publish on wooom. The type field is a
// controlled vocabulary; the editorial team moderates submissions before they
// go live.

export const EVENT_TYPES = [
  "Yoga",
  "Walk",
  "Meetup",
  "Workshop",
  "Class",
  "Retreat",
  "Talk",
  "Ceremony",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export type EventCreator = {
  name: string;
  /** Optional role / title shown on the subpage, e.g. "Yoga teacher". */
  role?: string;
  /** Optional short bio shown on the subpage. */
  bio?: string;
};

export type WooomEvent = {
  slug: string;
  title: string;
  type: EventType;
  /** Pre-formatted display time, e.g. "20 May · 06:30". */
  timeLabel: string;
  /** ISO datetime — kept for sorting / future relative-time work. */
  datetime: string;
  /** Short, human-readable location, e.g. "Þingvellir National Park". */
  location: string;
  /** Long-form body shown on the subpage. */
  description: string;
  creator: EventCreator;
  /** Cover image filename in /cd-assets/. */
  image: string;
  /** Price in Icelandic króna. Omit for free events. */
  priceIsk?: number;
};

export const EVENTS: WooomEvent[] = [
  {
    slug: "sunrise-yoga-thingvellir",
    title: "Sunrise yoga at Þingvellir.",
    type: "Yoga",
    timeLabel: "20 May · 06:30",
    datetime: "2026-05-20T06:30:00",
    location: "Þingvellir National Park",
    description:
      "Two hours on the edge of the rift valley as the sun climbs. A slow vinyasa flow on mats laid out facing the lake, with a long savasana to close. Bring your own layers — it is colder than you think at 600m before sunrise. We meet at the visitor centre at 06:00 and walk to the practice site together.",
    creator: {
      name: "Helga Sigurðardóttir",
      role: "Yoga teacher",
      bio: "Helga has taught yoga in Reykjavík for twelve years and leads sunrise sessions across Iceland during the lighter months.",
    },
    image: "img-iceland-perfect.webp",
  },
  {
    slug: "glacier-walk-solheimajokull",
    title: "Glacier walk: Sólheimajökull.",
    type: "Walk",
    timeLabel: "24 May · 09:00",
    datetime: "2026-05-24T09:00:00",
    location: "Sólheimajökull, South Iceland",
    description:
      "A guided three-hour traverse on the Sólheimajökull glacier tongue. Crampons, helmet and ice axe provided. Suitable for moderately fit adults — the route involves a 200m elevation gain over loose moraine before the ice. Lunch served at the base hut on return.",
    creator: {
      name: "Jón Magnússon",
      role: "Mountain guide",
      bio: "IFMGA-certified guide based in Vík. Twenty seasons on Iceland's southern glaciers.",
    },
    image: "img-northern-lights.webp",
    priceIsk: 12500,
  },
  {
    slug: "hot-spring-meetup-reykjadalur",
    title: "Hot-spring meetup at Reykjadalur.",
    type: "Meetup",
    timeLabel: "22 May · 14:00",
    datetime: "2026-05-22T14:00:00",
    location: "Reykjadalur Valley",
    description:
      "An informal afternoon at the river hot springs above Hveragerði. Bring swimwear, a towel and something to share — we hold space for an hour of soaking and conversation, no agenda. Limited to twelve so the pools feel quiet.",
    creator: {
      name: "Anna Þórsdóttir",
      role: "Community host",
      bio: "Anna organises monthly slow-living meetups in and around Reykjavík.",
    },
    image: "img-hvammsvik.webp",
  },
  {
    slug: "pottery-workshop-northern-clay",
    title: "Pottery workshop with northern clay.",
    type: "Workshop",
    timeLabel: "26 May · 18:30",
    datetime: "2026-05-26T18:30:00",
    location: "Listasmiðjan, Reykjavík",
    description:
      "A three-hour evening session shaping mugs and small bowls from clay sourced near Akureyri. All tools and aprons provided; finished pieces are kiln-fired and posted to you the following week. No experience required.",
    creator: {
      name: "Tómas Oddur Eriksson",
      role: "Ceramicist",
      bio: "Tómas runs Listasmiðjan, a small studio in the harbour district, and teaches throughout the year.",
    },
    image: "img-couple-questions.webp",
    priceIsk: 9800,
  },
  {
    slug: "cold-water-class-nautholsvik",
    title: "Cold-water immersion class.",
    type: "Class",
    timeLabel: "19 May · 07:00",
    datetime: "2026-05-19T07:00:00",
    location: "Nauthólsvík Beach",
    description:
      "A 90-minute morning class covering breath, the cold-water response, and a guided 4-minute immersion in the sea. Geared at beginners — we walk through everything that happens to the body and how to read your own signals. Sauna access included after.",
    creator: {
      name: "Elín Ellingsen",
      role: "Practitioner",
      bio: "Elín teaches breath and cold-exposure work across the Reykjavík area.",
    },
    image: "img-hot-tub.jpg",
    priceIsk: 4500,
  },
  {
    slug: "silent-retreat-kleif-farm",
    title: "Three-day silent retreat at Kleif Farm.",
    type: "Retreat",
    timeLabel: "05 Jun · 16:00",
    datetime: "2026-06-05T16:00:00",
    location: "Kleif Farm, Hvalfjörður",
    description:
      "Arrive Friday evening, leave Monday morning. Three nights of silent meals, long walks, and unstructured time. Full board, single rooms, sauna and hot tub on site. Twelve places. Suitable for first-time retreat-goers — guidance is offered but never required.",
    creator: {
      name: "Ragnar Vilberg Gunnarsson",
      role: "Retreat host",
      bio: "Ragnar has hosted retreats at Kleif Farm since 2019.",
    },
    image: "img-romantic-retreat.webp",
    priceIsk: 89000,
  },
  {
    slug: "talk-slow-living-north",
    title: "Slow living in the north.",
    type: "Talk",
    timeLabel: "21 May · 19:30",
    datetime: "2026-05-21T19:30:00",
    location: "Norðurpólinn, Reykjavík",
    description:
      "An hour-long conversation about the rhythms of life above 64° latitude — long winters, short summers, and what a more deliberate pace asks of us. Q&A and tea after. Seats are limited; doors open at 19:00.",
    creator: {
      name: "Helga Sigurðardóttir",
      role: "Writer & yoga teacher",
    },
    image: "img-fireplace.jpg",
    priceIsk: 2500,
  },
  {
    slug: "fire-ceremony-kleif",
    title: "Fire ceremony at Kleif.",
    type: "Ceremony",
    timeLabel: "30 May · 21:00",
    datetime: "2026-05-30T21:00:00",
    location: "Kleif Farm, Hvalfjörður",
    description:
      "A traditional fire ceremony at the farm — three hours around an open fire to mark release, intention, or gratitude. Held quarterly with the lunar calendar. Bring something small to burn (paper, a written intention) if you wish. Hot drinks and rugs provided.",
    creator: {
      name: "Elín Ellingsen",
      role: "Practitioner",
      bio: "Elín leads ceremony work at Kleif Farm throughout the year.",
    },
    image: "img-fire-ceremony-real.webp",
  },
];

/** Look up an event by slug. Returns undefined if not found. */
export function findEvent(slug: string): WooomEvent | undefined {
  return EVENTS.find((e) => e.slug === slug);
}

/**
 * ISK price formatter — e.g. 12500 → "12.500 kr".
 *
 * Deterministic: builds the thousands-separated string manually so the result
 * is identical on the server and in the browser regardless of available
 * locale data. (Node without full-icu produces "12,500", the browser with
 * is-IS locale produces "12.500" — that mismatch crashes hydration.)
 */
export function formatIsk(amount: number): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${grouped} kr`;
}
