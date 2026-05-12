# Claude Design Port — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port four Claude Design HTML prototypes into wooom-sandbox routes with pixel-for-pixel fidelity, using a shared `cd-*` component library.

**Architecture:** Primitives-first — build 7 shared components (`Pill`, `Tick`, `Rule`, `Plate`, `Wordmark`, `TopNav`, `Ulink`) against a new `cd-*` token namespace, then port each page into its Next.js 16 App Router route. Mock content lives in `src/content/*.ts`. Animations via Framer Motion. The existing wooom earth/purple/green/neutral/warm tokens and Cormorant/Jost fonts remain intact alongside the new `cd-*` namespace.

**Tech Stack:** Next.js 16.2.3, React 19.2.4, TypeScript strict, Tailwind CSS v4 (CSS-first via `@theme inline`), Framer Motion 12, `next/font/google`, `clsx`.

**Notes:**
- This project is **not a git repo** — no commit steps. Verification is visual (`preview_screenshot`) plus `preview_logs` / `preview_console_logs`.
- Source HTML lives in `.claude/woooooom claude-design/` — the executor reads these files when porting sections.
- Dev server: `preview_start` with config name `wooom-sandbox` (port 3500).
- Spec: [docs/superpowers/specs/2026-04-23-claude-design-port-design.md](../specs/2026-04-23-claude-design-port-design.md).
- Per CLAUDE.md, use generated Tailwind utilities like `font-cd-sans`, NOT `font-[family-name:var(--font-cd-sans)]`.

---

## Phase 1 — Foundation

### Task 1: Copy Claude Design assets to `public/cd-assets/`

**Files:**
- Create: `public/cd-assets/` with 9 files copied from `.claude/woooooom claude-design/assets/`

- [ ] **Step 1: Create the destination directory**

Run:
```bash
mkdir -p public/cd-assets
```

- [ ] **Step 2: Copy all 9 source assets**

Run:
```bash
cp ".claude/woooooom claude-design/assets/"* public/cd-assets/
```

- [ ] **Step 3: Verify 9 files copied**

Run:
```bash
ls public/cd-assets/ | wc -l
```
Expected: `9`

File list should include: `img-dinner-hlada.jpg`, `img-fire-ceremony.png`, `img-fireplace.jpg`, `img-horses.jpg`, `img-hot-tub.jpg`, `img-mountains.jpg`, `img-window.jpg`, `wooom-logo.svg`, `wooom-logo-heavy.svg`.

---

### Task 2: Add `cd-*` tokens to `globals.css`

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Append Claude Design CSS variables to `:root`**

Insert the following block inside the existing `:root { ... }` in `src/app/globals.css`, just before the closing `}` (after the `/* Semantic aliases */` section):

```css
  /* ═══════════════════════════════════════════════
     Claude Design palette — cd-* namespace
     Added 2026-04-23 for pixel-for-pixel port of
     Claude Design prototypes. Lives alongside wooom
     earth/purple/green/neutral/warm tokens.
     ═══════════════════════════════════════════════ */
  --cd-bg: #F2F1ED;
  --cd-ink: #0A0A0A;
  --cd-ink-soft: #6E6E6E;
  --cd-ink-softer: #A5A299;
  --cd-accent: #D44A1C;
  --cd-hair: rgba(10, 10, 10, 0.12);
  --cd-hair-soft: rgba(10, 10, 10, 0.08);
  --cd-mark: #F7E16A;
  --cd-r-sm: 8px;
  --cd-r-md: 14px;
  --cd-r-lg: 20px;
```

- [ ] **Step 2: Expose cd-* colors and fonts via `@theme inline`**

Inside the existing `@theme inline { ... }` block, append this after the `--font-body: var(--font-jost);` line and before the closing `}`:

```css
  /* Claude Design colors */
  --color-cd-bg: var(--cd-bg);
  --color-cd-ink: var(--cd-ink);
  --color-cd-ink-soft: var(--cd-ink-soft);
  --color-cd-ink-softer: var(--cd-ink-softer);
  --color-cd-accent: var(--cd-accent);
  --color-cd-hair: var(--cd-hair);
  --color-cd-hair-soft: var(--cd-hair-soft);
  --color-cd-mark: var(--cd-mark);

  /* Claude Design fonts — next/font variables wired in layout.tsx */
  --font-cd-sans: var(--font-cd-sans);
  --font-cd-mono: var(--font-cd-mono);
  --font-cd-serif-newsreader: var(--font-cd-serif-newsreader);
  --font-cd-serif-fraunces: var(--font-cd-serif-fraunces);
  --font-cd-serif-bodoni: var(--font-cd-serif-bodoni);

  /* Claude Design radii */
  --radius-cd-sm: 8px;
  --radius-cd-md: 14px;
  --radius-cd-lg: 20px;
```

- [ ] **Step 3: Do NOT change the existing `body { background: var(--earth-12); ... }` rule**

The body default still uses wooom tokens. Each Claude Design page will set its own `bg-cd-bg` wrapper — we don't flip the global body. This keeps the sandbox's placeholder pages rendering in wooom style, and lets the Claude Design pages opt in via their own wrapper.

---

