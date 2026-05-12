# Product

## Register

brand

## Users

The sandbox prototypes editorial pages for **wooom** — a wellness publication and retreat practice from Iceland (Phase 2: bilingual editorial content platform). PRODUCT.md describes the brand context the prototypes serve, not the sandbox tool itself.

**Primary reader (weights all design decisions): the design-literate slow-living reader.**
Reads Cereal, Apartamento, Kinfolk, The Gentlewoman. Mid 30s and up, urban, design-aware. Treats wellness as cultural practice, not consumption. Cares about typography, pacing, and where the photographs are taken. Will close a tab over a stock image. Patient with long-form. Comes back on Sunday mornings.

**Secondary reader: the wellness-curious traveler.**
Considering a retreat or a trip to Iceland. Researches with intent. Values place and authenticity over generic luxury. Will read the article before they look at the price.

**Tertiary reader: the local and diaspora Icelandic audience.**
Reads Icelandic first when available, English when not. Knows the geography and the culture. Notices when a hot spring is named wrong or when an Icelandic word is mistranslated. Bilingual support is non-negotiable for this group (Phase 2 of the live wooom site, not the sandbox).

Heiddi is the only person inside the sandbox itself — solo prototyping work. The design choices here will be lifted into the live `../wooom/` project when ready.

## Product Purpose

The sandbox exists so visual ideas (Claude Design artifacts, Figma explorations, free-hand experiments) can be built as real Next.js routes and reviewed at full fidelity before any of them touch the live wooom codebase. Local dev only, no deploy target, no external services.

The four prototype routes — news home, long-form article, retreat, category — represent the editorial surfaces that Phase 2 of wooom is being built around. Success in the sandbox is a design Heiddi feels confident lifting into production. Failure is a sandbox prototype that looks great in isolation but doesn't survive contact with real content, real bilingual copy, or the live site's earth-token visual language.

## Brand Personality

**Warm · contemplative · cultivated.**

Closer to Kinfolk and Cereal than to a wellness app or a hotel brochure. Interior warmth over institutional rigor — inviting and intimate rather than authoritative or clinical. Reflective, refined, unhurried. Speaks like someone who already knows how to slow down, not like someone selling slowness. The prose voice is measured and specific (place names, hours, weather, weights of bread); the visual voice is quiet, generous with space, and confident enough not to perform.

Tone is never twee, never aspirational-coded ("live your best life"), never breathless. It does not try to convert.

## Anti-references

**Do not look like a SaaS marketing template.**
- No hero with a floating product screenshot or a tilted 3D mockup.
- No big-number metric cards as the hero ("10,000 readers", "50+ retreats"). Numbers belong in editorial context (a field-data dot matrix, a lunar illuminated %), not as the proof.
- No gradient text or gradient buttons. No `background-clip: text`.
- No identical 3-up feature grids of `icon + heading + body`. If three things appear in a row, they earn it through content, not template.
- No "Get started free" / "Book a demo" CTA pattern. The closest analog is "Subscribe to the Sunday letter", and even that is one item, low in the hierarchy.

**Also avoid (downstream of the SaaS template, but worth naming):**
- The Vercel / Linear / Stripe / shadcn-default landing-page silhouette — dark hero, glow accent, marquee of logos. This is now the default AI-generated frontend look; refusing it is the brief.
- Premium-wellness gauzy aesthetic (Goop / Gwyneth) — soft-focus product photography, beige-on-beige, expensive-looking but empty.
- Calm / Headspace app-store polish — friendly gradient illustrations, oversized rounded buttons, smiley copy.
- Boutique-hotel resort marketing — drone footage, "Reserve" in a beige box, gold serif over a sunset.

## Design Principles

**1. Show the practice, don't market it.**
The work itself — the writing, the bread, the bath, the retreat — is the proof. Chrome that promises the proof (badges, trust signals, conversion CTAs) actively undermines it. If a design needs a "trust this" element bolted on, the design isn't earning trust.

