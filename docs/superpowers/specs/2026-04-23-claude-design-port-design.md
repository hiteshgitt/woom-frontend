# Claude Design → Sandbox Port — Design Spec

**Date:** 2026-04-23
**Project:** wooom-sandbox
**Source:** `.claude/woooooom claude-design/` (4 HTML prototypes from Claude Design)
**Target:** 4 existing placeholder routes in wooom-sandbox

---

## 1. Goal

Port four Claude Design prototypes into wooom-sandbox with pixel-for-pixel visual fidelity. The sandbox remains fully isolated from the live wooom project (no Payload, Supabase, analytics, deploy target).

## 2. Source Material

| File | Target route | Key features |
|---|---|---|
| `index.html` | `/` | News home — multi-column grid, featured stories, sticky nav reveal, logo-flip animation, density toggle |
| `article.html` | `/article/heat-remembers-you` | Long-form article — reading progress bar, sticky side rail, prose styling, drop cap, footnotes |
| `retreat-couples.html` | `/retreat/couples` | Retreat page — hero plate with gradient overlay, FAQ accordions, schedule |
| `mind.html` | `/category/mind` | Category index — post cards with hover states, hero plate |

All source HTML uses React + Babel (runtime) + Tailwind CDN + inline `<style>`. All share a consistent design vocabulary (pills, rules, ticks, plates, ulinks, top-nav) with palette `#F2F1ED` bg / `#0A0A0A` ink / `#D44A1C` accent and fonts Space Grotesk / JetBrains Mono / Newsreader / Fraunces / Bodoni Moda.

## 3. Non-Goals