### Task 3: Load Claude Design fonts via `next/font/google` in `layout.tsx`

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Rewrite `src/app/layout.tsx` to register all 7 fonts (2 wooom + 5 cd)**

Replace the entire contents of `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Jost,
  Space_Grotesk,
  JetBrains_Mono,
  Newsreader,
  Fraunces,
  Bodoni_Moda,
} from "next/font/google";
import "./globals.css";

// Wooom fonts (existing)
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

// Claude Design fonts (new)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-cd-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-cd-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-cd-serif-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-cd-serif-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-cd-serif-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "wooom — sandbox",
  description: "Isolated prototyping sandbox for wooom.",
};

const fontVars = [
  cormorant.variable,
  jost.variable,
  spaceGrotesk.variable,
  jetbrainsMono.variable,
  newsreader.variable,
  fraunces.variable,
  bodoniModa.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fontVars} antialiased`}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Start/restart dev server and check logs**

Run `preview_start` with name `wooom-sandbox`, then `preview_logs` — check for any font or CSS errors. None expected.

- [ ] **Step 3: Verify current placeholder home still renders cleanly**

Run `preview_snapshot` and confirm the placeholder home still shows `WOOOM / SANDBOX` label, Cormorant heading, and nav links. Wooom tokens must still work.

---

### Task 4: Build `Ulink` primitive

**Files:**
- Create: `src/components/cd/Ulink.tsx`

- [ ] **Step 1: Create the file with full implementation**

```tsx
import { clsx } from "clsx";
import type { AnchorHTMLAttributes } from "react";

type UlinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  className?: string;
};

export function Ulink({ className, children, ...rest }: UlinkProps) {
  return (
    <a
      {...rest}
      className={clsx(
        "underline underline-offset-[3px] decoration-1 transition-colors duration-200 hover:text-cd-accent",
        className,
      )}
    >
      {children}
    </a>
  );
}
```

Mirrors source `.ulink { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; transition: color 200ms; } .ulink:hover { color: var(--accent); }`.

---

### Task 5: Build `Tick` primitive

**Files:**
- Create: `src/components/cd/Tick.tsx`

- [ ] **Step 1: Create the file with full implementation**

```tsx
import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type TickProps = HTMLAttributes<HTMLSpanElement> & {
  as?: "span" | "div" | "p";
};

export function Tick({ as: Tag = "span", className, children, ...rest }: TickProps) {
  return (
    <Tag
      {...rest}
      className={clsx(
        "font-cd-mono text-[10px] tracking-[0.12em] uppercase",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
```

Mirrors source `.tick { font-family: var(--mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; }`.

---

### Task 6: Build `Rule` primitive

**Files:**
- Create: `src/components/cd/Rule.tsx`

- [ ] **Step 1: Create the file with full implementation**

```tsx
import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type RuleProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "thin" | "thick";
};

export function Rule({ variant = "default", className, ...rest }: RuleProps) {
  const bg = variant === "thin" ? "bg-cd-hair-soft" : "bg-cd-hair";
  const height = variant === "thick" ? "h-[4px]" : "h-px";
  return (
    <div
      {...rest}
      aria-hidden="true"
      className={clsx(height, bg, "w-full", className)}
    />
  );
}
```

Source variants:
- `.rule { height: 1px; background: var(--hair); }` — default
- `.rule-thin { height: 1px; background: var(--hair-soft); }` — thin
- `.rule-thick { height: 4px; background: var(--ink); }` — thick (article.html only — heavier)

NOTE: article.html's `.rule-thick` uses `var(--ink)` at 4px. When consumers use `<Rule variant="thick">` on dark ink contexts, pass `className="bg-cd-ink"` to override the background.

---

### Task 7: Build `Pill` primitive

**Files:**
- Create: `src/components/cd/Pill.tsx`

- [ ] **Step 1: Create the file with full implementation**

```tsx
import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type PillVariant = "default" | "fill" | "accent";

type PillProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: PillVariant;
  rounded?: "full" | "none";
};

export function Pill({
  variant = "default",
  rounded = "full",
  className,
  children,
  ...rest
}: PillProps) {
  const base =
    "inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-cd-mono tracking-[0.08em] uppercase";
  const roundClass = rounded === "full" ? "rounded-full" : "rounded-none";
  const variantClass =
    variant === "fill"
      ? "bg-cd-ink text-cd-bg border-cd-ink"
      : variant === "accent"
        ? "bg-cd-accent text-cd-bg border-cd-accent"
        : "bg-cd-bg text-cd-ink border-cd-hair";
  return (
    <span {...rest} className={clsx(base, roundClass, variantClass, className)}>
      {children}
    </span>
  );
}
```

Mirrors source `.pill`, `.pill-fill`, `.pill-accent`. Source uses padding `4px 10px` or `6px 14px` depending on page — default `px-2.5 py-1` matches the more common `4px 10px`. The retreat page uses `6px 14px` in some places — consumer can override via `className="px-3.5 py-1.5"`.

---

### Task 8: Build `Plate` primitive

**Files:**
- Create: `src/components/cd/Plate.tsx`

- [ ] **Step 1: Create the file with full implementation**

