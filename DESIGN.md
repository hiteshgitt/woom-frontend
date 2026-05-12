---
name: wooom Editorial System
description: An elegant, modern editorial design system for the wooom slow-living health and wellness publication — Iceland-rooted, Sunday-paced, type-led.
colors:
  rust-3: "#863013"
  rust-4: "#AB3C17"
  rust-5: "#D44A1C"
  honey-7: "#F7E16A"
  neutral-1: "#0A0A0A"
  neutral-6: "#737371"
  neutral-8: "#9E9D9A"
  neutral-12: "#F2F1ED"
  surface: "#F2F1ED"
  text-primary: "#0A0A0A"
  text-secondary: "#737371"
  text-tertiary: "#9E9D9A"
  action-primary: "#D44A1C"
  action-primary-hover: "#AB3C17"
  action-primary-active: "#863013"
  action-primary-soft: "#D44A1C59"
  mark: "#F7E16A"
  border-primary: "#0A0A0A1F"
  border-secondary: "#0A0A0A14"
  surface-hover: "#0A0A0A0A"
  surface-soft: "#0A0A0A08"
  surface-glass: "#F2F1EDF0"
  destructive: "#B3261E"
  destructive-soft: "#B3261E26"
  destructive-bg: "#B3261E0A"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 9vw, 7.5rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.5vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 300
    lineHeight: 1.55
    letterSpacing: "0"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.12em"
  caption:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "64px"
  3xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.action-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.action-primary-hover}"
    textColor: "{colors.surface}"
  button-primary-active:
    backgroundColor: "{colors.action-primary-active}"
    textColor: "{colors.surface}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-primary}"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    padding: "0 0"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "40px"
  pill-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  pill-fill:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  pill-accent:
    backgroundColor: "{colors.action-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  card-surface:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-outlined:
    backgroundColor: "transparent"
    rounded: "{rounded.md}"
    padding: "24px"
  card-ghost:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-inverse:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "24px"
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  input-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  nav-top:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.text-primary}"
    height: "48px"
---

# Design System: wooom Editorial System

## 1. Overview

**Creative North Star: "An elegant, modern editorial page about health and wellness."**

The wooom system is a magazine on a screen. It carries the slow-living, place-rooted voice of an Icelandic editorial publication — measured prose, deliberate pacing, generous space — into a modern web context without translating into web vocabulary. Pages read like Sunday-morning long-form, not like product UI. Type does the heavy lifting; chrome stays out of the way.

The interior is warm and contemplative. A cream `#F2F1ED` ground holds ink `#0A0A0A` text, accented by a single rust orange `#D44A1C` that signals every action. Where most modern interfaces lean cold or institutional, this one stays inviting — closer to *Cereal* or *Apartamento* than to a wellness app or a hotel brochure.

What this system explicitly rejects: SaaS marketing templates, hero-metric cards, gradient text or buttons, identical icon-heading-body grids, "Get started free" CTAs, premium-wellness gauzy aesthetic, and the Vercel / Linear / Stripe dark-hero-with-glow silhouette that has become the AI-generated default.

**Key Characteristics:**
- Cream + ink + a single rust accent — Restrained color strategy, brand discipline
- Editorial pacing — generous margins, big section breaks, type leads layout
- Place-specific over generic — names, hours, weather, lunar phase carry the brand
- Magazine-shape — a hero is one article, a CTA is "Subscribe to the Sunday letter"
- Token-led — every value lives in `globals.css`, never hand-tuned on a component

## 2. Colors

A restrained palette: cream and ink carry the surface, rust orange carries every action, and a small honey yellow shows up only as a marker. Five additional twelve-step scales (`earth`, `purple`, `green`, `warm` — plus the `rust` and `honey` already named) live in `globals.css` and are available for editorial moments. The prototype routes today are deliberately monochromatic with the rust accent.

### Primary
- **Rust** (`#D44A1C` · `rust-5`): The single action accent — CTA fills, primary buttons, link hover, brand signal.
- **Rust Deep** (`#AB3C17` · `rust-4`): Primary button hover.
- **Rust Ember** (`#863013` · `rust-3`): Primary button active.

