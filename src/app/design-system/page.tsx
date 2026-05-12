"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Ulink } from "@/components/cd/Ulink";
import { Wordmark } from "@/components/cd/Wordmark";
import { Button } from "@/components/cd/Button";
import { Card } from "@/components/cd/Card";
import { Input, Textarea, Select } from "@/components/cd/Input";
import { Toggle } from "@/components/cd/Toggle";
import { Checkbox, Radio } from "@/components/cd/Check";
import { Tabs } from "@/components/cd/Tabs";
import { MoonGlyph } from "@/components/cd/MoonGlyph";
import { LUNAR_TODAY, LUNAR_14_STRIP, NEWS_META } from "@/content/news";

// ─── Data ─────────────────────────────────────────────────────────────────────

const WOOOM_SCALES = [
  {
    name: "Rust",
    description: "Main brand — terracotta signal, warmth, emphasis",
    token: "rust",
    hues: [
      ["1", "#2D1006"],
      ["2", "#59200D"],
      ["3", "#863013"],
      ["4", "#AB3C17"],
      ["5", "#D44A1C"],
      ["6", "#E46C44"],
      ["7", "#E89073"],
      ["8", "#EEB3A0"],
      ["9", "#F2CCC0"],
      ["10", "#F5DED6"],
      ["11", "#F7ECE8"],
      ["12", "#FBF6F4"],
    ],
  },
  {
    name: "Honey",
    description: "Highlight / marker — golden yellow for emphasis and accents",
    token: "honey",
    hues: [
      ["1", "#25210E"],
      ["2", "#453D17"],
      ["3", "#6F6220"],
      ["4", "#A08B22"],
      ["5", "#DFBF20"],
      ["6", "#F0D342"],
      ["7", "#F7E16A"],
      ["8", "#F3E495"],
      ["9", "#F3E9BA"],
      ["10", "#F4EED2"],
      ["11", "#F7F4E3"],
      ["12", "#FBFAF4"],
    ],
  },
  {
    name: "Earth",
    description: "Warm, primary brand tones — grounding earth and sand",
    token: "earth",
    hues: [
      ["1", "#2B2115"],
      ["2", "#4B3B27"],
      ["3", "#69553B"],
      ["4", "#856E51"],
      ["5", "#A08869"],
      ["6", "#B9A182"],
      ["7", "#C7B091"],
      ["8", "#D4BEA1"],
      ["9", "#E0CCB3"],
      ["10", "#EADAC6"],
      ["11", "#F3E8DA"],
      ["12", "#FBF6F0"],
    ],
  },
  {
    name: "Purple",
    description: "Mystical action-primary — ceremony, twilight",
    token: "purple",
    hues: [
      ["1", "#1E142B"],
      ["2", "#36274B"],
      ["3", "#4F3B6A"],
      ["4", "#685186"],
      ["5", "#8169A1"],
      ["6", "#9A82BA"],
      ["7", "#A991C8"],
      ["8", "#B7A1D5"],
      ["9", "#C6B3E1"],
      ["10", "#D6C6EB"],
      ["11", "#E5DAF4"],
      ["12", "#F5F0FB"],
    ],
  },
  {
    name: "Green",
    description: "Nature — forest, moss, breath",
    token: "green",
    hues: [
      ["1", "#142B1A"],
      ["2", "#274B30"],
      ["3", "#3B6A47"],
      ["4", "#51865E"],
      ["5", "#69A177"],
      ["6", "#82BA90"],
      ["7", "#91C89F"],
      ["8", "#A1D5AE"],
      ["9", "#B3E1BE"],
      ["10", "#C6EBCF"],
      ["11", "#DAF4E0"],
      ["12", "#F0FBF3"],
    ],
  },
  {
    name: "Neutral",
    description: "Linear tonal scale from text-primary (#0A0A0A) to cream (#F2F1ED)",
    token: "neutral",
    hues: [
      ["1", "#0A0A0A"],
      ["2", "#1F1F1F"],
      ["3", "#343433"],
      ["4", "#494948"],
      ["5", "#5E5E5D"],
      ["6", "#737371"],
      ["7", "#898886"],
      ["8", "#9E9D9A"],
      ["9", "#B3B2AF"],
      ["10", "#C8C7C4"],
      ["11", "#DDDCD8"],
      ["12", "#F2F1ED"],
    ],
  },
  {
    name: "Warm",
    description: "Terracotta, peach, fired clay",
    token: "warm",
    hues: [
      ["1", "#3B2118"],
      ["2", "#5C3628"],
      ["3", "#7D4C39"],
      ["4", "#9E634C"],
      ["5", "#BE7B61"],
      ["6", "#D49478"],
      ["7", "#E0A890"],
      ["8", "#EAC0AD"],
      ["9", "#F2D5C4"],
      ["10", "#F7E5D8"],
      ["11", "#FBF0E8"],
      ["12", "#FDF8F4"],
    ],
  },
] as const;

const SEMANTIC_ALIASES = [
  [
    "surface",
    "#F2F1ED",
    "neutral-12",
    "Page background — every section surface, card fills, inverse text on dark buttons.",
  ],
  [
    "text-primary",
    "#0A0A0A",
    "neutral-1",
    "Primary text — headings, body copy. Also: dark section backgrounds, primary button fills.",
  ],
  [
    "text-secondary",
    "#737371",
    "neutral-6",
    "Secondary text — bylines, captions, section descriptions, metadata, subdued nav.",
  ],
  [
    "text-tertiary",
    "#9E9D9A",
    "neutral-8",
    "Tertiary text — input placeholders, fine labels, timestamps, faintest marginalia.",
  ],
  [
    "action-primary",
    "#D44A1C",
    "rust-5",
    "Primary actions — CTA fills, link hover / active state, pill accents, brand signal.",
  ],
  [
    "action-primary-soft",
    "rgba(212,74,28,0.35)",
    "rust-5 @ 35%",
    "Focus rings across all interactive elements — soft glow that signals focus without the harshness of ink black.",
  ],
  [
    "border-primary",
    "rgba(10,10,10,0.12)",
    "text-primary @ 12%",
    "Primary dividers — card borders, section rules, field borders, horizontal separators.",
  ],
  [
    "border-secondary",
    "rgba(10,10,10,0.08)",
    "text-primary @ 8%",
    "Secondary dividers — subtle separators within groups and lists.",
  ],
  [
    "mark",
    "#F7E16A",
    "honey-7",
    "Highlight — pull-quote emphasis, marker accents (used sparingly).",
  ],
] as const;

// ─── Layout primitives ────────────────────────────────────────────────────────

function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-16 grid grid-cols-12 gap-6 items-end">
      <div className="col-span-7">
        <div className="font-display text-display-2xl text-text-primary">
          {n}
        </div>
      </div>
      <div className="col-span-5 pb-6">
        <Tick className="block text-text-secondary mb-3">Chapter {n}</Tick>
        <h2 className="font-display text-h1 text-text-primary">
          {label}
        </h2>
      </div>
    </div>
  );
}