```tsx
import { clsx } from "clsx";
import type { CSSProperties, HTMLAttributes } from "react";

type PlateVariant = "default" | "hero";

type PlateProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Either a filename in /public/cd-assets/ (e.g. "img-mountains.jpg")
   * or a full remote URL starting with http(s):// (e.g. Unsplash).
   */
  src: string;
  variant?: PlateVariant;
  /** Apply grayscale filter (used for portraits + editor cards). */
  bw?: boolean;
  rounded?: "sm" | "md" | "lg" | "none";
};

export function Plate({
  src,
  variant = "default",
  bw = false,
  rounded = "sm",
  className,
  style,
  children,
  ...rest
}: PlateProps) {
  const roundClass = {
    sm: "rounded-[8px]",
    md: "rounded-[14px]",
    lg: "rounded-[20px]",
    none: "",
  }[rounded];

  const base = "relative bg-cover bg-center overflow-hidden";
  const bwClass = bw ? "grayscale contrast-[1.05]" : "";
  const overlay =
    variant === "hero"
      ? "after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(10,10,10,0.15)_0%,rgba(10,10,10,0.05)_40%,rgba(10,10,10,0.55)_100%)]"
      : "";

  const isRemote = /^https?:\/\//.test(src);
  const mergedStyle: CSSProperties = {
    backgroundImage: `url('${isRemote ? src : `/cd-assets/${src}`}')`,
    ...style,
  };

  return (
    <div
      {...rest}
      style={mergedStyle}
      className={clsx(base, roundClass, bwClass, overlay, className)}
    >
      {children ? <div className="relative z-[1]">{children}</div> : null}
    </div>
  );
}
```

Mirrors source `.plate`, `.hero-plate`, `.bg-*`, `.bw`. `src` accepts either a filename (prepends `/cd-assets/`) or a full URL (used by the category page with Unsplash images).

---

### Task 9: Build `Wordmark` primitive

**Files:**
- Create: `src/components/cd/Wordmark.tsx`

- [ ] **Step 1: Read the source wordmark SVG shape**

Use `Read` on `.claude/woooooom claude-design/retreat-couples.html` — look for `function Wordmark({height=22})` in the `<script type="text/babel">` block. The source renders the wooom wordmark as an inline SVG.

Alternative: the source also has `public/cd-assets/wooom-logo.svg` and `wooom-logo-heavy.svg` copied in Task 1 — if the inline SVG in the source is too complex to transcribe cleanly, use `<Image>` or a plain `<img>` referencing the SVG asset instead.

- [ ] **Step 2: Create the Wordmark component**

If transcribing the inline SVG:

```tsx
type WordmarkProps = {
  /** Pixel height — defaults to 22 to match source. */
  height?: number;
  /** CSS color for strokes — defaults to currentColor. */
  color?: string;
  className?: string;
};

export function Wordmark({ height = 22, color = "currentColor", className }: WordmarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      viewBox="/* copy viewBox from source */"
      className={className}
      aria-label="wooom"
    >
      {/* paste strokes/circles/paths from source, replacing hard-coded color with {color} */}
    </svg>
  );
}
```

If using the asset file:

```tsx
type WordmarkProps = {
  height?: number;
  className?: string;
  /** Use `wooom-logo-heavy.svg` (bolder) for light-on-dark contexts. */
  heavy?: boolean;
};

export function Wordmark({ height = 22, heavy = false, className }: WordmarkProps) {
  const src = heavy ? "/cd-assets/wooom-logo-heavy.svg" : "/cd-assets/wooom-logo.svg";
  return (
    <img src={src} alt="wooom" height={height} style={{ height }} className={className} />
  );
}
```

Pick the simpler option (probably the asset file approach — cleaner, no transcription risk).

---

### Task 10: Build `TopNav` primitive

**Files:**
- Create: `src/components/cd/TopNav.tsx`

- [ ] **Step 1: Create the component with scroll-linked reveal**

```tsx
"use client";

import { clsx } from "clsx";
import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

type TopNavProps = {
  /** Left slot (typically a Wordmark). */
  left?: ReactNode;
  /** Right slot (typically nav links / ticks). */
  right?: ReactNode;
  /** Scroll threshold (in px) below which the nav stays hidden. */
  revealAt?: number;
  className?: string;
};

export function TopNav({ left, right, revealAt = 320, className }: TopNavProps) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [revealAt - 80, revealAt], [0, 1]);
  const pointerEvents = useTransform(scrollY, (y) =>
    y > revealAt - 40 ? "auto" : "none",
  );

  return (
    <motion.div
      style={{ opacity, pointerEvents }}
      className={clsx(
        "fixed top-0 left-0 right-0 z-40 bg-[rgba(242,241,237,0.94)] backdrop-blur-[8px] border-b border-cd-hair",
        className,
      )}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-12 flex items-center justify-between">
        <div>{left}</div>
        <div className="flex items-center gap-6">{right}</div>
      </div>
    </motion.div>
  );
}
```

Mirrors source `.top-nav { position: fixed; ... opacity: 0; pointer-events: none; transition: opacity 300ms ease; } .top-nav.revealed { opacity: 1; pointer-events: auto; }`. The source reveals the nav when scroll crosses a specific Y; we use Framer Motion's `useScroll` for cleaner Next.js integration.