### Secondary
- **Honey** (`#F7E16A` · `honey-7`): Pull-quote highlights and marker accents — strictly editorial, never used as a fill.

### Neutral
- **Ink** (`#0A0A0A` · `neutral-1`): Body text, dark backgrounds, primary button fills. Tinted near-black, never `#000`.
- **Mute** (`#737371` · `neutral-6`): Bylines, captions, metadata, subdued nav.
- **Pale** (`#9E9D9A` · `neutral-8`): Placeholders, fine labels, faintest marginalia.
- **Cream** (`#F2F1ED` · `neutral-12`): Page background, card fills. Warm cream, never `#fff`.

### Available scales (defined but not yet active in prototype routes)
- **Earth** (anchor `earth-4` `#856E51`): Warm primary tones for editorial moments.
- **Purple** (anchor `purple-5` `#8169A1`): Mystical accent.
- **Green** (anchor `green-5` `#69A177`): Nature tones.
- **Warm** (anchor `warm-5` `#BE7B61`): Terracotta / peach.

### Named Rules
**The One Voice Rule.** The rust accent is the *only* action color and appears on ≤10% of any given screen. Multiple accent colors compete; one accent commits.

**The Tinted Neutrals Rule.** Never use `#000` or `#fff`. Surfaces are tinted toward warm — `#F2F1ED` for cream, `#0A0A0A` for ink. Anything cooler reads institutional; this brand is interior.

**The Speak in Semantic Rule.** Components reach for semantic tokens (`bg-surface`, `text-action-primary`, `border-border-primary`) before raw scale steps (`bg-rust-5`). State tokens (`*-hover`, `*-active`, `destructive*`, `surface-*`) replace what would otherwise be hardcoded hex values.

## 3. Typography

**Display Font:** Space Grotesk (system-ui, sans-serif fallback).
**Body Font:** Jost (system-ui, sans-serif fallback).
**Label / Caption Font:** JetBrains Mono (ui-monospace, monospace fallback).
**Optional Display Font:** Cormorant Garamond — opt-in via `data-typeface="cormorant"` on a wrapper, for editorial subtrees that want a serif voice.

**Character.** The default pairing is grotesque-display on humanist-body — Space Grotesk's confident geometric forms set against Jost's warmer humanist body, with JetBrains Mono carrying ticks, eyebrows, and metadata in a quiet structural voice. Cormorant Garamond is held in reserve.

### Hierarchy

- **Display** (Space Grotesk 500, `clamp(3rem, 9vw, 7.5rem)`, lh 0.9, ls -0.03em): Page H1 — retreat and category mastheads.
- **Headline** (Space Grotesk 500, `clamp(2.125rem, 4.5vw, 3.5rem)`, lh 1, ls -0.02em): Section H2s, major headings.
- **Title** (Space Grotesk 500, `clamp(1.375rem, 2.4vw, 1.75rem)`, lh 1.1, ls -0.015em): Article H3, ranked numerals, card titles.
- **Body** (Jost 300, 17px, lh 1.55): Default paragraph. Cap line length 65–75ch.
- **Body Lead** (Jost 300, 20px, lh 1.5): Article subtitles, intros.
- **Label** (JetBrains Mono 500, 14px, +0.12em tracking, uppercase): Buttons, nav, CTAs. **14px is the floor for anything clickable.**
- **Tick** (JetBrains Mono 400, 10px, +0.12em tracking, uppercase): Eyebrows, metadata strips, breadcrumbs.

### Named Rules
**The 14px Floor Rule.** Anything clickable picks `text-action` (14px) or larger. Tick (10px) and Caption (12px) are static metadata only — never on a button, link, or filter.

**The No-Inline-fontSize Rule.** Type sizes come from tokens (`text-display-l`, `text-h1`, `text-body-lead`, etc.) — never `style={{ fontSize: ... }}`. Each token bundles font-size, line-height, and letter-spacing in one Tailwind utility, so changing the scale is a one-line edit in `globals.css`.

**The Cormorant-As-Override Rule.** Cormorant is opt-in for an editorial subtree, not the default. Add `data-typeface="cormorant"` on a wrapper to swap Display + Heading to Cormorant for that subtree only.

