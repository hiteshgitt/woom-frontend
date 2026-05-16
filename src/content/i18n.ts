// ─── Translations ─────────────────────────────────────────────────────────────
// Single source of truth for all UI chrome strings on the site, in both
// supported languages (en / is). Sourced from the Raggi glossary at
// .claude/docs/Heildarorðalisti_Full Glossary.md.
//
// Strings are keyed semantically: <surface>.<element>. Consumers reach for
// these via the `useT()` hook in `@/lib/i18n` — never hardcode chrome strings
// in components.
//
// Editorial content (article titles, body copy, post excerpts, retreat
// philosophy, etc.) is NOT in this file — that's literary content that lives
// alongside the data fixtures in src/content/ and gets translated by an
// editor, not by glossary lookup.

export type Lang = "en" | "is";

export const TRANSLATIONS = {
  // ─── Top utility bar (EyebrowNav) ─────────────────────────────────────────
  "eyebrow.instagram": { en: "Instagram", is: "Instagram" },
  "eyebrow.facebook": { en: "Facebook", is: "Facebook" },
  "eyebrow.advertisers": { en: "Advertisers", is: "Auglýsendur" },

  // ─── Main navigation — categories ─────────────────────────────────────────
  "nav.mind": { en: "Mind", is: "Hugur" },
  "nav.body": { en: "Body", is: "Líkami" },
  "nav.spirit": { en: "Spirit", is: "Andi" },
  "nav.health": { en: "Health", is: "Heilsa" },
  "nav.relationship": { en: "Relationship", is: "Sambönd" },
  "nav.events": { en: "Events", is: "Viðburðir" },
  "nav.journal": { en: "Journal", is: "Blog" },

  // ─── Buttons / CTAs ───────────────────────────────────────────────────────
  "cta.login": { en: "Login", is: "Innskráning" },
  "cta.signup": { en: "Signup", is: "Nýskráning" },
  "cta.subscribe": { en: "Subscribe →", is: "Gerast áskrifandi →" },
  "cta.subscribeShort": { en: "Subscribe", is: "Gerast áskrifandi" },
  "cta.unsubscribe": { en: "Unsubscribe", is: "Afskráning" },
  "cta.read": { en: "Read →", is: "Lesa →" },
  "cta.readMore": { en: "Read more", is: "Lesa meira" },
  "cta.viewAll": { en: "View all posts →", is: "Skoða allar greinar →" },
  "cta.continue": { en: "Continue", is: "Halda áfram" },
  "cta.cancel": { en: "Cancel", is: "Hætta við" },
  "cta.submit": { en: "Submit", is: "Senda" },
  "cta.close": { en: "Close", is: "Loka" },
  "cta.back": { en: "Back", is: "Til baka" },
  "cta.share": { en: "Share", is: "Deila" },
  "cta.search": { en: "Search", is: "Leita" },
  "cta.menu": { en: "Menu", is: "Valmynd" },
  "cta.seeAll": { en: "See all", is: "Sjá allt" },

  // ─── Audio player ─────────────────────────────────────────────────────────
  "audio.eyebrow": { en: "Audio", is: "Hljóð" },
  "audio.playAria": { en: "Play audio", is: "Spila hljóð" },

  // ─── Tagline / positioning ────────────────────────────────────────────────
  "tagline.brand": {
    en: "health & wellness",
    is: "heilsa og vellíðan",
  },

  // ─── Home page — Journal section ──────────────────────────────────────────
  "home.journalEyebrow": {
    en: "The Journal · Latest writing",
    is: "Blog · Nýjustu skrif",
  },
  "home.mostRead": { en: "Most read", is: "Mest lesið" },
  "home.filterPrefix": { en: "Filter:", is: "Sía:" },
  "home.filterAll": { en: "All", is: "Allt" },
  "home.sortByDate": {
    en: "posts · sorted by date",
    is: "greinar · raðað eftir dagsetningu",
  },
  "home.showingRange": {
    en: "Showing 1–6 of 112 posts",
    is: "Sýnir 1–6 af 112 færslum",
  },
  "home.newer": { en: "← Newer", is: "← Nýjast" },
  "home.older": { en: "Older posts →", is: "Eldri færslur →" },
  "home.loadMore": { en: "Load more", is: "Halda áfram að lesa" },

  // ─── Article meta labels ──────────────────────────────────────────────────
  "meta.minRead": { en: "min read", is: "mín. lestur" },
  "meta.min": { en: "min", is: "mín." },
  "meta.by": { en: "by", is: "eftir" },
  "meta.reads": { en: "reads", is: "lestrar" },

  // ─── Newsletter ───────────────────────────────────────────────────────────
  "newsletter.editMonthly": {
    en: "The Mind Edit · Monthly",
    is: "Hugur hringrásin · Mánaðarlega",
  },
  "newsletter.subscribeForEdit": {
    en: "Subscribe for the Edit →",
    is: "Áskrift að Hringrásinni →",
  },
  "newsletter.noAds": {
    en: "No advertising · one-click unsubscribe",
    is: "Engar auglýsingar · afskráðu þig",
  },
  "newsletter.placeholder": { en: "you@wherever.is", is: "thu@hvarsemer.is" },

  // ─── Footer ───────────────────────────────────────────────────────────────
  "footer.desks": { en: "Desks", is: "Ritstjórn" },
  "footer.more": { en: "More", is: "Meira" },
  "footer.contact": { en: "Contact", is: "Hafa samband" },
  "footer.rights": { en: "All rights reserved", is: "Allur réttur áskilinn" },

  // ─── Category page ────────────────────────────────────────────────────────
  "category.positionPrefix": { en: "Category ·", is: "Flokkur ·" },
  "category.postsHere": {
    en: "POSTS IN THIS CATEGORY",
    is: "GREINAR Í ÞESSUM FLOKKI",
  },
  "category.archiveBackTo": {
    en: "ARCHIVE BACK TO",
    is: "GREINAR ALLT AFTUR TIL",
  },
  "category.editorsPick": { en: "Editor's pick", is: "Valið af ritstjórn" },
  "category.fromEditors": { en: "From the editors", is: "Frá ritstjórn" },
  "category.moreFromDesk": {
    en: "More from the desk",
    is: "Meira úr flokknum",
  },
  "category.sortLabel": { en: "Sort:", is: "Raða:" },
  "category.sortRecent": { en: "Most recent", is: "Nýjast" },
  "category.sortPopular": { en: "Most read", is: "Mest lesið" },
  "category.keepReading": { en: "Keep reading", is: "Halda áfram að lesa" },
  "category.browseOthers": {
    en: "Browse the other desks",
    is: "Skoða aðra flokka",
  },

  // ─── Article page ─────────────────────────────────────────────────────────
  "article.crumbPrefix": { en: "Journal", is: "Blog" },
  "article.featurePrefix": { en: "Feature ·", is: "Forsíðugrein ·" },
  "article.author": { en: "Author", is: "Höfundur" },
  "article.inThisPiece": { en: "In this piece", is: "Í þessari grein" },
  "article.listen": { en: "Listen", is: "Hlusta" },
  "article.footnotes": {
    en: "Footnotes",
    is: "Tilvísanir / Neðanmálsgreinar",
  },
  "article.advertisement": { en: "Advertisement", is: "Auglýsing" },
  "article.keepReadingJournal": {
    en: "Keep reading · Wooom Journal",
    is: "Halda áfram að lesa · Blog",
  },
  "article.backToIndex": {
    en: "← Back to the index",
    is: "← Til baka í efnisyfirlit",
  },

  // ─── Retreat page ─────────────────────────────────────────────────────────
  "retreat.wakeUp": { en: "Wake up in Iceland", is: "Vaknaðu á Íslandi" },
  "retreat.from": { en: "From", is: "Frá" },
  "retreat.perCouple": { en: "per couple", is: "fyrir parið" },
  "retreat.dates": { en: "Dates", is: "Dagsetningar" },
  "retreat.couples": { en: "Couples", is: "Pör" },
  "retreat.nights": { en: "nights", is: "nætur" },
  "retreat.days": { en: "days", is: "dagar" },
  "retreat.meals": { en: "Meals", is: "Máltíðir" },
  "retreat.allIncluded": { en: "All included", is: "Allt innifalið" },
  "retreat.privateBuyout": { en: "private buyout", is: "einkaleiga" },
  "retreat.reserve": {
    en: "Reserve your place →",
    is: "Bóka pláss →",
  },
  "retreat.haveQuestions": {
    en: "Have questions?",
    is: "Ertu með spurningar?",
  },
  "retreat.fullyBooked": {
    en: "Fully booked · private",
    is: "Fullbókað · einkaviðburður",
  },
  "retreat.exclusive": { en: "Exclusive", is: "Einstakt" },
  "retreat.chapter": { en: "Chapter", is: "Kafli" },
  "retreat.guides": { en: "Your guides", is: "Leiðbeinendur þínir" },
  "retreat.pricing": { en: "Pricing", is: "Verðskrá" },
  "retreat.included": { en: "What's included", is: "Hvað er innifalið" },
  "retreat.philosophy": {
    en: "The wooom philosophy",
    is: "Hugmyndafræði Wooom",
  },
  "retreat.faq": {
    en: "Frequently asked questions",
    is: "Algengar spurningar",
  },

  // ─── 404 / error states ───────────────────────────────────────────────────
  "error.404": { en: "404 / Page not found", is: "404 / Síða fannst ekki" },
  "error.generic": { en: "Error", is: "Villa" },
  "error.success": {
    en: "Success — check your inbox",
    is: "Tókst — athugaðu pósthólfið þitt",
  },
  "error.404Copy": {
    en: "404. The one corner of the internet we didn't have a researched opinion about.",
    is: "404. Eini parturinn á internetinu sem við höfðum ekki rökstudda skoðun á.",
  },

  // ─── Loading / inline states ──────────────────────────────────────────────
  "state.loading": { en: "Loading…", is: "anda inn, anda út…" },
} as const;

export type TKey = keyof typeof TRANSLATIONS;