---

### Task 11: Create cd-test route exercising all primitives

**Files:**
- Create: `src/app/cd-test/page.tsx`

- [ ] **Step 1: Create the test page**

```tsx
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { Ulink } from "@/components/cd/Ulink";

export default function CdTestPage() {
  return (
    <div className="min-h-screen bg-cd-bg text-cd-ink font-cd-sans">
      <TopNav
        left={<Wordmark height={18} />}
        right={<Tick>NAV</Tick>}
        revealAt={200}
      />

      <div className="max-w-[1200px] mx-auto px-10 py-20 space-y-16">
        <section>
          <Tick className="text-cd-ink-soft">01 — Wordmark</Tick>
          <div className="mt-4"><Wordmark height={32} /></div>
        </section>

        <Rule />

        <section>
          <Tick className="text-cd-ink-soft">02 — Pills</Tick>
          <div className="mt-4 flex gap-3">
            <Pill>Default</Pill>
            <Pill variant="fill">Fill</Pill>
            <Pill variant="accent">Accent</Pill>
          </div>
        </section>

        <Rule variant="thin" />

        <section>
          <Tick className="text-cd-ink-soft">03 — Rules</Tick>
          <div className="mt-4 space-y-4">
            <Rule />
            <Rule variant="thin" />
            <Rule variant="thick" className="bg-cd-ink" />
          </div>
        </section>

        <Rule />

        <section>
          <Tick className="text-cd-ink-soft">04 — Plates</Tick>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <Plate src="img-mountains.jpg" className="aspect-[4/3]" />
            <Plate src="img-hot-tub.jpg" variant="hero" rounded="lg" className="aspect-[4/3]">
              <div className="absolute bottom-4 left-4 text-cd-bg">HERO OVERLAY</div>
            </Plate>
            <Plate src="img-horses.jpg" bw className="aspect-[4/3]" />
          </div>
        </section>

        <Rule />

        <section>
          <Tick className="text-cd-ink-soft">05 — Ulinks</Tick>
          <p className="mt-4 font-cd-sans text-[15px]">
            A sentence with an <Ulink href="#">inline link</Ulink> to test hover.
          </p>
        </section>

        <div className="h-[800px]" />
        <p className="text-cd-ink-soft">Scroll back up — TopNav should have revealed.</p>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Restart dev server, navigate to `/cd-test`, take screenshot**

Use `preview_start` (reuses if running), then `preview_eval` to navigate: `window.location.href = '/cd-test'`, then `preview_screenshot`.

- [ ] **Step 3: Verify every primitive renders correctly**

Inspect the screenshot:
- Wordmark renders as wooom logo
- 3 pills with correct backgrounds
- 3 rules (hair, faint hair, thick ink)
- 3 plates (default with rounded corners, hero with gradient overlay, grayscale)
- Ulink with underline
- Scroll down via `preview_eval`, then screenshot — TopNav fixed bar visible at top

- [ ] **Step 4: Check `preview_console_logs` and `preview_logs` for any errors**

Expected: no errors.

- [ ] **Step 5: User review checkpoint**

Share the cd-test screenshot with Heiddi. She confirms primitives look correct before moving on. Fix any feedback before deleting the test route.

- [ ] **Step 6: Delete the test route once primitives are approved**

Run:
```bash
rm -rf src/app/cd-test
```

---

## Phase 2 — `/` News home

### Task 12: Write `src/content/news.ts`

**Files:**
- Create: `src/content/news.ts`

- [ ] **Step 1: Read source to extract all home-page content**

Use `Read` on `.claude/woooooom claude-design/index.html` (full file). Identify:
- Site hero labels (`WOOOM / SANDBOX`, section ticks)
- Featured stories — title, kicker, byline, image filename
- Post list — each entry's number, title, excerpt, byline, date, read time, location, views
- Category chips / tags
- Editor's notes / any other sections
- Footer content

- [ ] **Step 2: Create `src/content/news.ts` with typed exports**

Structure (fill with actual source values):

```ts
export type NewsFeature = {
  id: string;
  kicker: string;
  title: string;
  byline: string;
  dek?: string;
  image: string; // filename in /cd-assets/
};

export type NewsPost = {
  num: string;
  title: string;
  excerpt: string;
  by: string;
  date: string;
  read: string;
  loc: string;
  views: number;
  category: string;
  image?: string;
};

export type NewsCategory = {
  slug: string;
  name: string;
  count: number;
};

export const NEWS_FEATURES: NewsFeature[] = [
  // …translate from source…
];

export const NEWS_POSTS: NewsPost[] = [
  // …translate from source…
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  // …translate from source…
];