## 4. Elevation

The system is **flat by default with one designated lift.** Surfaces, cards, and panels at rest carry no shadow — depth comes from cream/ink contrast and generous space, not from gauzy drop shadows. The single exception is interactive cards, which lift on hover with a long, soft shadow (`0 12px 32px -12px rgba(10,10,10,0.20)`).

The fixed top navigation carries a subtle blur-glass effect (`surface-glass` at 94% opacity, 8px backdrop-blur, with a `border-primary` bottom divider). This is functional — keeping the nav legible over varying scroll content without becoming opaque.

### Shadow Vocabulary

The `/design-system` route documents six shadow levels — currently kept as data arrays for reference. Only `lg` is wired in code today (Card interactive hover).

- **`shadow-xs`** (`0 1px 2px rgba(10,10,10,0.06)`): Static lift, 1px-style elevation.
- **`shadow-sm`** (`0 2px 6px rgba(10,10,10,0.08)`): Subtle resting elevation.
- **`shadow-md`** (`0 6px 16px -4px rgba(10,10,10,0.12)`): Modest elevation, popovers.
- **`shadow-lg`** (`0 12px 32px -12px rgba(10,10,10,0.20)`): **Active in code** — Card interactive hover.
- **`shadow-xl`** (`0 24px 60px -20px rgba(10,10,10,0.30)`): Modal-class elevation.
- **`shadow-inner`** (`inset 0 1px 2px rgba(10,10,10,0.06)`): Pressed/inset surface.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear only as a *response* to state — interactive card hover, focus rings on inputs. Never as decoration.

## 5. Components

### Buttons
- **Shape:** Razor-cut rectangles with a small radius (`rounded-cd-sm` = 8px). Large size moves up to `rounded-cd-md` (14px).
- **Sizes:** `sm` 32px height / 12px x-padding, `md` 40px / 20px (default), `lg` 48px / 28px.
- **Type:** Always `text-action` — JetBrains Mono 14px, weight 500, uppercase, +0.12em tracking. Below 14px is forbidden on a click target.
- **Primary:** `bg-action-primary` (rust-5) `text-surface` (cream), 1px solid border same color. Hover → `bg-action-primary-hover` (rust-4). Active → `bg-action-primary-active` (rust-3) and `scale-[0.98]`. Focus → 2px `ring-action-primary` + 2px ring-offset.
- **Ghost:** Transparent fill, `text-text-primary`, `border-border-primary`. Hover → border darkens to `text-primary`, bg becomes `surface-hover`. Focus ring uses `action-primary-soft`.
- **Text:** Underlined link-style (1px decoration, 4px offset). Hover swaps text + decoration to rust.
- **Destructive:** `bg-destructive` (`#B3261E`) with the same shape as Primary. Hover darkens via the destructive scale.

### Pills
- **Shape:** Fully rounded by default (`rounded-full`); square option exists.
- **Type:** `text-action` (uppercase mono), small horizontal padding (12px).
- **Default:** Cream fill, ink text, `border-border-primary`. Editorial meta tags, filter chips at rest.
- **Fill:** Ink fill, cream text. Selected filter state.
- **Accent:** Rust fill, cream text. Reserved for "this is special" — featured tags, hero pills.

### Cards / Containers
- **Corner Style:** 14px radius (`rounded-cd-md`).
- **Surface:** Cream fill with `border-border-primary`. Default editorial card.
- **Outlined:** Transparent fill, ink-colored 1px border. For emphasis without weight.
- **Ghost:** Faintly tinted background (`surface-soft` = `text-primary @ 3%`), no visible border.
- **Inverse:** Ink fill, cream text — for pull-quote and dark-section feature cards.
- **Internal Padding:** None / 16 / 24 (default) / 32px.
- **Interactive:** Optional. Hover lifts the card by 2px and applies `shadow-lg`.