- No tweaks panel (Claude Design's dev toolbar — stripped)
- No wooom-reskin variants
- No responsive breakpoints beyond what the source HTML already does (source is `width=1440` fixed viewport)
- No promotion to `../wooom/` — purely sandbox work
- No CMS / data source — all content is static TypeScript mock objects

## 4. Architecture

### 4.1 Design system — `cd-*` tokens added alongside wooom's

Add a `cd-*` token namespace in `src/app/globals.css` — complete and independent of wooom's earth/purple/green/neutral/warm tokens. Wooom tokens remain intact so the sandbox keeps its ability to re-skin later.

CSS variables added:

- `--cd-bg` `#F2F1ED`
- `--cd-ink` `#0A0A0A`
- `--cd-ink-soft` `#6E6E6E`
- `--cd-ink-softer` `#A5A299`
- `--cd-accent` `#D44A1C`
- `--cd-hair` `rgba(10,10,10,0.12)`
- `--cd-hair-soft` `rgba(10,10,10,0.08)`
- `--cd-mark` `#F7E16A` (article highlight)
- `--cd-r-sm` `8px`, `--cd-r-md` `14px`, `--cd-r-lg` `20px`

Fonts loaded via `next/font/google` in `layout.tsx`:

- Space Grotesk 300–700 → `--font-cd-sans` (all pages)
- JetBrains Mono 300/400 → `--font-cd-mono` (all pages)
- Newsreader 400/500 → `--font-cd-serif-newsreader` (article only)
- Fraunces 400–700 → `--font-cd-serif-fraunces` (index, retreat, mind)
- Bodoni Moda 400–700 → `--font-cd-serif-bodoni` (index only)

Exposed as Tailwind utilities via `@theme inline`: `bg-cd-bg`, `text-cd-accent`, `font-cd-sans`, `font-cd-mono`, `font-cd-serif-newsreader`, etc.

### 4.2 Primitive components — `src/components/cd/`

Seven shared components extracted from the source HTML's repeated patterns:

| Component | Purpose | Source primitive |
|---|---|---|
| `Pill` | Inline rounded label with variants (default, fill, accent) | `.pill`, `.pill-fill`, `.pill-accent` |
| `Tick` | Uppercase mono micro-label | `.tick` |
| `Rule` | Hairline divider with thickness variants | `.rule`, `.rule-thin`, `.rule-thick` |
| `Plate` | Image tile with optional gradient overlay for hero variant | `.plate`, `.hero-plate`, `.bg-*` |
| `Wordmark` | Wooom logo SVG (inline, configurable height/color) | `function Wordmark()` in source |
| `TopNav` | Sticky nav with scroll-reveal behavior | `.top-nav` |
| `Ulink` | Underlined link with accent hover | `.ulink` |

Each component takes a Tailwind `className` prop for composition and uses only the `cd-*` tokens.

### 4.3 Page files

Each page is a Next.js 16 App Router server component where possible; `"use client"` only for interactivity (scroll listeners, density state, tabs).

- `src/app/page.tsx` — `/` news home
- `src/app/article/[slug]/page.tsx` — `/article/heat-remembers-you`
- `src/app/retreat/[slug]/page.tsx` — `/retreat/couples`
- `src/app/category/[slug]/page.tsx` — `/category/mind`

Dynamic `[slug]` is read via the Next.js 16 async `params` API, but the mock pages render a fixed piece of content regardless of slug value.

### 4.4 Mock content — `src/content/`

Each page's data extracted into a typed TypeScript module:

- `src/content/news.ts` — home page data (featured stories, post list, category chips, editor's notes)
- `src/content/articles.ts` — one article (title, byline, date, body paragraphs, pullquote, footnotes, related links)
- `src/content/retreats.ts` — one retreat (name, dates, schedule days, FAQ, image keys)
- `src/content/categories.ts` — one category (name, description, post list)

Types colocated in each file. No shared types module.

### 4.5 Assets

Copied from `.claude/woooooom claude-design/assets/` → `public/cd-assets/`:

- `img-dinner-hlada.jpg`, `img-fire-ceremony.png`, `img-fireplace.jpg`, `img-horses.jpg`, `img-hot-tub.jpg`, `img-mountains.jpg`, `img-window.jpg`
- `wooom-logo.svg`, `wooom-logo-heavy.svg`

The `Plate` component references `/cd-assets/{filename}` paths directly. The category page's Unsplash image URLs are preserved as-is (remote URLs).

## 5. Interactivity

Ported effect-by-effect:

| Effect | Implementation |
|---|---|
| Sticky nav reveal on scroll | Framer Motion `useScroll` + `useTransform` opacity |
| Logo flip (home hero → sticky nav) | Framer Motion `motion.div` with scroll-linked transform |
| Density toggle (compact/comfortable) | React `useState` + `data-density` attribute |
| Reading progress bar (article) | Framer Motion `useScroll` + scaled width bar |
| Sticky article side rail | CSS `position: sticky` (no JS) |
| FAQ accordions (retreat) | Native `<details>` / `<summary>` |
| Card hover (category) | CSS hover states |

No new libraries. Framer Motion already installed.

## 6. Build Sequence

### Phase 1 — Foundation

- Add `cd-*` tokens to `globals.css`
- Load 5 fonts via `next/font/google` in `layout.tsx`
- Expose all tokens/fonts via `@theme inline`
- Copy `assets/*` → `public/cd-assets/`
- Build 7 primitives in `src/components/cd/`
- Wire a temporary test render (`src/app/cd-test/page.tsx`) to exercise each primitive
- Verify via `preview_screenshot` that primitives render correctly
- Delete the test route when primitives verified

### Phase 2 — `/` News home

Port `index.html` minus tweaks panel. Content → `src/content/news.ts`. Screenshot review → iterate → user approves.

### Phase 3 — `/article/heat-remembers-you`

Port `article.html` minus tweaks panel. Content → `src/content/articles.ts`. Screenshot review → iterate → user approves.

### Phase 4 — `/retreat/couples`

Port `retreat-couples.html`. Content → `src/content/retreats.ts`. Screenshot review → iterate → user approves.

### Phase 5 — `/category/mind`

Port `mind.html`. Content → `src/content/categories.ts`. Screenshot review → iterate → user approves.

### Phase 6 — CLAUDE.md update

Update `.claude/CLAUDE.md` to note: pixel-for-pixel Claude Design direction, `cd-*` namespace for tokens/components, wooom earth tokens preserved.

## 7. Verification Approach

At each phase:

1. `preview_start` with config name `wooom-sandbox` (port 3500)
2. `preview_screenshot` the rendered page
3. Compare visually against source HTML (viewed at `.claude/woooooom claude-design/{file}.html`)
4. `preview_console_logs` + `preview_logs` for any errors
5. User reviews the screenshot → approves or requests iteration

A page is "done" only when Heiddi approves.

## 8. Success Criteria

- All 4 routes render the Claude Design prototypes with visual fidelity that Heiddi approves
- Zero external-service dependencies (no Payload / Supabase / analytics / deploy)
- Primitives are reusable across pages (no duplicated pill/rule/tick CSS per page)
- Mock content lives in `src/content/*.ts` and is editable without touching page components
- Updated CLAUDE.md reflects the new direction for future sessions

## 9. Decisions Locked in Brainstorming

- Aesthetic: pixel-for-pixel Claude Design (Option A)
- Tweaks panel: skipped
- Architecture: primitives-first
- Sequence: /, /article, /retreat, /category (user's stated order)
- Content: mock TypeScript objects in `src/content/`
- Interactivity: ported via Framer Motion + native HTML