export const NEWS_META = {
  editionLabel: "EDITION · APR 2026",
  // …other static strings from the home page…
};
```

Every string from the source that appears on the rendered home page must exist as a field somewhere in this file. No page strings should be hardcoded inside the page component (except layout chrome like "—").

---

### Task 13: Port `index.html` into `src/app/page.tsx`

**Files:**
- Modify: `src/app/page.tsx` (currently renders the placeholder — replace entirely)

- [ ] **Step 1: Read the source React tree**

Use `Read` on `.claude/woooooom claude-design/index.html` from line ~100 onward (past the `<style>` block) to see the full Babel-JSX tree. Skip the tweaks-panel component and anything it references (density-toggle state is kept — only the floating panel is removed).

- [ ] **Step 2: Rewrite `src/app/page.tsx` as a client component**

Scaffold:

```tsx
"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { Ulink } from "@/components/cd/Ulink";
import {
  NEWS_FEATURES,
  NEWS_POSTS,
  NEWS_CATEGORIES,
  NEWS_META,
} from "@/content/news";

export default function NewsHomePage() {
  const [density] = useState<"compact" | "comfortable">("comfortable");

  return (
    <div
      data-density={density}
      className="min-h-screen bg-cd-bg text-cd-ink font-cd-sans"
    >
      <TopNav
        left={<Wordmark height={18} />}
        right={<Tick className="text-cd-ink-soft">{NEWS_META.editionLabel}</Tick>}
        revealAt={320}
      />

      {/* Hero — translate source <Hero> tree here */}
      {/* Featured grid — translate source featured section */}
      {/* Post list — .map over NEWS_POSTS */}
      {/* Editor's notes */}
      {/* Footer */}
    </div>
  );
}
```

Fill in each section by translating the source JSX — every `<div className="pill">` becomes `<Pill>`, every `.tick` becomes `<Tick>`, every `.rule*` becomes `<Rule variant="...">`, every `.plate`/`.bg-*` becomes `<Plate src="filename.jpg">`, every `.ulink` becomes `<Ulink>`, and the top-nav is already handled by `<TopNav>`.

Preserve Tailwind classes for grid/layout 1:1. Swap color utilities: `text-[var(--ink)]` → `text-cd-ink`, `bg-[var(--bg)]` → `bg-cd-bg`, `border-[var(--hair)]` → `border-cd-hair`, `text-[var(--ink-soft)]` → `text-cd-ink-soft`, `bg-[var(--accent)]` → `bg-cd-accent`.

- [ ] **Step 3: Handle the logo-flip animation**

The source has a `.logo-flip` fixed element that scales/rotates with scroll. Implement with Framer Motion:

```tsx
const { scrollY } = useScroll();
const logoScale = useTransform(scrollY, [0, 320], [1, 0.4]);
const logoX = useTransform(scrollY, [0, 320], [0, 24]);
const logoY = useTransform(scrollY, [0, 320], [0, 16]);

// …inside JSX, near top-left:
<motion.div
  style={{ scale: logoScale, x: logoX, y: logoY }}
  className="fixed top-6 left-6 z-50 pointer-events-none origin-top-left"
>
  <Wordmark height={56} />
</motion.div>
```

Tune the ranges to match the source after screenshot review.

- [ ] **Step 4: Density toggle UI — skipped (no tweaks panel)**

Default to `comfortable`. The `data-density` attribute stays on the root div for future CSS hooks, but no toggle UI is rendered.

- [ ] **Step 5: Start dev server and screenshot `/`**

Run `preview_start`, then `preview_screenshot`. Compare side-by-side against `.claude/woooooom claude-design/index.html` (open separately in a browser).

- [ ] **Step 6: Check logs for errors**

Run `preview_console_logs` and `preview_logs level=error`. Expected: none.

---

### Task 14: User review + iterate `/`

- [ ] **Step 1: Share screenshot with Heiddi**

Run `preview_screenshot` and show her. She gives notes.

- [ ] **Step 2: Iterate until she approves**

Make requested fixes. Re-screenshot. Repeat until approved.

- [ ] **Step 3: Mark `/` complete**

No git commit (not a git repo). Move on.

---

## Phase 3 — `/article/[slug]`

### Task 15: Write `src/content/articles.ts`

**Files:**
- Create: `src/content/articles.ts`

- [ ] **Step 1: Read source to extract article content**

Use `Read` on `.claude/woooooom claude-design/article.html`. Extract:
- Article title, subtitle, kicker, byline, dateline
- Body paragraphs (full prose text)
- Pullquote text
- Footnote texts (ordered)
- Inline marks (highlights)
- Related-article links
- Hero image filename

- [ ] **Step 2: Create `src/content/articles.ts`**

Use a discriminated union to represent prose blocks. For inline emphasis (marks, footnote refs), represent them as structured runs inside a paragraph — avoid raw HTML strings.

```ts
export type ProseRun =
  | { kind: "text"; text: string }
  | { kind: "mark"; text: string } // yellow highlight
  | { kind: "footnote"; n: number }; // superscript ref

export type ArticleBodyBlock =
  | { type: "p"; runs: ProseRun[] }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  kicker: string;
  title: string;
  dek: string;
  byline: string;
  dateline: string;
  readTime: string;
  heroImage: string;
  body: ArticleBodyBlock[];
  pullquote: string;
  footnotes: { n: number; text: string }[];
  related: { title: string; href: string }[];
};