**2. Place earns the typography.**
Iceland and the north are the substrate, not garnish. Specifics carry the brand: Reykjanes, Þórsmörk, hverabrauð, 64°08′ N, lunar phase 0.18, daylight 14h 49m. When in doubt, name the place, the hour, or the weather. Generic wellness vocabulary ("mindfulness", "wellness journey") is the failure mode.

**3. Editorial pacing, not conversion pacing.**
Readers are here to read, not to be funneled. The page can take its time. Big space between sections is a feature. The hero can be one article. The newsletter sign-up can be one item near the footer, not a popover. Slowness is the product, so the interface should feel slow in the same way a printed magazine does — generous, considered, unhurried.

**4. Interior warmth over institutional authority.**
Warm cream `#F2F1ED` against ink `#0A0A0A` with a single rust-orange accent `#D44A1C`. Not white-on-black, not gallery-modernist, not magazine-of-record-cold. Type should feel hand-set rather than mechanical: real serifs (Newsreader, Fraunces, Bodoni Moda) doing real work, mono used as a quiet structural voice (ticks, eyebrows, coordinates).

**5. Sandbox honors the source.**
When porting a Claude Design or Figma prototype, **pixel-fidelity is the job.** Reinterpretation, "improvements", or wooom-token re-skins belong in a separate session in the live repo, not as a side-effect of sandbox work. The sandbox's value is that it shows the design as conceived, on real infrastructure, before promotion. If it diverges, it loses that value.

## Motion

**Some flourish, but natural.**

Motion is permitted where it serves the reading experience — never where it performs. The bar: would a thoughtful printed magazine want this if it could move? If yes, it earns its place. If it's there to dazzle, it doesn't.

What "natural" means in practice:
- **Physics-based easing.** Spring curves with `bounce: 0`, custom Bézier curves, or `linear()` over default `ease`. Things in the world slow down before they stop, not symmetrically in and out.
- **Materializing, not appearing.** Enters combine opacity + a small translateY (4–8px) + a brief blur. Avoids the instant pop that breaks editorial pace.
- **Subtler exits than enters.** When something leaves, it shouldn't compete with what's arriving.
- **Scroll-tied where the source justifies it.** The LogoFlip on `/` and the article reading progress bar are scroll-driven because they encode reading position, not animation taste.

What "not too much" means:
- No looping ambient animations.
- No staggered card-entrance grids on scroll.
- No hover-state showpieces (no "watch the card lift" demos).
- No motion on filter or sort actions (high-frequency, stay instant).
- Decorative motion lives at one or two designed moments per page, not on every element.

**`prefers-reduced-motion: reduce` is mandatory and global.** Decorative motion (LogoFlip, masthead nav reveal) snaps to its final state. Functional motion (FAQ open/close, reading progress bar) stays present but loses easing.

## Accessibility & Inclusion

Per PRD §4 the sandbox is explicitly **not** pursuing accessibility certification — it is local-only prototyping work, not a shipping product. That said:

- Use semantic HTML throughout (`<article>`, `<nav>`, `<section>`, `<details>`/`<summary>` for FAQ accordions, `<h1>`–`<h3>` in correct hierarchy). The four ported pages already do this.
- The orange accent `#D44A1C` against the cream `#F2F1ED` background must clear WCAG AA (4.5:1) for body-size text. Big editorial display headings can fall under "large text" (3:1) per WCAG, but body uses of accent should be checked.
- No motion that can't be paused or skipped. The current scroll-driven LogoFlip is decorative and aria-hidden — keep new motion in that category, or guard it behind `prefers-reduced-motion`.
- Bilingual handling (Icelandic primary on the live site; English-only in the sandbox for simplicity) is a Phase 2 production concern. When a sandbox prototype is promoted to `../wooom/`, language switching becomes a real requirement for the local/diaspora reader.
- No accessibility-blocking patterns: no text in images, no color-only state, no `<div onclick>`. These rules apply even though we are not certifying.