function SubsectionHeader({
  n,
  title,
  intro,
}: {
  n: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mt-24 mb-10">
      <div className="flex items-baseline gap-4 mb-4">
        <Tick className="text-action-primary">{n}</Tick>
        <Rule className="flex-1 max-w-[160px]" />
      </div>
      <h3 className="font-heading text-h2 font-medium text-text-primary mb-4">
        {title}
      </h3>
      {intro ? (
        <p className="font-body text-body-lead text-text-secondary max-w-[620px]">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

function Token({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-caption text-tick tracking-[0.08em] uppercase text-text-secondary">
      {children}
    </span>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-6 py-2 border-b border-border-secondary">
      <span className="font-caption text-tick tracking-[0.08em] uppercase text-text-tertiary">{label}</span>
      <span className="font-caption text-caption text-text-primary">{value}</span>
    </div>
  );
}

function StateLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-caption text-tick tracking-[0.14em] uppercase text-text-tertiary">
      {children}
    </span>
  );
}

// ─── Color swatch ─────────────────────────────────────────────────────────────

function Swatch({
  hex,
  name,
  token,
  step,
}: {
  hex: string;
  name: string;
  token: string;
  step?: string;
}) {
  return (
    <div className="flex flex-col">
      <div
        className="h-[104px] w-full rounded-[6px] border border-border-secondary"
        style={{ background: hex }}
      />
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="font-caption text-tick tracking-[0.08em] uppercase text-text-primary">
          {step ? `${token}-${step}` : token}
        </span>
      </div>
      <span className="font-caption text-tick text-text-tertiary uppercase">{hex}</span>
      {name ? (
        <span className="font-caption text-tick tracking-[0.08em] uppercase text-text-tertiary">
          {name}
        </span>
      ) : null}
    </div>
  );
}

// ─── Font specimen ────────────────────────────────────────────────────────────

function Specimen({
  fontClass,
  name,
  variable,
  weights,
  role,
  sample = "Form follows feeling.",
}: {
  fontClass: string;
  name: string;
  variable: string;
  weights: string;
  role: string;
  sample?: string;
}) {
  return (
    <div className="border-t border-border-primary py-8 grid grid-cols-12 gap-6">
      <div className="col-span-3 space-y-1.5">
        <StateLabel>Family</StateLabel>
        <div className="font-caption text-caption text-text-primary">{name}</div>
        <StateLabel>Role</StateLabel>
        <div className="font-caption text-caption text-text-secondary">{role}</div>
        <StateLabel>Variable</StateLabel>
        <div className="font-caption text-caption text-text-secondary">{variable}</div>
        <StateLabel>Weights</StateLabel>
        <div className="font-caption text-caption text-text-secondary">{weights}</div>
      </div>
      <div className="col-span-9">
        <div
          className={clsx(fontClass, "text-text-primary leading-[0.95]")}
          style={{ fontSize: "88px", fontWeight: 400, letterSpacing: "-0.02em" }}
        >
          {sample}
        </div>
        <div className={clsx(fontClass, "text-text-secondary mt-5")} style={{ fontSize: "16px", letterSpacing: "0.02em" }}>
          ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz · 0123456789 · ( ) [ ] & ? ! @ #
        </div>
      </div>
    </div>
  );
}

// ─── Spacing scale ────────────────────────────────────────────────────────────

const SPACING = [
  ["0", 0, "0px", "--spacing-0"],
  ["0.5", 2, "2px", "p-0.5"],
  ["1", 4, "4px", "p-1"],
  ["2", 8, "8px", "p-2"],
  ["3", 12, "12px", "p-3"],
  ["4", 16, "16px", "p-4"],
  ["5", 20, "20px", "p-5"],
  ["6", 24, "24px", "p-6"],
  ["8", 32, "32px", "p-8"],
  ["10", 40, "40px", "p-10"],
  ["12", 48, "48px", "p-12"],
  ["16", 64, "64px", "p-16"],
  ["20", 80, "80px", "p-20"],
  ["24", 96, "96px", "p-24"],
  ["32", 128, "128px", "p-32"],
] as const;

const RADII = [
  ["0", 0, "none"],
  ["sm", 6, "6px"],
  ["md", 8, "8px"],
  ["lg", 14, "14px"],
  ["xl", 20, "20px"],
  ["2xl", 32, "32px"],
  ["full", 999, "pill / circle"],
] as const;

const SHADOWS = [
  ["xs", "0 1px 2px rgba(10,10,10,0.06)"],
  ["sm", "0 2px 6px rgba(10,10,10,0.08)"],
  ["md", "0 6px 16px -4px rgba(10,10,10,0.12)"],
  ["lg", "0 12px 32px -12px rgba(10,10,10,0.20)"],
  ["xl", "0 24px 60px -20px rgba(10,10,10,0.30)"],
  ["inner", "inset 0 1px 2px rgba(10,10,10,0.06)"],
] as const;

const MOTION_CURVES = [
  ["Quick", "cubic-bezier(0.16, 1, 0.3, 1)", "Snap-in — UI tooltips, small reveals"],
  ["Natural", "cubic-bezier(0.32, 0.72, 0, 1)", "Editorial transitions — accordions, panels"],
  ["Linear", "cubic-bezier(0, 0, 1, 1)", "Marquee, constant-rate motion"],
  ["Spring", "spring(stiffness=200, damping=30)", "Element arrival — nav reveal"],
] as const;

const DURATIONS = [
  ["75ms", "Hover paint flick"],
  ["150ms", "Default UI transition"],
  ["200ms", "Color / opacity shifts"],
  ["320ms", "Accordion / panel open"],
  ["450ms", "Nav reveal spring"],
  ["800ms", "Scroll-pinned logo flip"],
] as const;

// ─── Icon (simple inline glyphs for demos) ────────────────────────────────────

function ArrowGlyph({ dir = "right" }: { dir?: "left" | "right" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      {dir === "right" ? (
        <path d="M1 6H11M11 6L6.5 1.5M11 6L6.5 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M11 6H1M1 6L5.5 1.5M1 6L5.5 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function PlusGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-surface text-text-primary">
      {/* ══ Data bar (top) ════════════════════════════════════════════════════ */}
      <div className="border-b border-border-primary">
        <div className="cd-page py-3 flex items-center justify-between">
          <Tick>Design · wooom · 2026</Tick>
          <Tick className="hidden md:inline text-text-secondary">A reference manual</Tick>
          <Tick>Vol. I</Tick>
        </div>
      </div>

      {/* ══ Masthead ════════════════════════════════════════════════════════ */}
      <section className="cd-page pt-20 pb-28">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-8">
            <Tick className="block text-text-secondary mb-8">§ MANUAL OF STYLES — ISSUE N° 01</Tick>
            <h1 className="font-display text-display-xl text-text-primary">
              The wooom
              <br />
              <em className="italic font-normal text-action-primary">
                design
              </em>
              <br />
              system.
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 md:pl-8 flex flex-col justify-end">
            <div className="mb-6">
              <Wordmark height={28} />
            </div>
            <p className="font-body text-body-lead text-text-primary max-w-[320px]">
              An illustrated reference for the colour, typography, space, and
              components that compose the wooom interface. Every token, every
              state, every rule — rendered living and in its place.
            </p>
          </div>
        </div>

        {/* meta pill row */}
        <div className="mt-16 flex flex-wrap items-center gap-3">
          <Pill className="border-action-primary text-action-primary bg-surface">7 chapters</Pill>
          <Pill>40+ tokens</Pill>
          <Pill>14 components</Pill>
          <Pill>7 colour scales</Pill>
          <Pill>4 typefaces</Pill>
          <Tick className="text-text-secondary ml-3">Updated {new Date().toISOString().slice(0, 10)}</Tick>
        </div>

        {/* TOC */}
        <div className="mt-20 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-3">
            <Tick className="text-text-secondary">Contents</Tick>
          </div>
          <div className="col-span-12 md:col-span-9">
            <TocRow n="01" title="Colour" desc="Seven twelve-step scales; Claude-Design tokens; semantic aliases." />
            <TocRow n="02" title="Typography" desc="Four typefaces — display serif, heading sans, body sans, and a monospace for marginalia." />
            <TocRow n="03" title="Space" desc="An eight-rooted modular scale from 0 to 128px." />
            <TocRow n="04" title="Radius" desc="Five corner radii, from razor to full round." />
            <TocRow n="05" title="Shadow" desc="Six levels of depth, including inset." />
            <TocRow n="06" title="Motion" desc="Easing curves, durations, and the rules of naturalism." />
            <TocRow n="07" title="Components" desc="Buttons, pills, cards, inputs — each in all of its states." last />
          </div>
        </div>
      </section>

      {/* ══ CH 01 · COLOR ═════════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="01" label="Colour" />

          <div className="max-w-[620px] mb-20">
            <p className="font-body text-body-lead text-text-secondary">
              The wooom palette is organised into five twelve-step scales, each
              running from darkest (1) to lightest (12). A separate Claude-Design
              namespace — prefixed <code className="font-caption text-body-sm text-text-primary">cd-*</code> — lives alongside
              the core scales and handles editorial prototypes.
            </p>
          </div>

          {WOOOM_SCALES.map((scale) => (
            <div key={scale.name} className="mb-20">
              <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-border-primary">
                <div>
                  <h4 className="font-heading text-h2 font-medium text-text-primary">
                    {scale.name}
                  </h4>
                  <p className="font-caption text-caption text-text-secondary mt-1">{scale.description}</p>
                </div>
                <Token>--{scale.token}-[1–12]</Token>
              </div>

              <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
                {scale.hues.map(([step, hex]) => (
                  <Swatch key={step} hex={hex} token={scale.token} step={step} name="" />
                ))}
              </div>
            </div>
          ))}

          {/* Semantic tokens — real in-use aliases */}
          <SubsectionHeader n="1.06" title="Semantic tokens" intro="Named tokens with baked-in semantic meaning — the layer the interface actually speaks in. Each either maps to a scale step or stands alone." />
          <div className="border-t border-border-primary">
            {SEMANTIC_ALIASES.map(([token, hex, mapsTo, usage]) => (
              <div
                key={token}
                className="grid grid-cols-12 gap-4 items-center py-4 border-b border-border-secondary"
              >
                <div className="col-span-1">
                  <span
                    className="block h-10 w-10 rounded-[4px] border border-border-secondary"
                    style={{ background: hex }}
                  />
                </div>
                <div className="col-span-3">
                  <div className="font-caption text-caption uppercase tracking-[0.08em] text-text-primary">
                    {token}
                  </div>
                  <div className="font-caption text-tick text-text-tertiary mt-0.5">
                    → {mapsTo}
                  </div>
                </div>
                <div className="col-span-2 font-caption text-tick text-text-tertiary">
                  {hex}
                </div>
                <div className="col-span-6 font-body text-body-sm text-text-secondary">
                  {usage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CH 02 · TYPE ══════════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="02" label="Typography" />

          <div className="max-w-[620px] mb-14">
            <p className="font-body text-body-lead text-text-secondary">
              Three working typefaces organised by intention: a grotesque sans
              for display and headings, a humanist sans for body, and a
              monospace for ticks and technical marginalia. Cormorant Garamond
              is held in reserve for occasional editorial pages — opt in by
              setting{" "}
              <code className="font-caption text-body-sm text-text-primary">
                data-typeface=&quot;cormorant&quot;
              </code>{" "}
              on a wrapper to swap Display + Heading to Cormorant for that
              subtree.
            </p>
          </div>

          {/* Specimens — ordered by role: Display → Heading → Body → Caption */}
          <Specimen
            fontClass="font-heading"
            name="Space Grotesk"
            variable="--font-display / --font-heading"
            weights="300 / 400 / 500 / 600 / 700"
            role="Display + Headings — default for h1–h4 and oversized"
            sample="Form follows feeling."
          />
          <Specimen
            fontClass="font-cormorant"
            name="Cormorant Garamond"
            variable="--font-cormorant"
            weights="300 / 400 / 500 (italics)"
            role={'Optional Display — opt in via data-typeface="cormorant"'}
            sample="Retreat begins here."
          />
          <Specimen
            fontClass="font-body"
            name="Jost"
            variable="--font-body"
            weights="200 / 300 / 400 / 500"
            role="Body — paragraphs, lists, UI text"
            sample="Quiet, steady, breathable."
          />
          <Specimen
            fontClass="font-caption"
            name="JetBrains Mono"
            variable="--font-caption"
            weights="300 / 400"
            role="Caption — ticks, labels, technical marginalia"
            sample="// SYSTEM NOTES"
          />

          {/* Type scale — single source of truth, rendered live from the
              tokens defined in globals.css. Each row USES the actual class
              so what you see is what every page on the site is using. */}
          <SubsectionHeader
            n="2.08"
            title="Type scale"
            intro="Every text element on the site picks one token from this scale. Each token bundles font-size, line-height, and letter-spacing into a single Tailwind utility — so changing the scale is a one-line edit in globals.css and the entire site follows. The 'Used on' line under each token names where in the project it actually lives, so the contract between role and reality stays visible."
          />
          <div className="border-t border-border-primary">
            {[
              { name: "Display 2XL", token: "text-display-2xl", role: "Hero numerals, oversized accents",       usedOn: "/design-system chapter numerals 01–07.",                                                                                       fc: "font-display" },
              { name: "Display XL",  token: "text-display-xl",  role: "Cover-page H1",                          usedOn: "/category masthead H1 · /design-system masthead.",                                                                              fc: "font-display" },
              { name: "Display L",   token: "text-display-l",   role: "Page H1 — retreat / category",           usedOn: "/retreat masthead H1 (the hero title).",                                                                                        fc: "font-display" },
              { name: "Display M",   token: "text-display-m",   role: "Featured headlines, large stats",        usedOn: "/article masthead H1 · Lunar illuminated % stat on / · /retreat philosophy H2 · section heads in /article and /category · /design-system end-of-manual.", fc: "font-display" },
              { name: "Heading 1",   token: "text-h1",          role: "Section H2s, major headings",            usedOn: "Home featured-article H2 (BlogCard featured) · home newsletter section heading · home dark editorial banner H2 · editorial section H2s across every route · chapter labels in /design-system.", fc: "font-heading" },
              { name: "Heading 2",   token: "text-h2",          role: "Sub-headings, card titles (lg)",         usedOn: "Article in-body H2s · retreat sub-section headers · /design-system spec subsection titles.",                                    fc: "font-heading" },
              { name: "Heading 3",   token: "text-h3",          role: "Article H3, ranked numerals",            usedOn: "Article body H3s · retreat FAQ questions · ranked list numerals on / · mobile <SiteNav> link titles.",                          fc: "font-heading" },
              { name: "Heading 4",   token: "text-h4",          role: "Card titles (md)",                       usedOn: "Card variant titles in /article, /retreat, and the /design-system Cards demo.",                                                 fc: "font-heading" },
              { name: "Body Lead",   token: "text-body-lead",   role: "Subtitles, intros, large body",          usedOn: "Article subtitles · chapter intros across all routes · retreat philosophy lead · FAQ summaries.",                                fc: "font-body" },
              { name: "Body",        token: "text-body",        role: "Default paragraph",                      usedOn: "Editorial body across every route · alert text · in-body samples. Form-field input values inside <Input>, <Check>, <Toggle>, <Tabs>.", fc: "font-body" },
              { name: "Body Small",  token: "text-body-sm",     role: "Captions, byline, small lists",          usedOn: "Article byline · card body samples · footer copy · FAQ body. Helper text inside <Input>, <Check>, <Toggle>, <Tabs>.",            fc: "font-body" },
              { name: "Action",      token: "text-action",      role: "Buttons, nav links, CTAs (≥14px)",       usedOn: "Every <Button>, <Pill>, <Tabs>, <Ulink>, and <SiteNav> link. Footer links and filter chips across every route.",                fc: "font-caption" },
              { name: "Caption",     token: "text-caption",     role: "Static micro-labels",                    usedOn: "Footnote superscripts in /article · /design-system spec labels (Family / Variable / Weights) · TOC chapter codes.",              fc: "font-caption" },
              { name: "Tick / Label", token: "text-tick",       role: "Eyebrows, metadata strips",              usedOn: "Every <Tick> instance — section eyebrows · breadcrumb crumbs · dateline strips · today's-feature labels.",                       fc: "font-caption" },
            ].map(({ name, token, role, usedOn, fc }) => (
              <div key={name} className="grid grid-cols-12 gap-4 items-baseline border-b border-border-secondary py-5">
                <div className="col-span-3 flex flex-col gap-1">
                  <span className="font-caption text-caption text-text-primary uppercase tracking-[0.08em]">{name}</span>
                  <code className="font-caption text-caption text-text-tertiary">{token}</code>
                  <span className="font-body text-body-sm text-text-tertiary mt-0.5">{role}</span>
                  <span className="font-caption text-tick text-action-primary uppercase tracking-[0.12em] mt-2">Used on</span>
                  <span className="font-body text-body-sm text-text-secondary">{usedOn}</span>
                </div>
                <div className={clsx("col-span-9 text-text-primary", fc, token)}>
                  {token === "text-tick" || token === "text-action" || token === "text-caption"
                    ? "QUIET DESIGN IS LOUDER"
                    : "Quiet design is louder"}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive sizing rule — codified */}
          <SubsectionHeader
            n="2.09"
            title="Interactive minimum"
            intro="Anything clickable — buttons, nav links, footer links, filter controls, CTAs — uses the text-action token (14px minimum). Below that, text becomes a tap-target hazard and a legibility problem. Static metadata (Tick, Caption) may be smaller because nobody clicks it."
          />
          <div className="border-t border-border-primary">
            <div className="grid grid-cols-12 gap-4 items-baseline py-5 border-b border-border-secondary">
              <div className="col-span-3 flex flex-col gap-1">
                <span className="font-caption text-caption text-text-primary uppercase tracking-[0.08em]">Use text-action for</span>
              </div>
              <div className="col-span-9 flex flex-wrap gap-3 items-center">
                <a href="#" className="font-caption text-action uppercase text-text-primary hover:text-action-primary transition-colors">
                  Nav link
                </a>
                <Pill>Filter button</Pill>
                <Pill variant="accent">Primary CTA</Pill>
                <a href="#" className="font-caption text-action uppercase underline underline-offset-[3px] decoration-1 text-text-primary hover:text-action-primary transition-colors">
                  Footer link
                </a>
                <button className="px-5 py-2 font-caption text-action uppercase bg-action-primary text-surface rounded-full">
                  Submit
                </button>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4 items-baseline py-5 border-b border-border-secondary">
              <div className="col-span-3 flex flex-col gap-1">
                <span className="font-caption text-caption text-text-primary uppercase tracking-[0.08em]">NEVER use for clickables</span>
              </div>
              <div className="col-span-9 flex flex-wrap gap-3 items-center">
                <Tick>Eyebrow label</Tick>
                <span className="font-caption text-caption text-text-tertiary uppercase">Metadata caption</span>
              </div>
            </div>
          </div>

          {/* Text styles in situ — pure token usage, no hand-tuned sizes */}
          <SubsectionHeader n="2.10" title="Use in situ" intro="How the scale composes inside actual editorial blocks. Every size below comes from a token — no inline fontSize anywhere." />
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-7">
              <Tick className="text-action-primary mb-5 block">A / DISPLAY + LEAD + BODY</Tick>
              <h4 className="font-display text-display-m text-text-primary">
                A morning
                <br />
                without ceremony.
              </h4>
              <p className="font-body text-body-lead mt-6 text-text-primary">
                Slow mornings, hot water, and the particular quiet of a room
                without intention.
              </p>
              <p className="font-body text-body mt-4 text-text-secondary">
                The light arrived through linen and the stove had been lit an
                hour before. Outside, the cows were gathering at the fence as
                they always did, anticipating nothing.
              </p>
            </div>
            <div className="col-span-12 md:col-span-5 md:border-l md:border-border-primary md:pl-8">
              <Tick className="text-action-primary mb-5 block">B / EDITORIAL SIDEBAR</Tick>
              <Tick className="text-text-secondary">Dispatch</Tick>
              <h5 className="font-heading text-h2 font-medium text-text-primary mt-2">
                On the discipline of the pause.
              </h5>
              <p className="font-body text-body-sm mt-4 text-text-secondary">
                Read time 3 min · by the editors
              </p>
              <p className="font-body text-body mt-4 text-text-primary">
                Wellness does not need volume. A good silence, held long enough,
                will do the same work as any mountain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CH 03 · SPACING ═══════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="03" label="Space" />

          <div className="max-w-[620px] mb-14">
            <p className="font-body text-body-lead text-text-secondary">
              An eight-based modular scale. Values grow by four pixels at the
              low end and double at the high end, which keeps the rhythm tight
              near UI elements and expansive near sections.
            </p>
          </div>

          <div className="border-t border-border-primary">
            {SPACING.map(([name, px, label, token]) => (
              <div key={name as string} className="grid grid-cols-12 gap-4 items-center border-b border-border-secondary py-3">
                <div className="col-span-2">
                  <span className="font-caption text-caption text-text-primary uppercase tracking-[0.08em]">
                    {name}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="font-caption text-caption text-text-secondary">{label}</span>
                </div>
                <div className="col-span-2">
                  <span className="font-caption text-caption text-text-tertiary">{token}</span>
                </div>
                <div className="col-span-6">
                  <div
                    className="bg-text-primary h-[14px] rounded-[2px]"
                    style={{ width: `${Math.min((px as number) * 3 + 2, 620)}px` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CH 04 · RADII ═════════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="04" label="Radius" />

          <div className="max-w-[620px] mb-14">
            <p className="font-body text-body-lead text-text-secondary">
              Corners are one of the loudest things a component says. The scale
              runs from razor (0) to full. Editorial surfaces prefer <em className="italic">md</em>; chips and buttons take <em className="italic">sm</em> or <em className="italic">full</em>.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {RADII.map(([name, px, label]) => (
              <div key={name as string} className="flex flex-col">
                <div
                  className="h-[120px] w-full border border-border-primary bg-surface flex items-end justify-start"
                  style={{
                    borderRadius: (name as string) === "full" ? "9999px" : `${px}px`,
                  }}
                >
                  <div className="p-3 opacity-0">.</div>
                </div>
                <span className="mt-3 font-caption text-caption text-text-primary uppercase tracking-[0.08em]">
                  {name}
                </span>
                <span className="font-caption text-tick text-text-tertiary">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CH 05 · SHADOWS ═══════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="05" label="Shadow" />

          <div className="max-w-[620px] mb-14">
            <p className="font-body text-body-lead text-text-secondary">
              Shadows in a flat editorial world are used sparingly — and mostly
              to suggest lift on hover, or to set apart a floating surface.
              Warmth is preserved by tinting the shadow text-primary, not black.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {SHADOWS.map(([name, val]) => (
              <div key={name} className="flex flex-col">
                <div
                  className="h-[120px] w-full rounded-[10px] bg-surface border border-border-secondary"
                  style={{ boxShadow: val }}
                />
                <span className="mt-4 font-caption text-caption text-text-primary uppercase tracking-[0.08em]">
                  shadow-{name}
                </span>
                <span className="font-caption text-tick text-text-tertiary">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CH 06 · MOTION ════════════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="06" label="Motion" />

          <div className="max-w-[620px] mb-14">
            <p className="font-body text-body-lead text-text-secondary">
              Things in the world slow down before they stop, rather than
              symmetrically in and out. Motion is therefore biased to <em className="italic">ease-out</em> curves — movement arriving rather than passing through.
            </p>
          </div>

          <SubsectionHeader n="6.01" title="Easing curves" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOTION_CURVES.map(([name, curve, use]) => (
              <div key={name} className="border border-border-primary rounded-[12px] p-5">
                <Tick className="text-action-primary">{name}</Tick>
                <div className="font-caption text-caption text-text-primary mt-2">{curve}</div>
                <p className="font-body text-body-sm text-text-secondary mt-3 italic">{use}</p>
              </div>
            ))}
          </div>

          <SubsectionHeader n="6.02" title="Durations" />
          <div className="border-t border-border-primary">
            {DURATIONS.map(([d, use]) => (
              <div key={d} className="grid grid-cols-12 gap-4 items-center border-b border-border-secondary py-3">
                <div className="col-span-3">
                  <span className="font-caption text-caption text-text-primary tracking-[0.04em]">{d}</span>
                </div>
                <div className="col-span-9">
                  <span className="font-body text-body-sm text-text-secondary italic">{use}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CH 07 · COMPONENTS ═══════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="cd-page py-24 border-t border-border-primary">
          <SectionNumber n="07" label="Components" />

          <div className="max-w-[620px] mb-20">
            <p className="font-body text-body-lead text-text-secondary">
              Every component is shown in all of its states — default, hover,
              focus, active, and (where applicable) disabled and error — so
              the resting face of each control can be seen against the faces it
              wears in use.
            </p>
          </div>

          <ButtonsBlock />
          <PillsBlock />
          <TicksBlock />
          <LinksBlock />
          <CardsBlock />
          <InputsBlock />
          <CheckboxRadioBlock />
          <ToggleBlock />
          <TabsBlock />
          <AccordionBlock />
          <AlertsBlock />
          <TooltipBlock />
          <DividerBlock />
          <PlateBlock />
          <WordmarkBlock />
          <NavigationBlock />
          <LunarPanelBlock />
          <AudioPlayerBlock />
        </div>
      </section>

      {/* ══ Footer ═══════════════════════════════════════════════════════════ */}
      <footer className="bg-text-primary text-surface">
        <div className="cd-page py-20">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8">
              <div className="mb-8">
                <Wordmark heavy height={32} className="brightness-0 invert" />
              </div>
              <h2 className="font-display text-display-m">
                End of manual.
              </h2>
              <p className="font-body text-body mt-4 text-text-tertiary max-w-[520px]">
                This reference is living. As components settle, patterns
                mature, and exceptions emerge, the document grows with them.
              </p>
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col justify-end gap-2 text-right">
              <Tick className="text-text-tertiary">wooom Design · Vol. I</Tick>
              <Tick className="text-text-tertiary">{new Date().toISOString().slice(0, 10)}</Tick>
              <Tick className="text-text-tertiary">Printed on cream</Tick>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

// ─── TOC row ──────────────────────────────────────────────────────────────────

function TocRow({ n, title, desc, last = false }: { n: string; title: string; desc: string; last?: boolean }) {
  return (
    <a
      href={`#ch${n}`}
      className={clsx(
        "group grid grid-cols-12 gap-6 items-baseline py-4 border-t border-border-primary",
        last && "border-b",
      )}
    >
      <div className="col-span-2 md:col-span-1">
        <span className="font-caption text-caption text-text-primary tracking-[0.1em] uppercase">{n}</span>
      </div>
      <div className="col-span-10 md:col-span-5">
        <span
          className="font-body text-text-primary group-hover:text-action-primary transition-colors"
          style={{ fontSize: "26px", letterSpacing: "-0.01em" }}
        >
          {title}
        </span>
      </div>
      <div className="col-span-12 md:col-span-6">
        <span className="font-body text-text-secondary italic" style={{ fontSize: "16px" }}>
          {desc}
        </span>
      </div>
    </a>
  );
}

// ─── Component blocks ─────────────────────────────────────────────────────────

function StateGrid({
  cols,
  rows,
}: {
  cols: string[];
  rows: Array<{ label: string; cells: React.ReactNode[] }>;
}) {
  return (
    <div
      className="grid gap-x-6 gap-y-4 border border-border-primary rounded-[12px] p-6 bg-surface"
      style={{ gridTemplateColumns: `180px repeat(${cols.length}, minmax(0, 1fr))` }}
    >
      <div />
      {cols.map((c) => (
        <div key={c}>
          <StateLabel>{c}</StateLabel>
        </div>
      ))}
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <div className="flex items-center">
            <StateLabel>{r.label}</StateLabel>
          </div>
          {r.cells.map((cell, i) => (
            <div key={i} className="flex items-center min-h-[48px]">
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ButtonsBlock() {
  const variants: Array<"primary" | "ghost" | "text" | "destructive"> = [
    "primary",
    "ghost",
    "text",
    "destructive",
  ];
  const states: Array<"default" | "hover" | "focus" | "active" | "disabled"> = [
    "default",
    "hover",
    "focus",
    "active",
    "disabled",
  ];

  return (
    <div id="ch07" className="mb-24">
      <SubsectionHeader
        n="7.01"
        title="Buttons"
        intro="Four variants across three sizes. Primary carries the action accent; ghost is the quiet companion; text is the inline link; destructive guards irreversible actions. Hover and focus responses use the natural easing curve."
      />

      {/* Sizes */}
      <div className="mb-8">
        <StateLabel>Sizes — small · medium · large</StateLabel>
        <div className="mt-3 flex flex-wrap items-center gap-3 border border-border-primary rounded-[12px] p-6">
          <Button size="sm">Book a retreat</Button>
          <Button size="md">Book a retreat</Button>
          <Button size="lg">Book a retreat</Button>
          <Button size="md" iconRight={<ArrowGlyph />}>Read more</Button>
          <Button size="md" variant="ghost" iconLeft={<PlusGlyph />}>Add to itinerary</Button>
        </div>
      </div>

      {/* Variants × States matrix */}
      <div className="mb-6">
        <StateLabel>Variants × states</StateLabel>
      </div>
      <StateGrid
        cols={states}
        rows={variants.map((v) => ({
          label: v,
          cells: states.map((s) => (
            <Button key={`${v}-${s}`} variant={v} size="md" forceState={s}>
              Button
            </Button>
          )),
        }))}
      />
    </div>
  );
}

function PillsBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.02"
        title="Pills & Tags"
        intro="Compact type carriers used for categories, timestamps, and quiet signals. Three visual weights."
      />
      <div className="border border-border-primary rounded-[12px] p-6 flex flex-col gap-5">
        <div className="flex items-center gap-3 flex-wrap">
          <StateLabel>Default (outline)</StateLabel>
          <Pill>Chapter · I</Pill>
          <Pill>Forecast</Pill>
          <Pill>Iceland</Pill>
          <Pill className="border-action-primary text-action-primary">7 chapters</Pill>
          <Pill rounded="none">Squared</Pill>
        </div>
        <Rule />
        <div className="flex items-center gap-3 flex-wrap">
          <StateLabel>Fill (solid text-primary)</StateLabel>
          <Pill variant="fill">Editor's pick</Pill>
          <Pill variant="fill">Live now</Pill>
          <Pill variant="fill" rounded="none">Squared</Pill>
        </div>
        <Rule />
        <div className="flex items-center gap-3 flex-wrap">
          <StateLabel>Accent (terracotta)</StateLabel>
          <Pill variant="accent">New</Pill>
          <Pill variant="accent">Live stream</Pill>
          <Pill variant="accent" rounded="none">Squared</Pill>
        </div>
      </div>
    </div>
  );
}

function TicksBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.03"
        title="Ticks"
        intro="Monospace microtype used as eyebrows, meta, and technical annotations. Always uppercase, wide-tracked."
      />
      <div className="border border-border-primary rounded-[12px] p-6 flex flex-col gap-4">
        <Tick>§ Standard tick · 10px JetBrains Mono</Tick>
        <Tick className="text-action-primary">// ACCENT TICK · FOR EYEBROWS</Tick>
        <Tick className="text-text-secondary">— MUTED TICK · FOR TIMESTAMPS</Tick>
        <Tick className="text-text-tertiary">· SUPER-MUTED · FOR TECHNICAL TAGS</Tick>
      </div>
    </div>
  );
}

function LinksBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.04"
        title="Links"
        intro="Underlined by default, underline-offset three, terracotta on hover."
      />
      <div className="border border-border-primary rounded-[12px] p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <StateLabel>In body copy</StateLabel>
          <p className="font-body text-body mt-3 text-text-primary">
            We chose a valley in the east of Iceland — near{" "}
            <Ulink href="#">Fljótsdalshérað</Ulink> — where the light is long and
            the horses gather at dusk. Read more in{" "}
            <Ulink href="#">issue three of the field notes</Ulink>.
          </p>
        </div>
        <div>
          <StateLabel>In isolation</StateLabel>
          <div className="mt-3 flex flex-col gap-3">
            <Ulink href="#">Default link</Ulink>
            <Ulink href="#" className="text-action-primary underline decoration-action-primary">Hover state (forced)</Ulink>
            <Ulink href="#" className="outline-2 outline-text-primary outline-offset-2 outline rounded-[3px]">
              Focus state (forced)
            </Ulink>
            <Ulink href="#" className="opacity-40 pointer-events-none">Disabled</Ulink>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardsBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.05"
        title="Cards"
        intro="Surfaces for grouped content. Four visual weights; interactive variants lift on hover."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <StateLabel>Surface / default</StateLabel>
          <Card className="mt-3">
            <Tick className="text-action-primary">Note</Tick>
            <h5 className="font-body text-h4 text-text-primary mt-2">
              On the discipline of doing less.
            </h5>
            <p className="font-body text-body-sm text-text-secondary mt-3">
              A surface card holds related information in a defined region.
            </p>
          </Card>
        </div>
        <div>
          <StateLabel>Outlined</StateLabel>
          <Card variant="outlined" className="mt-3">
            <Tick>Outlined</Tick>
            <h5 className="font-body text-h4 text-text-primary mt-2">
              The quiet edge.
            </h5>
            <p className="font-body text-body-sm text-text-secondary mt-3">
              A firm text-primary outline when the card must clearly demarcate itself.
            </p>
          </Card>
        </div>
        <div>
          <StateLabel>Ghost</StateLabel>
          <Card variant="ghost" className="mt-3">
            <Tick className="text-text-secondary">Ghost</Tick>
            <h5 className="font-body text-h4 text-text-primary mt-2">
              A softer tray.
            </h5>
            <p className="font-body text-body-sm text-text-secondary mt-3">
              Subtly filled, no border — for nested compositions.
            </p>
          </Card>
        </div>
        <div>
          <StateLabel>Inverse (text-primary)</StateLabel>
          <Card variant="inverse" className="mt-3">
            <Tick className="text-surface">Inverse</Tick>
            <h5 className="font-body text-h4 text-surface mt-2">
              Night dispatch.
            </h5>
            <p className="font-body text-body-sm text-text-tertiary mt-3">
              Use sparingly — a single inverse card draws a long eye.
            </p>
          </Card>
        </div>
      </div>

      {/* Interactive card states */}
      <div className="mt-10">
        <StateLabel>Interactive states (hover, focus)</StateLabel>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card interactive>
            <Tick className="text-text-secondary">Default</Tick>
            <p className="font-body text-body text-text-primary mt-2">
              Hover me, I will lift.
            </p>
          </Card>
          <Card interactive forceState="hover">
            <Tick className="text-action-primary">Hover</Tick>
            <p className="font-body text-body text-text-primary mt-2">
              Forced hover state.
            </p>
          </Card>
          <Card interactive forceState="focus">
            <Tick className="text-action-primary">Focus</Tick>
            <p className="font-body text-body text-text-primary mt-2">
              Focus ring painted.
            </p>
          </Card>
        </div>
      </div>

      {/* Editorial article card demo */}
      <div className="mt-10">
        <StateLabel>Pattern — editorial article card</StateLabel>
        <div className="mt-3">
          <a href="#" className="group block border border-border-primary rounded-[14px] overflow-hidden">
            <Plate src="img-horses.jpg" className="w-full h-[280px]" />
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Tick className="text-action-primary">Field notes</Tick>
                <Tick className="text-text-secondary">·</Tick>
                <Tick className="text-text-secondary">23 April</Tick>
                <Tick className="text-text-secondary">·</Tick>
                <Tick className="text-text-secondary">4 min read</Tick>
              </div>
              <h5
                className="font-body text-text-primary group-hover:text-action-primary transition-colors"
                style={{ fontSize: "30px", lineHeight: 1.1, letterSpacing: "-0.015em" }}
              >
                The horses that measured the morning.
              </h5>
              <p className="font-body text-text-secondary mt-3" style={{ fontSize: "15px", lineHeight: 1.55 }}>
                An account of the herd at the eastern fence, and the particular
                quality of their patience as the light arrived.
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

function InputsBlock() {
  const [val, setVal] = useState("");
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.06"
        title="Form fields"
        intro="Text, textarea, select — each in five states. Errors carry a reddened border and a faint halo."
      />

      {/* Text input */}
      <div className="mb-6">
        <StateLabel>Text — default · hover · focus · error · disabled</StateLabel>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 border border-border-primary rounded-[12px] p-6">
        <div>
          <StateLabel>Default</StateLabel>
          <Input className="mt-2" placeholder="Your name" />
        </div>
        <div>
          <StateLabel>Hover</StateLabel>
          <Input className="mt-2" placeholder="Your name" forceState="hover" />
        </div>
        <div>
          <StateLabel>Focus</StateLabel>
          <Input className="mt-2" placeholder="Your name" forceState="focus" defaultValue="Salka" />
        </div>
        <div>
          <StateLabel>Error</StateLabel>
          <Input className="mt-2" placeholder="Your name" forceState="error" defaultValue="@@@" />
        </div>
        <div>
          <StateLabel>Disabled</StateLabel>
          <Input className="mt-2" placeholder="Your name" forceState="disabled" defaultValue="Not allowed" />
        </div>
      </div>

      {/* Labeled field */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Labeled input with helper</StateLabel>
          <label className="block mt-3 font-body text-caption text-text-primary uppercase tracking-[0.08em] mb-2">
            E-mail address
          </label>
          <Input
            type="email"
            placeholder="you@wooom.is"
            value={val}
            onChange={(e) => setVal(e.target.value)}
          />
          <p className="mt-2 font-body text-body-sm text-text-secondary italic">
            We won't add you to anything you didn't ask for.
          </p>
        </div>

        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Labeled input with error</StateLabel>
          <label className="block mt-3 font-body text-caption text-text-primary uppercase tracking-[0.08em] mb-2">
            Phone
          </label>
          <Input type="tel" defaultValue="+354 ??? ????" error />
          <p className="mt-2 font-caption text-caption text-destructive">// please enter a complete number</p>
        </div>
      </div>

      {/* Textarea */}
      <div className="mt-6">
        <StateLabel>Textarea</StateLabel>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Textarea placeholder="What would a slow morning look like for you?" />
          <Textarea
            placeholder="Disabled textarea"
            forceState="disabled"
            defaultValue="A long light through the window and tea on the stove."
          />
        </div>
      </div>

      {/* Select */}
      <div className="mt-6">
        <StateLabel>Select</StateLabel>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Select defaultValue="ice">
            <option value="ice">Iceland — eastern valley</option>
            <option value="is2">Iceland — south coast</option>
            <option value="gr">Greenland — the fjords</option>
          </Select>
          <Select forceState="focus" defaultValue="ice">
            <option value="ice">Iceland — eastern valley</option>
          </Select>
          <Select forceState="disabled" defaultValue="x">
            <option value="x">Not yet available</option>
          </Select>
        </div>
      </div>
    </div>
  );
}

function CheckboxRadioBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.07"
        title="Checkbox & Radio"
        intro="Selection controls. Ink-filled on active; hairline on rest. Both support keyboard focus rings."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Checkbox</StateLabel>
          <div className="mt-5 flex flex-col gap-4">
            <Checkbox label="Default (unchecked)" />
            <Checkbox label="Hover (forced)" forceState="hover" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Focus (forced)" forceState="focus" />
            <Checkbox label="Disabled" forceState="disabled" />
            <Checkbox label="Disabled + checked" forceState="disabled" defaultChecked />
          </div>
        </div>
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Radio</StateLabel>
          <div className="mt-5 flex flex-col gap-4">
            <Radio label="Iceland — eastern valley" />
            <Radio label="Iceland — south coast" defaultChecked />
            <Radio label="Greenland — the fjords" />
            <Radio label="Focus (forced)" forceState="focus" />
            <Radio label="Disabled" forceState="disabled" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.08"
        title="Toggle"
        intro="Binary control for settings — inline labels on the right."
      />
      <div className="border border-border-primary rounded-[12px] p-6 grid grid-cols-1 md:grid-cols-5 gap-6">
        <div>
          <StateLabel>Off</StateLabel>
          <Toggle className="mt-3" label="Dispatch weekly" />
        </div>
        <div>
          <StateLabel>On</StateLabel>
          <Toggle className="mt-3" label="Dispatch weekly" defaultChecked />
        </div>
        <div>
          <StateLabel>Focus</StateLabel>
          <Toggle className="mt-3" label="Dispatch weekly" forceState="focus" />
        </div>
        <div>
          <StateLabel>Disabled off</StateLabel>
          <Toggle className="mt-3" label="Dispatch weekly" forceState="disabled" />
        </div>
        <div>
          <StateLabel>Disabled on</StateLabel>
          <Toggle className="mt-3" label="Dispatch weekly" forceState="checked" disabled />
        </div>
      </div>
    </div>
  );
}

function TabsBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.09"
        title="Tabs"
        intro="Three visual treatments, same keyboard and interaction model."
      />

      <div className="grid grid-cols-1 gap-8">
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Underline (default)</StateLabel>
          <div className="mt-4">
            <Tabs
              items={[
                { id: "a", label: "Field notes", content: "Dispatches from our valley — weekly." },
                { id: "b", label: "Retreats", content: "Upcoming gatherings and open bookings." },
                { id: "c", label: "Letters", content: "Reader correspondence and responses." },
                { id: "d", label: "Index", content: "A complete listing of every chapter." },
              ]}
            />
          </div>
        </div>
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Pill</StateLabel>
          <div className="mt-4">
            <Tabs
              variant="pill"
              items={[
                { id: "a", label: "All", content: "Showing every item." },
                { id: "b", label: "Retreats", content: "Upcoming gatherings only." },
                { id: "c", label: "Articles", content: "Written dispatches only." },
                { id: "d", label: "Lunar", content: "Lunar observations only." },
              ]}
            />
          </div>
        </div>
        <div className="border border-border-primary rounded-[12px] p-6">
          <StateLabel>Segmented</StateLabel>
          <div className="mt-4">
            <Tabs
              variant="segmented"
              items={[
                { id: "a", label: "List", content: "A simple listing view." },
                { id: "b", label: "Grid", content: "A grid of covers." },
                { id: "c", label: "Map", content: "A map of places." },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function AccordionBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.10"
        title="Accordion"
        intro="Native <details> with a smooth auto-height animation. Opens from the top edge."
      />
      <div className="border border-border-primary rounded-[12px] overflow-hidden">
        {[
          {
            q: "What's included in the week?",
            a: "Lodging in the eastern valley, all meals, two daily sessions, and travel between the airfield and the farm.",
          },
          {
            q: "Is there phone signal?",
            a: "There is, but we ask it be kept to the second hour of the afternoon — the valley works best silent.",
          },
          {
            q: "Do I need to prepare?",
            a: "No. Most of what you've prepared for is what we're asking you to set down.",
          },
        ].map((f, i) => (
          <details key={i} className="group border-b border-border-secondary last:border-b-0">
            <summary className="flex items-center justify-between cursor-pointer py-5 px-6 list-none [&::-webkit-details-marker]:hidden hover:bg-surface-soft transition-colors">
              <span
                className="font-body text-text-primary"
                style={{ fontSize: "20px", letterSpacing: "-0.01em" }}
              >
                {f.q}
              </span>
              <span className="text-text-secondary transition-transform group-open:rotate-45">
                <PlusGlyph />
              </span>
            </summary>
            <div className="px-6 pb-5">
              <p className="font-body text-body text-text-secondary max-w-[640px]">
                {f.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

function AlertsBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.11"
        title="Alerts & Banners"
        intro="Informational surfaces for status, warnings, and confirmations."
      />
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4 border border-border-primary bg-surface rounded-[12px] p-5">
          <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-text-secondary" />
          <div>
            <Tick className="text-text-secondary">Info</Tick>
            <p className="font-body text-body mt-1 text-text-primary">
              Next retreat booking opens <em className="italic">6 May at 09:00 Reykjavík time</em>.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 border border-action-primary bg-surface rounded-[12px] p-5">
          <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-action-primary" />
          <div>
            <Tick className="text-action-primary">Highlight</Tick>
            <p className="font-body text-body mt-1 text-text-primary">
              A new chapter — <Ulink href="#">The patience of horses</Ulink> — is live.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 border border-destructive bg-destructive-bg rounded-[12px] p-5">
          <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-destructive" />
          <div>
            <Tick className="text-destructive">Error</Tick>
            <p className="font-body text-body mt-1 text-text-primary">
              We could not reach the booking server. Please try again in a moment.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 bg-text-primary text-surface rounded-[12px] p-5">
          <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-mark" />
          <div>
            <Tick className="text-mark">Success</Tick>
            <p className="font-body text-body mt-1 text-surface">
              Your booking is held. A letter will arrive within the hour.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TooltipBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.12"
        title="Tooltip"
        intro="Rendered always-visible here for documentation. In use, they appear on hover and focus."
      />
      <div className="border border-border-primary rounded-[12px] p-10 flex flex-wrap items-center justify-around gap-8 bg-surface">
        <TooltipDemo position="top" label="Top" />
        <TooltipDemo position="bottom" label="Bottom" />
        <TooltipDemo position="left" label="Left" />
        <TooltipDemo position="right" label="Right" />
      </div>
    </div>
  );
}

function TooltipDemo({
  position,
  label,
}: {
  position: "top" | "bottom" | "left" | "right";
  label: string;
}) {
  const base = "absolute whitespace-nowrap bg-text-primary text-surface font-body text-caption tracking-[0.06em] uppercase px-2 py-1 rounded-[4px]";
  const arrowBase = "absolute w-2 h-2 bg-text-primary rotate-45";
  const positions = {
    top: { wrapper: "-top-10 left-1/2 -translate-x-1/2", arrow: "-bottom-1 left-1/2 -translate-x-1/2" },
    bottom: { wrapper: "top-full mt-3 left-1/2 -translate-x-1/2", arrow: "-top-1 left-1/2 -translate-x-1/2" },
    left: { wrapper: "top-1/2 -translate-y-1/2 -left-3 -translate-x-full", arrow: "-right-1 top-1/2 -translate-y-1/2" },
    right: { wrapper: "top-1/2 -translate-y-1/2 left-full ml-3", arrow: "-left-1 top-1/2 -translate-y-1/2" },
  } as const;

  return (
    <div className="relative inline-block">
      <div className="w-[120px] h-[40px] border border-border-primary rounded-[8px] flex items-center justify-center">
        <span className="font-body text-caption tracking-[0.08em] uppercase text-text-secondary">{label}</span>
      </div>
      <div className={clsx(base, positions[position].wrapper)}>
        A brief thought
        <span className={clsx(arrowBase, positions[position].arrow)} />
      </div>
    </div>
  );
}

function DividerBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.13"
        title="Dividers (Rule)"
        intro="Hairline separators. Thin for nested content, default elsewhere, thick for visual chapter breaks."
      />
      <div className="border border-border-primary rounded-[12px] p-6 space-y-8">
        <div>
          <StateLabel>Thin</StateLabel>
          <Rule variant="thin" className="mt-3" />
        </div>
        <div>
          <StateLabel>Default</StateLabel>
          <Rule className="mt-3" />
        </div>
        <div>
          <StateLabel>Thick</StateLabel>
          <Rule variant="thick" className="mt-3 !bg-text-primary" />
        </div>
      </div>
    </div>
  );
}

function PlateBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.14"
        title="Plate (image container)"
        intro="The primary image surface. Supports grayscale, four radii, and an optional hero overlay gradient."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <StateLabel>Default</StateLabel>
          <Plate src="img-horses.jpg" className="mt-3 w-full h-[200px]" />
        </div>
        <div>
          <StateLabel>Grayscale</StateLabel>
          <Plate src="img-fireplace.jpg" bw className="mt-3 w-full h-[200px]" />
        </div>
        <div>
          <StateLabel>Hero overlay + radius lg</StateLabel>
          <Plate src="img-mountains.jpg" variant="hero" rounded="lg" className="mt-3 w-full h-[200px]">
            <div className="absolute bottom-4 left-4 right-4">
              <Tick className="text-surface">Dispatch · North</Tick>
              <h6
                className="font-body text-surface mt-1"
                style={{ fontSize: "20px", lineHeight: 1.1, letterSpacing: "-0.01em" }}
              >
                A morning without ceremony.
              </h6>
            </div>
          </Plate>
        </div>
      </div>
    </div>
  );
}

function WordmarkBlock() {
  return (
    <div className="mb-24">
      <SubsectionHeader
        n="7.15"
        title="Wordmark"
        intro="The wooom logotype. Two weights — regular for light-on-light use, heavy for light-on-dark."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-border-primary rounded-[12px] p-10 flex flex-col items-center justify-center gap-3 bg-surface">
          <Wordmark height={40} />
          <StateLabel>Regular · on cream</StateLabel>
        </div>
        <div className="border border-border-primary rounded-[12px] p-10 flex flex-col items-center justify-center gap-3 bg-text-primary">
          <Wordmark heavy height={40} className="brightness-0 invert" />
          <span className="font-caption text-tick tracking-[0.14em] uppercase text-text-tertiary">Heavy · on text-primary</span>
        </div>
        <div className="border border-border-primary rounded-[12px] p-10 flex flex-col items-center justify-center gap-4">
          <Wordmark height={20} />
          <Wordmark height={32} />
          <Wordmark height={48} />
          <StateLabel>Regular · sizes 20/32/48</StateLabel>
        </div>
      </div>
    </div>
  );
}

function NavigationBlock() {
  return (
    <div className="mb-12">
      <SubsectionHeader
        n="7.16"
        title="Top navigation"
        intro="The editorial nav bar that materialises once the reader has scrolled past the masthead. Frosted, hairline-bottom."
      />
      <div className="border border-border-primary rounded-[12px] overflow-hidden">
        <div className="bg-surface-glass backdrop-blur-[8px] border-b border-border-primary">
          <div className="max-w-[1440px] mx-auto px-6 h-12 flex items-center justify-between">
            <Wordmark height={22} />
            <div className="flex items-center gap-6">
              <Tick className="text-text-secondary hover:text-text-primary cursor-pointer">Field notes</Tick>
              <Tick className="text-text-secondary hover:text-text-primary cursor-pointer">Retreats</Tick>
              <Tick className="text-text-secondary hover:text-text-primary cursor-pointer">Letters</Tick>
              <Button size="sm" variant="ghost">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="p-6 bg-surface">
          <Tick className="text-text-secondary">Scroll past 320px to trigger reveal — spring 0.45s</Tick>
        </div>
      </div>
    </div>
  );
}

// ─── Lunar panel ───────────────────────────────────────────────────────────────
// Full editorial section preserved here for later re-use (formerly on the home
// page). Pairs an editorial intro column with the LunarWide widget.

// ─── Audio player ──────────────────────────────────────────────────────────────
// Compact audio widget originally placed in the article right rail. Preserved
// here for re-use when audio narration returns to the editorial flow.

function AudioPlayerBlock() {
  return (
    <div className="mb-12">
      <SubsectionHeader
        n="7.18"
        title="Audio player (article)"
        intro="Compact narration widget for long-form articles. Dark surface, rust play button, hairline progress strip. Originally placed in the article right rail; preserved here for re-use when audio narration returns to the editorial flow."
      />
      <div className="border border-border-primary rounded-[12px] overflow-hidden bg-surface">
        <div className="p-8">
          <div className="max-w-[341px]">
            <div className="p-5 bg-text-primary text-surface">
              <Tick as="div" className="mb-3 text-text-tertiary">
                Audio
              </Tick>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Play audio"
                  className="w-11 h-11 rounded-full bg-action-primary text-surface flex items-center justify-center text-body-lead"
                >
                  ▶
                </button>
                <div className="flex-1">
                  <div className="text-body-sm font-medium">Narrated · 42 min</div>
                  <Tick as="div" className="mt-0.5 text-text-tertiary">
                    by the author
                  </Tick>
                </div>
              </div>
              <Tick as="div" className="mt-4 text-text-tertiary">
                00:00 ───────────── 42:10
              </Tick>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LunarPanelBlock() {
  const today = LUNAR_TODAY;
  const strip = LUNAR_14_STRIP;

  return (
    <div className="mb-12">
      <SubsectionHeader
        n="7.17"
        title="Lunar panel (full editorial)"
        intro="A glanceable read-out of the moon's place in the cycle: phase, age, rise / set, and a 14-day strip. Originally a full-width editorial section on the home page; preserved here for re-use in retreat, ritual, or natural-rhythm contexts."
      />
      <div className="border border-border-primary rounded-[12px] overflow-hidden bg-surface">
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="col-span-12 md:col-span-4">
              <Tick className="text-action-primary">{NEWS_META.lunarEyebrow}</Tick>
              <h2 className="mt-4 font-heading text-h1 font-medium whitespace-pre-line">
                {NEWS_META.lunarH2}
              </h2>
              <p className="mt-5 text-text-secondary text-body">
                {NEWS_META.lunarDek}
              </p>
              <Ulink
                href="#"
                className="font-caption text-action uppercase text-action-primary mt-6 inline-block"
              >
                {NEWS_META.lunarCta}
              </Ulink>
            </div>
            <div className="col-span-12 md:col-span-8">
              {/* LunarWide widget */}
              <div className="border border-border-primary bg-surface rounded-[20px] overflow-hidden">
                {/* header */}
                <div className="flex justify-between items-center px-[18px] py-3 border-b border-border-primary bg-text-primary text-surface">
                  <Tick>{today.label}</Tick>
                  <Tick style={{ opacity: 0.7 }}>{today.coords}</Tick>
                </div>

                {/* top row: big moon · today info · rise/set */}
                <div
                  className="grid border-b border-border-primary"
                  style={{ gridTemplateColumns: "220px 1fr 260px" }}
                >
                  <div className="p-7 flex items-center justify-center border-r border-border-primary">
                    <MoonGlyph phase={today.phase} size={170} />
                  </div>
                  <div className="px-8 py-7 flex flex-col justify-center border-r border-border-primary">
                    <Tick className="text-action-primary">
                      Today · {today.age} after new moon
                    </Tick>
                    <div className="mt-3 font-heading text-h2 font-medium">
                      {today.name}
                    </div>
                    <div className="flex items-baseline gap-4 mt-[18px]">
                      <div
                        className="font-display text-display-m font-medium text-action-primary"
                        style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
                      >
                        {today.illum}
                      </div>
                      <Tick className="text-text-secondary">illuminated</Tick>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="px-5 py-3.5 border-b border-border-primary flex justify-between items-baseline">
                      <Tick className="text-text-secondary">Moonrise</Tick>
                      <span className="font-body text-body-lead font-medium">
                        {today.rise}
                      </span>
                    </div>
                    <div className="px-5 py-3.5 border-b border-border-primary flex justify-between items-baseline">
                      <Tick className="text-text-secondary">Moonset</Tick>
                      <span className="font-body text-body-lead font-medium">
                        {today.set}
                      </span>
                    </div>
                    <div className="px-5 py-3.5 flex justify-between items-baseline">
                      <Tick className="text-text-secondary">Next full</Tick>
                      <span className="font-body text-body-lead font-medium">
                        {today.nextFull}{" "}
                        <Tick className="text-text-secondary ml-1.5">
                          {today.nextFullDays}
                        </Tick>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 14-day strip */}
                <div className="px-7 py-[22px]">
                  <div className="flex items-center justify-between mb-4">
                    <Tick className="text-text-secondary">
                      {NEWS_META.lunarStripLabel}
                    </Tick>
                    <Tick className="text-text-secondary">
                      {NEWS_META.lunarFullMoonLabel}
                    </Tick>
                  </div>
                  <div
                    className="grid gap-2"
                    style={{ gridTemplateColumns: "repeat(14, 1fr)" }}
                  >
                    {strip.map((s) => (
                      <div key={`${s.date}-${s.d}`} className="text-center">
                        <div
                          className="mx-auto inline-block p-[3px]"
                          style={{
                            border: s.today
                              ? "1.5px solid var(--action-primary)"
                              : "1px solid transparent",
                          }}
                        >
                          <MoonGlyph phase={s.phase} size={44} />
                        </div>
                        <Tick
                          as="div"
                          className="mt-2"
                          style={{
                            color: s.today
                              ? "var(--action-primary)"
                              : "var(--text-secondary)",
                          }}
                        >
                          {s.date} {s.d}
                        </Tick>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