export const HEAT_REMEMBERS_YOU: Article = {
  slug: "heat-remembers-you",
  // …translate from source; for paragraphs with plain text, use a single run:
  //   { type: "p", runs: [{ kind: "text", text: "…" }] }
  // …for paragraphs with a highlighted phrase:
  //   { type: "p", runs: [
  //     { kind: "text", text: "Some words " },
  //     { kind: "mark", text: "highlighted phrase" },
  //     { kind: "text", text: " more words." },
  //   ]}
};
```

---

### Task 16: Port `article.html` into `src/app/article/[slug]/page.tsx`

**Files:**
- Modify: `src/app/article/[slug]/page.tsx` (replace current placeholder)

- [ ] **Step 1: Scaffold the page**

```tsx
"use client";

import { use } from "react";
import { motion, useScroll } from "framer-motion";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { Ulink } from "@/components/cd/Ulink";
import { HEAT_REMEMBERS_YOU, type ArticleBodyBlock, type ProseRun } from "@/content/articles";

function Runs({ runs }: { runs: ProseRun[] }) {
  return (
    <>
      {runs.map((r, i) => {
        if (r.kind === "text") return <span key={i}>{r.text}</span>;
        if (r.kind === "mark")
          return (
            <mark key={i} className="bg-cd-mark px-[3px]">
              {r.text}
            </mark>
          );
        return (
          <sup key={i} className="text-cd-accent font-cd-sans font-medium text-[0.72em] px-0.5">
            <a href={`#fn-${r.n}`}>{r.n}</a>
          </sup>
        );
      })}
    </>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  use(params); // slug read but ignored — single mock article
  const article = HEAT_REMEMBERS_YOU;

  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen bg-cd-bg text-cd-ink font-cd-sans">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[rgba(10,10,10,0.08)] z-50">
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: "0 0" }}
          className="h-full bg-cd-accent w-full"
        />
      </div>

      <TopNav
        left={<Wordmark height={18} />}
        right={<Tick className="text-cd-ink-soft">MIND · {article.readTime} MIN</Tick>}
        revealAt={0}
      />

      {/* Title block / kicker / byline — translate from source */}
      {/* Hero plate */}
      {/* 2-column: prose + sticky side rail */}
      {/* Footnotes */}
    </div>
  );
}
```

- [ ] **Step 2: Render prose blocks**

```tsx
{article.body.map((block, i) => {
  if (block.type === "p") {
    // First paragraph gets a drop cap: split off first character
    if (i === 0 && block.runs[0]?.kind === "text") {
      const firstRun = block.runs[0];
      const firstChar = firstRun.text.charAt(0);
      const rest = firstRun.text.slice(1);
      const restRuns: ProseRun[] = [
        { kind: "text", text: rest },
        ...block.runs.slice(1),
      ];
      return (
        <p key={i} className="font-cd-serif-newsreader text-[20px] leading-[1.65] mb-[1.1em]">
          <span
            aria-hidden
            className="float-left font-cd-sans font-medium text-[88px] leading-[0.82] pr-3.5 pt-2 text-cd-accent tracking-[-0.04em]"
          >
            {firstChar}
          </span>
          <Runs runs={restRuns} />
        </p>
      );
    }
    return (
      <p key={i} className="font-cd-serif-newsreader text-[20px] leading-[1.65] mb-[1.1em]">
        <Runs runs={block.runs} />
      </p>
    );
  }
  if (block.type === "h3") {
    return (
      <h3
        key={i}
        className="font-cd-sans text-[28px] font-medium tracking-[-0.02em] mt-[1.6em] mb-[0.6em] leading-[1.1]"
      >
        {block.text}
      </h3>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote key={i} className="border-l-4 border-cd-accent pl-6 py-1 my-[1.6em]">
        <p className="font-cd-sans text-[32px] leading-[1.2] font-normal tracking-[-0.02em] m-0">
          {block.text}
        </p>
      </blockquote>
    );
  }
  return null;
})}
```

- [ ] **Step 3: Sticky side rail**

```tsx
<aside className="sticky top-20 self-start">
  {/* TOC / metadata / share — translate from source */}
</aside>
```

Use a 2-column grid at the article container: `grid grid-cols-[1fr_260px] gap-12`.

- [ ] **Step 4: Footnotes**

```tsx
<ol className="mt-16 space-y-3 text-[14px] text-cd-ink-soft font-cd-sans">
  {article.footnotes.map((fn) => (
    <li key={fn.n} id={`fn-${fn.n}`}>
      <sup className="text-cd-accent font-medium text-[0.72em] px-0.5">{fn.n}</sup>
      {fn.text}
    </li>
  ))}
</ol>
```

- [ ] **Step 5: Screenshot and verify**

Navigate to `/article/heat-remembers-you`. `preview_screenshot`. Compare to source article.html. Check `preview_console_logs` — no errors.

---

### Task 17: User review + iterate `/article/heat-remembers-you`

- [ ] **Step 1: Share screenshot with Heiddi**

Run `preview_screenshot` and show her.

- [ ] **Step 2: Iterate until approved**

---

## Phase 4 — `/retreat/[slug]`

### Task 18: Write `src/content/retreats.ts`

**Files:**
- Create: `src/content/retreats.ts`

- [ ] **Step 1: Read source to extract retreat content**

Use `Read` on `.claude/woooooom claude-design/retreat-couples.html`. Extract:
- Retreat name, subtitle, location, dates
- Hero image filename
- Schedule (per-day: title + rows of `time / activity / location`)
- Inclusions list
- FAQ items (question + answer)
- Pricing / CTA
- Testimonials (if any)

- [ ] **Step 2: Create `src/content/retreats.ts`**

```ts
export type ScheduleItem = {
  time: string;
  activity: string;
  detail?: string;
};