### Inputs / Fields
- **Shape:** 8px radius (`rounded-cd-sm`).
- **Type:** Body sans (`text-body-sm` = 14px Jost), `text-text-primary`. Placeholder uses `text-text-tertiary`.
- **Default:** Cream fill, `border-border-primary`.
- **Hover:** Border darkens to `text-secondary`.
- **Focus:** Border becomes rust (`action-primary`), 2px ring of `action-primary-soft`.
- **Error:** Border + ring use the `destructive` family (token-driven).
- **Disabled:** Bg drops to `surface-hover`, text drops to `text-tertiary`, no pointer events.
- **Variants:** `Input`, `Textarea` (resize-y, 92px min-height), `Select` (chevron rendered as inline SVG, never a system widget).

### Navigation (Top Nav)
- **Style:** Fixed, 48px tall, `surface-glass` background with 8px backdrop-blur and a `border-primary` bottom divider. Optional scroll-reveal — hides at the top, springs in past a configured threshold (default in editorial routes).
- **Type:** `text-action` for links — uppercase mono. `Tick` for marginalia (issue number, dates, location).
- **Layout:** Wordmark left, link cluster right, inside a `cd-page` container.

### Tick (signature micro-label)
A compact uppercase JetBrains Mono label at 10px with +0.12em tracking. Used for eyebrows, metadata strips, breadcrumb crumbs, and chapter markers — the system's quietest typographic voice. Never on a click target, never as a heading. It's what makes wooom feel printed.

## 6. Do's and Don'ts

### Do:
- **Do** reach for semantic tokens (`bg-surface`, `text-action-primary`, `border-border-primary`) before raw scale steps (`bg-rust-5`).
- **Do** use the state tokens (`action-primary-hover`, `surface-hover`, `destructive`, `destructive-soft`, `surface-glass`, etc.) instead of hand-tuned hex or rgba.
- **Do** pick a token from the type scale (`text-display-l`, `text-h1`, `text-body-lead`, `text-action`, `text-tick`) for every text element — each bundles size + line-height + letter-spacing.
- **Do** use `cd-page` for the centered max-1440 container — never reinvent `mx-auto max-w-[1440px] px-8`.
- **Do** name the place. Reykjanes, Þórsmörk, hverabrauð, 64°08′ N, lunar phase 0.18 — specifics carry the brand.
- **Do** use 14px (`text-action`) as the floor for anything clickable.
- **Do** keep surfaces flat at rest; reserve shadow for interactive hover.

### Don't:
- **Don't** look like a SaaS marketing template. No floating product screenshots, tilted 3D mockups, big-number metric cards as the hero, "10,000 readers" proof points, or "Get started free" CTAs.
- **Don't** use gradient text or gradient buttons. No `background-clip: text`.
- **Don't** ship identical 3-up feature grids of `icon + heading + body`. If three things appear in a row, they earn it through content.
- **Don't** drift into the Vercel / Linear / Stripe / shadcn-default landing-page silhouette — dark hero, glow accent, marquee of logos. That's the AI-generated default; refusing it is the brief.
- **Don't** use the premium-wellness gauzy aesthetic (Goop / Gwyneth) — soft-focus product photography, beige-on-beige.
- **Don't** use Calm / Headspace app polish — friendly gradient illustrations, oversized rounded buttons, smiley copy.
- **Don't** use boutique-hotel resort marketing — drone footage, "Reserve" in a beige box, gold serif over a sunset.
- **Don't** hardcode a hex or rgba on a component. If a value isn't in `globals.css`, add it as a semantic token first, then use it.
- **Don't** write `style={{ fontSize: ... }}` — pick a type-scale token.
- **Don't** use an arbitrary `text-[Xpx]` (or `text-[Xrem]`, `text-[Xem]`) — round to the closest scale token instead. The 14 type tokens are the only sizes allowed.
- **Don't** override a type token with `leading-[X]` or `tracking-[X]`. Each token bundles font-size + line-height + letter-spacing as one decision; if the existing token doesn't fit a moment, pick a different token, not an override.
- **Don't** use `text-tick` (10px) or `text-caption` (12px) on a click target.
- **Don't** use `#000` or `#fff`. Use `text-primary` (`#0A0A0A`) and `surface` (`#F2F1ED`) instead.
- **Don't** loop ambient animations or stagger card-entrance grids on scroll. Decorative motion lives at one or two designed moments per page.
- **Don't** use multiple accent colors. The rust is the only action color; multiple accents dilute the One Voice Rule.