export type ScheduleDay = {
  label: string;
  title: string;
  items: ScheduleItem[];
};

export type Faq = { q: string; a: string };

export type Retreat = {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  dates: string;
  heroImage: string;
  days: ScheduleDay[];
  inclusions: string[];
  faqs: Faq[];
  price: string;
  cta: { label: string; href: string };
};

export const COUPLES_RETREAT: Retreat = {
  slug: "couples",
  // …translate from source…
};
```

---

### Task 19: Port `retreat-couples.html` into `src/app/retreat/[slug]/page.tsx`

**Files:**
- Modify: `src/app/retreat/[slug]/page.tsx`

- [ ] **Step 1: Scaffold**

```tsx
"use client";

import { use } from "react";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { Ulink } from "@/components/cd/Ulink";
import { COUPLES_RETREAT } from "@/content/retreats";

export default function RetreatPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  use(params);
  const retreat = COUPLES_RETREAT;

  return (
    <div className="min-h-screen bg-cd-bg text-cd-ink font-cd-sans">
      <TopNav
        left={<Wordmark height={18} />}
        right={<Pill variant="fill">Book now</Pill>}
        revealAt={420}
      />

      {/* Hero plate with overlay */}
      <Plate
        src={retreat.heroImage}
        variant="hero"
        rounded="lg"
        className="aspect-[16/9] max-w-[1280px] mx-auto mt-8"
      >
        {/* …overlay content…*/}
      </Plate>

      {/* Intro block */}
      {/* Schedule per day */}
      {/* Inclusions */}
      {/* FAQ — native <details> */}
      {/* CTA footer */}
    </div>
  );
}
```

- [ ] **Step 2: FAQ with native `<details>`**

```tsx
<div className="max-w-[820px] mx-auto">
  {retreat.faqs.map((faq) => (
    <details
      key={faq.q}
      className="border-b border-cd-hair py-5 group"
    >
      <summary className="list-none cursor-pointer flex justify-between items-center gap-4 text-[22px] font-medium tracking-[-0.01em]">
        <span>{faq.q}</span>
        <span className="font-cd-mono text-[22px] text-cd-ink-soft transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="mt-3 text-cd-ink-soft text-[16px] leading-[1.6] max-w-[780px]">
        {faq.a}
      </div>
    </details>
  ))}
</div>
```

- [ ] **Step 3: Port schedule, inclusions, CTA sections from source**

Use Fraunces italic for any `.italic-serif` source spans → `<em className="font-cd-serif-fraunces not-italic">` or `<em className="font-cd-serif-fraunces italic">` depending on the source.

- [ ] **Step 4: Screenshot and verify**

Navigate to `/retreat/couples`. `preview_screenshot` + `preview_console_logs`.

---

### Task 20: User review + iterate `/retreat/couples`

- [ ] **Step 1: Share screenshot, iterate until approved**

---

## Phase 5 — `/category/[slug]`

### Task 21: Write `src/content/categories.ts`

**Files:**
- Create: `src/content/categories.ts`

- [ ] **Step 1: Read source to extract category content**

Use `Read` on `.claude/woooooom claude-design/mind.html`. Extract:
- Category name, Icelandic name, description
- Hero image (Unsplash URL — preserve as remote URL)
- All posts in the category (number, title, excerpt, byline, date, read, location, views, image URL)
- Any sub-categories or tags

- [ ] **Step 2: Create `src/content/categories.ts`**

```ts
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

export type Category = {
  slug: string;
  name: string;
  localName: string;
  description: string;
  heroImage: string;
  posts: CategoryPost[];
};

// Helper matching the source's U(id, w=1600) builder
const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const MIND_CATEGORY: Category = {
  slug: "mind",
  // …translate from source, using U() for images…
};
```

---

### Task 22: Port `mind.html` into `src/app/category/[slug]/page.tsx`

**Files:**
- Modify: `src/app/category/[slug]/page.tsx`

- [ ] **Step 1: Scaffold**

```tsx
"use client";

import { use } from "react";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { Ulink } from "@/components/cd/Ulink";
import { MIND_CATEGORY } from "@/content/categories";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  use(params);
  const cat = MIND_CATEGORY;

  return (
    <div className="min-h-screen bg-cd-bg text-cd-ink font-cd-sans">
      <TopNav
        left={<Wordmark height={18} />}
        right={<Tick className="text-cd-ink-soft">{cat.name.toUpperCase()}</Tick>}
        revealAt={320}
      />

      {/* Hero with category name + Icelandic translation */}
      {/* Grid of post cards */}
    </div>
  );
}
```

- [ ] **Step 2: Hero plate**

`Plate` already accepts remote URLs (added in Task 8). Pass `cat.heroImage` directly:

```tsx
<Plate src={cat.heroImage} variant="hero" rounded="lg" className="aspect-[16/9] max-w-[1280px] mx-auto mt-8">
  {/* …overlay heading…*/}
</Plate>
```

- [ ] **Step 3: Post cards with hover**

```tsx
{cat.posts.map((post) => (
  <article key={post.num} className="group cursor-pointer">
    <Plate src={post.image} className="aspect-[4/3] mb-4" />
    <Tick className="text-cd-ink-soft">{post.num} · {post.date}</Tick>
    <h3 className="mt-2 text-[24px] font-medium tracking-[-0.01em] group-hover:text-cd-accent transition-colors">
      {post.title}
    </h3>
    <p className="mt-2 text-[15px] text-cd-ink-soft">{post.excerpt}</p>
    <div className="mt-3 flex gap-2 text-[12px] text-cd-ink-softer">
      <span>{post.by}</span>
      <span>·</span>
      <span>{post.loc}</span>
      <span>·</span>
      <span>{post.read} min</span>
    </div>
  </article>
))}
```

- [ ] **Step 4: Grid layout per source**

The source grid is a specific multi-column layout (check the source for exact `grid-cols-*` and `gap-*`). Translate literally.

- [ ] **Step 5: Screenshot and verify**

Navigate to `/category/mind`. `preview_screenshot`. Compare. Check logs.

---

### Task 23: User review + iterate `/category/mind`

- [ ] **Step 1: Share screenshot, iterate until approved**

---

## Phase 6 — Docs update

### Task 24: Update `.claude/CLAUDE.md` to reflect the cd-* direction

**Files:**
- Modify: `.claude/CLAUDE.md`

- [ ] **Step 1: Append a new section and update changelog**

Append a new section under `## Design System (ported from wooom)`, titled `### Claude Design namespace (cd-*)`, with:

```md
### Claude Design namespace (cd-*)

Added 2026-04-23 when the sandbox adopted pixel-for-pixel Claude Design fidelity for Phase 2 editorial prototypes.

- **Palette:** `cd-bg` (#F2F1ED), `cd-ink` (#0A0A0A), `cd-ink-soft` (#6E6E6E), `cd-ink-softer` (#A5A299), `cd-accent` (#D44A1C), `cd-hair` / `cd-hair-soft`, `cd-mark` (#F7E16A).
- **Fonts:** Space Grotesk (`font-cd-sans`), JetBrains Mono (`font-cd-mono`), Newsreader (`font-cd-serif-newsreader`), Fraunces (`font-cd-serif-fraunces`), Bodoni Moda (`font-cd-serif-bodoni`).
- **Primitives:** `src/components/cd/` — `Pill`, `Tick`, `Rule`, `Plate`, `Wordmark`, `TopNav`, `Ulink`.
- **Assets:** `/cd-assets/` (mirrored from `.claude/woooooom claude-design/assets/`).
- **Mock content:** `src/content/news.ts`, `articles.ts`, `retreats.ts`, `categories.ts`.
- **Coexistence:** Wooom earth/purple/green/neutral/warm tokens + Cormorant/Jost remain intact. The default `body` background still uses `var(--earth-12)`. Each Claude Design page opts in with a `bg-cd-bg` wrapper.
```

Append to the changelog table:

```md
| 2026-04-23 | Added cd-* token namespace + primitives + 4 ported prototype routes (Claude Design fidelity port) |
```

- [ ] **Step 2: Verify the file parses (no markdown syntax errors)**

Use `Read` on `.claude/CLAUDE.md` and eyeball the new section for correct fences.

---

## Self-Review Checklist

Before handoff, the plan writer ran:

1. **Spec coverage** — every section of the design spec is covered:
   - §4.1 cd-* tokens → Tasks 2, 3
   - §4.2 primitives → Tasks 4–10, test Task 11
   - §4.3 page files → Tasks 13, 16, 19, 22
   - §4.4 content → Tasks 12, 15, 18, 21
   - §4.5 assets → Task 1
   - §5 interactivity → embedded in page tasks (Framer Motion in 13/16, native details in 19, hover CSS in 22)
   - §6 build sequence → Phases 1–6
   - §7 verification → Tasks 11, 13, 16, 19, 22 + review tasks 14, 17, 20, 23
   - §8 success criteria → met by completion of phases 1–6 with user approvals
2. **Placeholder scan** — no TBD/TODO inside code blocks; all component code is complete except `Wordmark` (transcription / asset-file choice) and the `[slug]` page contents (translation of source HTML sections, which requires reading the source)
3. **Type consistency** — type names (`NewsPost`, `Article`, `Retreat`, `Category`, `Plate`'s `src` prop) are consistent across tasks; `Plate` in Task 8 already handles remote URLs via the `isRemote` check, so Task 22 doesn't need to extend it further

---

## Execution Handoff

Plan complete. Two execution options:

**1. Subagent-Driven (recommended)** — I dispatch a fresh subagent per task, review between tasks, fast iteration with isolated context per step.

**2. Inline Execution** — Execute tasks in this session using `superpowers:executing-plans`, batch execution with checkpoints for review.

Which approach?
