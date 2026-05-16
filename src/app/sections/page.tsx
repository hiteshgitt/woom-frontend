"use client";

import { useState, type ReactNode } from "react";
import { clsx } from "clsx";
import { SiteNav } from "@/components/cd/SiteNav";
import { EyebrowNav } from "@/components/cd/EyebrowNav";
import { IndexHeader } from "@/components/cd/IndexHeader";
import { FilterBar } from "@/components/cd/FilterBar";
import { Pagination } from "@/components/cd/Pagination";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Pill } from "@/components/cd/Pill";
import { BlogCard } from "@/components/cd/BlogCard";
import { RankedColumn } from "@/components/cd/RankedColumn";
import { Colophon } from "@/components/cd/Colophon";
import { CategoryMasthead } from "@/components/cd/CategoryMasthead";
import { FeaturedPost } from "@/components/cd/FeaturedPost";
import { OtherCategories } from "@/components/cd/OtherCategories";
import { Almanac } from "@/components/cd/Almanac";
import { PullQuote } from "@/components/cd/PullQuote";
import { Newsletter } from "@/components/cd/Newsletter";
import { ArticleLeftRail } from "@/components/cd/ArticleLeftRail";
import { ArticleImage } from "@/components/cd/ArticleImage";
import { CalloutQuote } from "@/components/cd/CalloutQuote";
import { FootnoteRef, FootnoteList } from "@/components/cd/Footnote";
import { LunarPanel } from "@/components/cd/LunarPanel";
import { LunarMasthead } from "@/components/cd/LunarMasthead";
import { AudioPlayer } from "@/components/cd/AudioPlayer";
import { AdSlot } from "@/components/cd/AdSlot";
import { EventCard } from "@/components/cd/EventCard";
import { EventStrip } from "@/components/cd/EventStrip";
import { EVENTS, formatIsk } from "@/content/events";
import { useT } from "@/lib/i18n";
import {
  NEWS_CHAPTERS,
  NEWS_META,
  LUNAR_TODAY,
  LUNAR_14_STRIP,
} from "@/content/news";
import { FEATURED_ARTICLE } from "@/content/articles";
import {
  CATEGORIES,
  CATEGORY_BLURBS,
} from "@/content/categories";

// ─── Page chrome ─────────────────────────────────────────────────────────────

export default function SectionsPage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-surface pt-12">
        <Masthead />
        <Contents />
        <Section01_SiteNav />
        <Section02_LargeBlogCard />
        <Section03_SmallBlogCard />
        <Section04_MostReadCard />
        <Section05_Footer />
        <Section06_CategoryTitle />
        <Section07_CategoryQuote />
        <Section08_NewsletterSignup />
        <Section09_ArticleLeftRail />
        <Section10_ImageWithCaption />
        <Section11_CalloutQuote />
        <Section12_Footnote />
        <Section13_EyebrowNav />
        <Section14_IndexHeader />
        <Section15_FilterBar />
        <Section16_Pagination />
        <Section17_LunarPanel />
        <Section18_AudioPlayer />
        <Section19_AdSlot />
        <Section20_EventCard />
        <Section21_EventStrip />
        <Section22_FeaturedPost />
        <Section23_OtherCategories />
        <Section24_Almanac />
        <PageFoot />
      </main>
    </>
  );
}

// ─── Layout primitives (mirroring /design-system) ───────────────────────────

function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-16 grid grid-cols-12 gap-6 items-end">
      <div className="col-span-7">
        <div className="font-display text-display-2xl text-text-primary">
          {n}
        </div>
      </div>
      <div className="col-span-5 pb-6">
        <Tick className="block text-text-secondary mb-3">Section {n}</Tick>
        <h2 className="font-display text-h1 text-text-primary">{label}</h2>
      </div>
    </div>
  );
}

/**
 * A framed preview area for a composed section. Uses `contain: paint` to create
 * a containing block so any `position: fixed` descendant (e.g. SiteNav) pins to
 * the stage's edges rather than the viewport — the section can be inspected in
 * isolation without floating across the page.
 *
 * `padded` defaults to true; pass false for sections that supply their own
 * full-bleed padding (mastheads, newsletter bands, footers).
 */
function Stage({
  children,
  label,
  padded = true,
  minH = 80,
}: {
  children: ReactNode;
  label?: string;
  padded?: boolean;
  minH?: number;
}) {
  return (
    <div className="my-10">
      {label && (
        <div className="flex items-center gap-3 mb-4">
          <Tick className="text-text-tertiary">{label}</Tick>
          <Rule className="flex-1" />
        </div>
      )}
      <div
        className={clsx(
          "relative border border-border-primary rounded-lg bg-surface overflow-hidden",
          padded && "px-8 py-10",
        )}
        style={{ contain: "paint", minHeight: minH }}
      >
        {children}
      </div>
    </div>
  );
}

function Code({ children }: { children: ReactNode }) {
  return (
    <span className="font-caption text-body-sm bg-surface-hover px-1.5 py-0.5 rounded">
      {children}
    </span>
  );
}

function Spec({ rows }: { rows: Array<[string, ReactNode]> }) {
  return (
    <dl className="grid grid-cols-12 gap-x-6 gap-y-8">
      {rows.map(([k, v], i) => (
        <div key={i} className="col-span-12 md:col-span-6 lg:col-span-4">
          <dt className="font-caption text-tick text-text-tertiary mb-2">{k}</dt>
          <dd className="font-body text-body-sm text-text-primary leading-relaxed">
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Standard chapter wrapper — anchor id, padding, SectionNumber, then children. */
function Chapter({
  n,
  label,
  children,
}: {
  n: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={n} className="cd-page pt-32 pb-20">
      <SectionNumber n={n} label={label} />
      {children}
    </section>
  );
}

function ChapterIntro({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-6 mb-8">
      <p className="col-span-12 md:col-span-8 font-body text-body-lead text-text-secondary">
        {children}
      </p>
    </div>
  );
}

/** Subsection header — small numeric eyebrow + h3 title + optional intro. */
function Subsection({
  n,
  title,
  intro,
}: {
  n: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mt-16 mb-8">
      <div className="flex items-baseline gap-4 mb-3">
        <Tick className="text-action-primary">{n}</Tick>
        <Rule className="flex-1 max-w-[160px]" />
      </div>
      <h3 className="font-heading text-h2 font-medium text-text-primary mb-3">
        {title}
      </h3>
      {intro && (
        <p className="font-body text-body-lead text-text-secondary max-w-[620px]">
          {intro}
        </p>
      )}
    </div>
  );
}

// ─── Masthead + TOC ──────────────────────────────────────────────────────────

function Masthead() {
  return (
    <section className="cd-page pt-20 pb-16">
      <div className="grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-8">
          <Tick className="block text-text-secondary mb-6">
            wooom · component library
          </Tick>
          <h1 className="font-display text-display-xl text-text-primary mb-8">
            Sections.
          </h1>
          <p className="font-body text-body-lead text-text-secondary max-w-[640px]">
            Composed page sections — the building blocks above the atomic
            primitives documented in{" "}
            <a
              href="/design-system"
              className="text-text-primary underline underline-offset-4 hover:text-action-primary transition-colors"
            >
              /design-system
            </a>
            . Each entry renders the real component from{" "}
            <Code>src/components/cd/</Code> — edit the file once, every page
            updates.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 md:pb-2 flex md:justify-end gap-3 flex-wrap">
          <Pill>24 of 24</Pill>
          <Pill>v0.8</Pill>
        </div>
      </div>
    </section>
  );
}

const CONTENTS: Array<{ n: string; label: string; status: "Wired" }> = [
  { n: "01", label: "Site nav", status: "Wired" },
  { n: "02", label: "Large blog card", status: "Wired" },
  { n: "03", label: "Small blog card", status: "Wired" },
  { n: "04", label: "Most-read card", status: "Wired" },
  { n: "05", label: "Footer (Colophon)", status: "Wired" },
  { n: "06", label: "Category title section", status: "Wired" },
  { n: "07", label: "Category quote (editor's note)", status: "Wired" },
  { n: "08", label: "Newsletter signup", status: "Wired" },
  { n: "09", label: "Article left rail", status: "Wired" },
  { n: "10", label: "Image with caption", status: "Wired" },
  { n: "11", label: "Article callout quote", status: "Wired" },
  { n: "12", label: "Footnote (inline + reference list)", status: "Wired" },
  { n: "13", label: "Eyebrow nav", status: "Wired" },
  { n: "14", label: "Index header", status: "Wired" },
  { n: "15", label: "Filter bar", status: "Wired" },
  { n: "16", label: "Pagination", status: "Wired" },
  { n: "17", label: "Lunar panel (full editorial)", status: "Wired" },
  { n: "18", label: "Audio player (article)", status: "Wired" },
  { n: "19", label: "Ad slot", status: "Wired" },
  { n: "20", label: "Event card", status: "Wired" },
  { n: "21", label: "Event strip", status: "Wired" },
  { n: "22", label: "Category hero (featured longform)", status: "Wired" },
];

function Contents() {
  return (
    <section className="cd-page py-12 border-t border-border-secondary">
      <Tick className="block text-text-secondary mb-8">Contents</Tick>
      <ol className="grid grid-cols-12 gap-x-6">
        {CONTENTS.map((s) => (
          <li
            key={s.n}
            className="col-span-12 md:col-span-6 flex items-baseline gap-4 py-3 border-b border-border-secondary"
          >
            <span className="font-caption text-caption text-text-tertiary tabular-nums w-8">
              {s.n}
            </span>
            <a
              href={`#${s.n}`}
              className="font-body text-body text-text-primary flex-1 hover:text-action-primary transition-colors"
            >
              {s.label}
            </a>
            <Tick className="text-action-primary">{s.status}</Tick>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ─── Section 01 — Site nav ───────────────────────────────────────────────────

function Section01_SiteNav() {
  return (
    <Chapter n="01" label="Site nav.">
      <ChapterIntro>
        The composed top bar shipped on every page. Rust wordmark and the
        five primary category links (Mind / Body / Spirit / Health /
        Relationship) on the left; language toggle (IS / EN), Login, Signup,
        and an always-visible hamburger on the right. On the homepage the
        wordmark slot is the destination point of a scroll-driven LogoFlip
        animation; subpages render a static wordmark link instead.
      </ChapterIntro>

      <Stage
        label="Default state — subpage variant (as shipped on /article, /retreat, /category)"
        padded={false}
        minH={80}
      >
        <div className="h-[64px]">
          <SiteNav />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<SiteNav />`}</Code>],
          ["Source", <Code key="s">src/components/cd/SiteNav.tsx</Code>],
          ["Built on", <Code key="b">{`<TopNav />`}</Code>],
          [
            "Slots",
            "Left (wordmark + 5 category links); right (lang toggle, Login, Signup, hamburger). EyebrowNav sits 32px above on desktop.",
          ],
          ["Default props", "none — the subpage variant takes no props"],
          [
            "Variants",
            <span key="v">
              Home page accepts <Code>wordmarkSlotRef</Code> (and optionally{" "}
              <Code>revealAt</Code>) so the masthead can fly its wordmark into
              this slot via the scroll-driven LogoFlip animation.
            </span>,
          ],
          [
            "Used on",
            "/, /article/[slug], /retreat/[slug], /category/[slug], /design-system, /sections",
          ],
          [
            "Content",
            <span key="d">
              <Code>NEWS_NAV_ITEMS</Code>, <Code>NEWS_HAMBURGER_ITEMS</Code>{" "}
              and <Code>NEWS_META</Code> in <Code>src/content/news.ts</Code>
            </span>,
          ],
          [
            "Behavior",
            "Always visible. Past ~8px scroll the wrapper translates -32px so the EyebrowNav slides off-screen and the SiteNav lands at top:0.",
          ],
          [
            "Mobile",
            "Wordmark + Signup + hamburger. The 5 categories, lang toggle, and Login button collapse into the hamburger sheet alongside the secondary More group (Events, Retreats). Closes on Escape, backdrop click, or close button.",
          ],
          [
            "Accessibility",
            'Mobile sheet is a labeled dialog (role="dialog", aria-modal="true"). Body scroll is locked while the sheet is open.',
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 02 — Large blog card ────────────────────────────────────────────

function Section02_LargeBlogCard() {
  const c = NEWS_CHAPTERS[0];
  return (
    <Chapter n="02" label="Large blog card.">
      <ChapterIntro>
        The featured card used at the top of an article index. 360px image,
        meta strip (category · date · read time), heading at{" "}
        <Code>text-h3</Code>, and the full excerpt at <Code>text-body</Code>.
        Used in 2-up rows on the home index and category grids.
      </ChapterIntro>

      <Stage label="Default state — size=lg" minH={620}>
        <div className="max-w-[640px] mx-auto">
          <BlogCard
            size="lg"
            href="#"
            image={c.img}
            category={c.cat}
            date={c.date}
            read={c.read}
            title={c.title}
            excerpt={c.excerpt}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<BlogCard size="lg" />`}</Code>],
          ["Source", <Code key="s">src/components/cd/BlogCard.tsx</Code>],
          ["Built on", <Code key="b">{`<Plate />, <Tick />`}</Code>],
          [
            "Props",
            <span key="p">
              <Code>href</Code>, <Code>image</Code>, <Code>category</Code>,{" "}
              <Code>date</Code>, <Code>read</Code>, <Code>title</Code>,{" "}
              <Code>excerpt</Code>, <Code>size?: "md" | "lg"</Code>
            </span>,
          ],
          ["Image", "360px tall via Plate"],
          ["Meta strip", "category · date · read time"],
          ["Typography", "Title text-h3 · excerpt text-body"],
          [
            "Used on",
            "/ index grid (top 2 cards) · /category index grid (top 2 cards)",
          ],
          ["Hover", "Title color shifts to action-primary via group-hover."],
          [
            "Smaller sibling",
            <span key="s">
              <Code>size="md"</Code> — see Section 03.
            </span>,
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 03 — Small blog card ────────────────────────────────────────────

function Section03_SmallBlogCard() {
  const c = NEWS_CHAPTERS[2];
  return (
    <Chapter n="03" label="Small blog card.">
      <ChapterIntro>
        The default card used in 3-up rows below the featured pair. 240px
        image, the same meta strip as the large variant (category · date ·
        read time), heading at <Code>text-h3</Code>, and a shorter excerpt at{" "}
        <Code>text-body-sm</Code>. Smaller image, tighter text, denser grid.
      </ChapterIntro>

      <Stage label="Default state — size=md (default)" minH={500}>
        <div className="max-w-[420px] mx-auto">
          <BlogCard
            href="#"
            image={c.img}
            category={c.cat}
            date={c.date}
            read={c.read}
            title={c.title}
            excerpt={c.excerpt}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<BlogCard />`}</Code>],
          ["Source", <Code key="s">src/components/cd/BlogCard.tsx</Code>],
          ["Built on", <Code key="b">{`<Plate />, <Tick />`}</Code>],
          [
            "Props",
            <span key="p">
              Same as Section 02. <Code>size</Code> defaults to "md".
            </span>,
          ],
          ["Image", "240px tall via Plate"],
          ["Meta strip", "category · date · read time (same as large)"],
          ["Typography", "Title text-h3 · excerpt text-body-sm"],
          [
            "Used on",
            "/ index grid (rows 3+) · /category index grid (rows 3+)",
          ],
          [
            "Difference from Section 02",
            "Smaller image (240 vs 360) and smaller excerpt size. Same meta strip, same prop interface.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 04 — Most-read card (RankedColumn) ──────────────────────────────

function Section04_MostReadCard() {
  const t = useT();
  const popular = [...NEWS_CHAPTERS]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <Chapter n="04" label="Most-read card.">
      <ChapterIntro>
        A ranked column of stories with rank numerals, 4:3 thumbnails, the same
        meta strip as the blog cards (category · date · read time), and a
        title. Currently powering the "Most read" panel in the home hero. The
        same pattern can hold any ranked list — most recent, editor's picks,
        related-by-theme.
      </ChapterIntro>

      <Stage label="Default state — five items" minH={500}>
        <div className="max-w-[560px]">
          <RankedColumn
            title={`${t("home.mostRead")}.`}
            items={popular.map((c) => ({
              id: c.num,
              image: c.img,
              category: c.cat,
              date: c.date,
              title: c.title,
              read: c.read,
            }))}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<RankedColumn />`}</Code>],
          [
            "Source",
            <Code key="s">src/components/cd/RankedColumn.tsx</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>title</Code>, <Code>items: RankedItem[]</Code>
            </span>,
          ],
          [
            "Item shape",
            <span key="i">
              <Code>id, image, category, date, title, read, href?</Code>
            </span>,
          ],
          ["Thumb size", "96 × 72px (4:3)"],
          ["Rank numeral", "text-h3, tabular nums, 40px column"],
          ["Meta strip", "category · date · read time (matches BlogCard)"],
          ["Used on", "/ hero (right column)"],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 05 — Footer (Colophon) ──────────────────────────────────────────

function Section05_Footer() {
  return (
    <Chapter n="05" label="Footer (Colophon).">
      <ChapterIntro>
        The page-foot Colophon. A warm-12 newsletter band on top, then a
        cream 4-col main with Wordmark, Desks, The site, and a live Almanac.
        Closes every editorial route.
      </ChapterIntro>

      <Stage label="The Colophon — full editorial footer" padded={false} minH={520}>
        <Colophon />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<Colophon />`}</Code>],
          ["Source", <Code key="s">src/components/cd/Colophon.tsx</Code>],
          [
            "Props",
            "None. Content (link arrays, newsletter copy, Almanac) is declared inline in the component. Lifts to props if a consumer needs to customize later.",
          ],
          [
            "Used on",
            "/, /category/[slug], /events, /event/[slug], /article/[slug]",
          ],
          [
            "Content source",
            <span key="c2">
              Link arrays and newsletter copy declared inline in{" "}
              <Code>Colophon.tsx</Code>. Today's date and lunar phase pulled
              live from <Code>useToday()</Code> via the <Code>Almanac</Code>
              {" "}component.
            </span>,
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 06 — Category title section ─────────────────────────────────────

function Section06_CategoryTitle() {
  const t = useT();
  const cats = [
    { name: t("nav.mind"), ...CATEGORY_BLURBS.mind },
    { name: t("nav.body"), ...CATEGORY_BLURBS.body },
    { name: t("nav.spirit"), ...CATEGORY_BLURBS.spirit },
    { name: t("nav.health"), ...CATEGORY_BLURBS.health },
    { name: t("nav.relationship"), ...CATEGORY_BLURBS.relationship },
  ];
  return (
    <Chapter n="06" label="Category title section.">
      <ChapterIntro>
        The masthead for a category page — a giant italic category name (Display
        L, rust-accented) on the left, with a tagline and description balanced
        in a column on the right.
      </ChapterIntro>

      <Stage
        label="Five nav categories — Mind, Body, Spirit, Health, Relationship"
        padded={false}
        minH={500}
      >
        {cats.map((cat) => (
          <CategoryMasthead
            key={cat.name}
            name={cat.name}
            tagline={cat.tagline}
            description={cat.description}
          />
        ))}
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<CategoryMasthead />`}</Code>],
          [
            "Source",
            <Code key="s">src/components/cd/CategoryMasthead.tsx</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>name</Code>, <Code>tagline</Code>,{" "}
              <Code>description</Code>
            </span>,
          ],
          [
            "Layout",
            "12-col grid, 8/4 split: heading column left, description column right.",
          ],
          ["H1 size", "text-display-l, italic, action-primary"],
          ["Anatomy", "Giant H1 · tagline · description"],
          ["Used on", "/category/[slug] — once per category page."],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 07 — Category quote (editor's note) ─────────────────────────────

function Section07_CategoryQuote() {
  const cat = CATEGORIES["mind"];
  return (
    <Chapter n="07" label="Category quote.">
      <ChapterIntro>
        The editor's pull-quote on a category page. Sits between the featured
        post and the index grid as a warm-12 band, centered, italic Display H3,
        with a rust attribution tick below.
      </ChapterIntro>

      <Stage
        label="Default state — Mind category pull-quote"
        padded={false}
        minH={280}
      >
        {cat && (
          <PullQuote
            text={cat.pullQuoteText}
            attribution={cat.pullQuoteAttribution}
          />
        )}
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<PullQuote />`}</Code>],
          ["Source", <Code key="s">src/components/cd/PullQuote.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>text</Code>, <Code>attribution</Code>
            </span>,
          ],
          ["Typography", "Quote is text-h3, italic, font-display"],
          ["Layout", "bg-warm-12 band, content centered, max-w 1100px"],
          [
            "Used on",
            "/category/[slug] — between FeaturedPost and the index grid",
          ],
          [
            "Tonal pair",
            "The article callout quote (Section 11) is similar but lives inside article body and uses a left-border treatment.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 08 — Newsletter signup ──────────────────────────────────────────

function Section08_NewsletterSignup() {
  const cat = CATEGORIES["mind"];
  return (
    <Chapter n="08" label="Newsletter signup.">
      <ChapterIntro>
        Email-capture band with eyebrow, H1 heading, input + Subscribe button,
        and a small note below the field. Two variants — a loud dark band (used
        on the home page before the footer) and a quieter light variant (used
        inside article and category pages).
      </ChapterIntro>

      <Stage label="Dark variant — home page" padded={false} minH={320}>
        <Newsletter
          variant="dark"
          eyebrow={NEWS_META.newsletterEyebrow}
          headingLine1={NEWS_META.newsletterH3Line1}
          headingLine2={NEWS_META.newsletterH3Line2}
          placeholder={NEWS_META.newsletterPlaceholder}
          cta={NEWS_META.newsletterCta}
          note={NEWS_META.newsletterNote}
        />
      </Stage>

      <Stage
        label="Light variant — category + article pages (with optional italic accent + body)"
        padded={false}
        minH={360}
      >
        {cat && (
          <Newsletter
            variant="light"
            eyebrow={cat.newsletterEyebrow}
            headingLine1={cat.newsletterHeadingLine1}
            headingLine2={cat.newsletterHeadingAccent}
            headingLine2Italic
            body={cat.newsletterBody}
            placeholder={cat.newsletterPlaceholder}
            cta={cat.newsletterCta}
            note={cat.newsletterNote}
          />
        )}
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<Newsletter />`}</Code>],
          ["Source", <Code key="s">src/components/cd/Newsletter.tsx</Code>],
          [
            "Variant prop",
            <span key="v">
              <Code>variant?: "dark" | "light"</Code> — controls bg + text
              colors. Defaults to "light".
            </span>,
          ],
          [
            "Heading props",
            <span key="h">
              <Code>headingLine1</Code>, <Code>headingLine2?</Code>,{" "}
              <Code>headingLine2Italic?</Code>,{" "}
              <Code>headingSize?: "h1" | "display-m"</Code>
            </span>,
          ],
          [
            "Form props",
            <span key="p">
              <Code>eyebrow</Code>, <Code>body?</Code>, <Code>placeholder</Code>
              , <Code>cta</Code>, <Code>note</Code>
            </span>,
          ],
          [
            "Variant differences",
            "Dark: bg-text-primary, surface text, semi-transparent input borders. Light: surface bg, text-primary copy, border-primary input.",
          ],
          [
            "Used on",
            "/, /article/[slug], /category/[slug] — one block per page",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 09 — Article left rail ──────────────────────────────────────────

function Section09_ArticleLeftRail() {
  return (
    <Chapter n="09" label="Article left rail.">
      <ChapterIntro>
        The sticky sidebar on the left of an article body. Holds the author
        name, a row of share icons (X, Facebook, Pinterest, email), an
        in-article table of contents with the active entry highlighted, and a
        slim Actions block (currently just "Listen"). Narrow column — roughly
        two of twelve grid units.
      </ChapterIntro>

      <Stage label="Default state — fully populated from FEATURED_ARTICLE">
        <div className="max-w-[220px]">
          <ArticleLeftRail
            author={FEATURED_ARTICLE.filedBy}
            toc={FEATURED_ARTICLE.toc}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<ArticleLeftRail />`}</Code>],
          [
            "Source",
            <Code key="s">src/components/cd/ArticleLeftRail.tsx</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>author</Code>, <Code>toc: TocEntry[]</Code>,{" "}
              <Code>activeIndex?</Code>, <Code>actions?: ArticleAction[]</Code>,{" "}
              <Code>stickyTop?</Code>
            </span>,
          ],
          [
            "Defaults",
            <span key="d">
              <Code>activeIndex</Code> defaults to 0;{" "}
              <Code>actions</Code> defaults to a single "♫ Listen · 42m" entry;{" "}
              <Code>stickyTop</Code> defaults to "top-20".
            </span>,
          ],
          [
            "Anatomy",
            "Author label · Author name · Share label · 4 icon links · rule · 'In this piece' · ordered TOC · rule · 'Actions' · button list",
          ],
          ["Used on", "/article/[slug] — once per article"],
          [
            "Accessibility",
            "Share buttons are <a> tags with aria-label per platform; TOC is an <ol> with anchor links to body H3 ids.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 10 — Image with caption ─────────────────────────────────────────

function Section10_ImageWithCaption() {
  return (
    <Chapter n="10" label="Image with caption.">
      <ChapterIntro>
        The standard in-body article image. A full-width <Code>Plate</Code> at
        360px with a <Code>Tick</Code>-styled caption beneath in the secondary
        text tone. Used at every section break in long-form articles; the same
        pattern (at a taller 680px) is also the hero image at the top of an
        article page.
      </ChapterIntro>

      <Stage label="Default state — body block (360px tall)" minH={460}>
        <div className="max-w-[720px] mx-auto">
          <ArticleImage
            src={NEWS_CHAPTERS[0].img}
            caption="Hvalfjörður · September aurora over the fjord"
          />
        </div>
      </Stage>

      <Stage label="Hero variant — with right-aligned meta tick (680px tall)" minH={780}>
        <div className="max-w-[820px] mx-auto">
          <ArticleImage
            src={FEATURED_ARTICLE.heroImage}
            caption={FEATURED_ARTICLE.heroCaption}
            meta={FEATURED_ARTICLE.heroIndex}
            height={680}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<ArticleImage />`}</Code>],
          ["Source", <Code key="s">src/components/cd/ArticleImage.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>src</Code>, <Code>caption</Code>, <Code>meta?</Code>,{" "}
              <Code>height?: number</Code> (defaults to 360),{" "}
              <Code>className?</Code>
            </span>,
          ],
          ["Markup", "<figure> + <Plate> + <figcaption>"],
          [
            "Height variants",
            "360px (body, default) · 680px (article hero); pass any custom value.",
          ],
          [
            "Used on",
            "/article/[slug] — block-level (multiple per article) + hero (one per article)",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 11 — Article callout quote ──────────────────────────────────────

function Section11_CalloutQuote() {
  return (
    <Chapter n="11" label="Article callout quote.">
      <ChapterIntro>
        The in-body pull-quote — a thick rust-accent left border, generous left
        padding, and the quote itself at <Code>text-h2</Code>. Quieter than the
        category-page pull-quote (Section 07), which is full-bleed and centered
        with rules above and below.
      </ChapterIntro>

      <Stage label="Default state — body block" minH={200}>
        <div className="max-w-[720px] mx-auto">
          <CalloutQuote text="You don't have to chase the lights. You have to put yourself somewhere they might find you, and then you have to wait." />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<CalloutQuote />`}</Code>],
          ["Source", <Code key="s">src/components/cd/CalloutQuote.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>text</Code>, <Code>className?</Code>
            </span>,
          ],
          ["Markup", "<blockquote> + <p>"],
          ["Border", "4px left border, action-primary"],
          ["Typography", "text-h2, font-heading, normal weight, no italic"],
          [
            "Used on",
            "/article/[slug] body — interleaved between paragraphs",
          ],
          [
            "Tonal sibling",
            "Section 07 (category pull-quote) is the louder, full-bleed cousin.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 12 — Footnote (inline + reference list) ─────────────────────────

function Section12_Footnote() {
  return (
    <Chapter n="12" label="Footnote.">
      <ChapterIntro>
        Two coordinated pieces — a small rust superscript reference inside body
        copy, and the matching reference list at the end of the article. The
        inline reference is an anchor that jumps to the entry by id, and each
        entry is a list item with the same numeral as a superscript.
      </ChapterIntro>

      <Stage label="Default state — both pieces, two-entry sample" minH={420}>
        <div className="max-w-[720px] mx-auto space-y-10">
          <div>
            <Tick as="div" className="text-text-tertiary mb-3">
              Inline reference (in body copy)
            </Tick>
            <p className="font-body text-body-lead">
              The Kp index — a measure of geomagnetic activity — is the number
              most aurora-chasers track, and a Kp of 3 or higher over Iceland
              gives a reasonable chance of a visible display
              <FootnoteRef n={1} />.
            </p>
          </div>

          <div>
            <Tick as="div" className="text-text-tertiary mb-3">
              Reference list (article footer)
            </Tick>
            <FootnoteList footnotes={FEATURED_ARTICLE.footnotes} />
          </div>
        </div>
      </Stage>

      <Spec
        rows={[
          [
            "Components",
            <span key="c">
              <Code>{`<FootnoteRef />`}</Code> (inline) +{" "}
              <Code>{`<FootnoteList />`}</Code> (reference section)
            </span>,
          ],
          ["Source", <Code key="s">src/components/cd/Footnote.tsx</Code>],
          [
            "Inline ref props",
            <span key="p">
              <Code>n: number</Code> — generates an anchor to{" "}
              <Code>#fn-{`{n}`}</Code>
            </span>,
          ],
          [
            "List props",
            <span key="l">
              <Code>footnotes: FootnoteEntry[]</Code>, <Code>label?</Code>,{" "}
              <Code>withRule?</Code>
            </span>,
          ],
          [
            "Entry shape",
            <span key="e">
              <Code>{`{ n: number, text: string, emText?: string }`}</Code>
            </span>,
          ],
          [
            "Typography (inline)",
            "text-caption, font-caption, font-medium, text-action-primary",
          ],
          [
            "Typography (list)",
            "text-body-sm, text-text-secondary, list-decimal",
          ],
          [
            "Used on",
            "/article/[slug] — inline refs as ProseRun kind 'fn', reference list at the end of <article>",
          ],
          [
            "Accessibility",
            "Refs are <sup><a href='#fn-N'>N</a></sup>; the list items have matching id='fn-N'. Keyboard-navigable.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Page foot ───────────────────────────────────────────────────────────────

function Section13_EyebrowNav() {
  return (
    <Chapter n="13" label="Eyebrow nav.">
      <ChapterIntro>
        The thin top bar above the Site nav. Visible only at the very top of
        the page; slides up as soon as the user starts scrolling. Holds social
        links on the left, contact and advertise on the right. Hidden on
        mobile to keep the top compact.
      </ChapterIntro>

      <Stage label="Default state — visible at scroll = 0" padded={false} minH={48}>
        <EyebrowNav />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<EyebrowNav />`}</Code>],
          ["Source", <Code key="s">src/components/cd/EyebrowNav.tsx</Code>],
          ["Props", "none — content is hardcoded (links + icons)"],
          ["Layout", "32px tall, full-bleed band, bottom border, bg-surface"],
          [
            "Typography",
            <span key="t">
              <Code>text-action-sm</Code> (12px JetBrains Mono uppercase, +0.12em tracking)
            </span>,
          ],
          [
            "Anatomy",
            "Left: Instagram + Facebook (inline SVG icons + label). Right: wooom@wooom.is + Auglýsendur (text only).",
          ],
          [
            "Scroll behavior",
            <span key="b">
              Visible at <Code>scrollY ≤ 8</Code>. Past the threshold, the SiteNav
              wrapper applies <Code>md:-translate-y-8</Code> (a -32px transform)
              and the eyebrow slides off-screen while the main nav lands at top:0.
            </span>,
          ],
          [
            "Mobile",
            <span key="m">
              Hidden via <Code>hidden md:block</Code>. The SiteNav stays at top:0
              and the eyebrow occupies zero space.
            </span>,
          ],
          [
            "Used on",
            "All pages — rendered automatically by SiteNav alongside the main top nav",
          ],
          [
            "Links",
            "Instagram + Facebook currently href='#' (placeholder). Email + Auglýsendur both mailto:wooom@wooom.is (the latter will become a dedicated /advertise page).",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 14 — Index header ───────────────────────────────────────────────

function Section14_IndexHeader() {
  return (
    <Chapter n="14" label="Index header.">
      <ChapterIntro>
        Two-column section header for an article index — eyebrow + big H2 on
        the left, description and optional "View all" link on the right.
        Currently the header at the top of the home page index grid; could be
        reused at the top of any list-style section.
      </ChapterIntro>

      <Stage label="Default state — home page index header">
        <IndexHeader
          eyebrow={NEWS_META.indexEyebrow}
          headingLine1={NEWS_META.indexH2Line1}
          headingLine2={NEWS_META.indexH2Line2}
          description={NEWS_META.indexDek}
          viewAllLabel={NEWS_META.indexViewAll}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<IndexHeader />`}</Code>],
          ["Source", <Code key="s">src/components/cd/IndexHeader.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>eyebrow</Code>, <Code>headingLine1</Code>,{" "}
              <Code>headingLine2?</Code>, <Code>description</Code>,{" "}
              <Code>viewAllLabel?</Code>, <Code>viewAllHref?</Code>
            </span>,
          ],
          ["Layout", "12-col grid, 8/4 split (heading left, description right)"],
          ["Typography", "Eyebrow as Tick · H2 at text-h1 · description text-body-sm"],
          [
            "View all link",
            "Optional. When provided, renders as a small Ulink (action-primary) below the description.",
          ],
          ["Used on", "/ (home page index grid)"],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 15 — Filter bar ─────────────────────────────────────────────────

function Section15_FilterBar() {
  const t = useT();
  const [filter, setFilter] = useState("All");
  const options = ["All", "Spirit", "Relationship", "Body", "Retreats"];
  return (
    <Chapter n="15" label="Filter bar.">
      <ChapterIntro>
        Horizontal chip-button bar for filtering or sorting a list — a row of
        toggle pills on the left, optional status tick on the right, framed by
        top + bottom rules. Controlled component (parent owns the active
        value). Try the chips below — the right-side count updates live.
      </ChapterIntro>

      <Stage label={`Default state — active: ${filter}`} padded minH={80}>
        <FilterBar
          label={t("home.filterPrefix")}
          options={options}
          value={filter}
          onChange={setFilter}
          rightLabel={`${options.length - 1} categories · sorted by date`}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<FilterBar />`}</Code>],
          ["Source", <Code key="s">src/components/cd/FilterBar.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>label</Code>, <Code>options: string[]</Code>,{" "}
              <Code>value</Code>, <Code>onChange</Code>,{" "}
              <Code>rightLabel?</Code>
            </span>,
          ],
          [
            "Behavior",
            "Active chip = bg-text-primary + text-surface. Inactive = transparent bg + text-primary, border-primary.",
          ],
          [
            "Frame",
            "border-t + border-b (border-primary) — sits between the section header and the grid below.",
          ],
          [
            "Reusability",
            "Same shape works for filter (home), sort (category — pending migration), or any chip-toggle list.",
          ],
          ["Used on", "/ (home page index grid)"],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 16 — Pagination ─────────────────────────────────────────────────

function Section16_Pagination() {
  return (
    <Chapter n="16" label="Pagination.">
      <ChapterIntro>
        Pagination row at the bottom of an index — status tick on the left,
        Newer/Older pill buttons on the right. The "Older" pill uses the
        filled variant (the loudest pixel — reading newer→older is the default
        flow). Visual is shared between the home index and the category index.
      </ChapterIntro>

      <Stage label="Default state — no hrefs (static pills)" padded minH={80}>
        <Pagination info={NEWS_META.indexPaginationInfo} />
      </Stage>

      <Stage label="With hrefs — pills wrapped in anchors (category page)" padded minH={80}>
        <Pagination
          info="Showing 1–9 of 47 posts in Mind · archive back to 2023"
          prevHref="#"
          nextHref="#"
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<Pagination />`}</Code>],
          ["Source", <Code key="s">src/components/cd/Pagination.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>info</Code>, <Code>prevLabel?</Code>, <Code>prevHref?</Code>
              , <Code>nextLabel?</Code>, <Code>nextHref?</Code>
            </span>,
          ],
          [
            "Defaults",
            <span key="d">
              <Code>prevLabel</Code> = "← Newer", <Code>nextLabel</Code> ={" "}
              "Older posts →"
            </span>,
          ],
          [
            "Frame",
            "border-t only (border-primary) — sits below the article grid.",
          ],
          [
            "Used on",
            "/ (home index grid) · /category/[slug] (category grid)",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 17 — Lunar panel ────────────────────────────────────────────────

function Section17_LunarPanel() {
  return (
    <Chapter n="17" label="Lunar panel.">
      <ChapterIntro>
        Two siblings, one read-out. The full editorial band shown here pairs
        an editorial column with the LunarWide widget (today's phase, big
        moon, rise / set / next-full stack, and a 14-day strip). For a
        narrow-rail variant see <Code>17.1 — Masthead panel</Code> below.
        Both are parked for re-use when a lunar read-out returns to an
        editorial surface.
      </ChapterIntro>

      <Stage label="Default state — full editorial section" padded minH={500}>
        <LunarPanel
          eyebrow={NEWS_META.lunarEyebrow}
          heading={NEWS_META.lunarH2}
          body={NEWS_META.lunarDek}
          ctaLabel={NEWS_META.lunarCta}
          today={LUNAR_TODAY}
          strip={LUNAR_14_STRIP}
          stripLabel={NEWS_META.lunarStripLabel}
          fullMoonLabel={NEWS_META.lunarFullMoonLabel}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<LunarPanel />`}</Code>],
          ["Source", <Code key="s">src/components/cd/LunarPanel.tsx</Code>],
          [
            "Built on",
            <Code key="b">{`<MoonGlyph />`}</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>eyebrow</Code>, <Code>heading</Code>, <Code>body</Code>,{" "}
              <Code>ctaLabel</Code>, <Code>ctaHref?</Code>, <Code>today</Code>
              , <Code>strip</Code>, <Code>stripLabel</Code>,{" "}
              <Code>fullMoonLabel</Code>
            </span>,
          ],
          [
            "today",
            "Shape: { label, coords, phase (0–1), age, name, illum, rise, set, nextFull, nextFullDays }",
          ],
          [
            "strip",
            "Array of 14 days, each { d, date, phase, today? }. Exactly one should be marked today: true.",
          ],
          [
            "Layout",
            "12-col grid; editorial column 4/12 on md+, widget 8/12. Stacks vertically below md.",
          ],
          [
            "Used on",
            "/sections (demo). Designed for re-use in retreat / ritual / natural-rhythm contexts.",
          ],
          [
            "Content source",
            <span key="d">
              <Code>LUNAR_TODAY</Code>, <Code>LUNAR_14_STRIP</Code>, and the{" "}
              <Code>lunar*</Code> fields of <Code>NEWS_META</Code> in{" "}
              <Code>src/content/news.ts</Code>.
            </span>,
          ],
        ]}
      />

      <Subsection
        n="17.1"
        title="Masthead panel (compact)."
        intro="A compact sibling of the editorial panel. Designed for a masthead right-slot or narrow rail: 92px moon glyph, inline today status, and a 14-day strip. Originally lived in the home-page masthead; parked here for re-use when a small lunar read-out returns to an editorial surface."
      />

      <Stage label="Default state — compact widget" padded minH={320}>
        <div className="max-w-[440px]">
          <LunarMasthead
            today={LUNAR_TODAY}
            strip={LUNAR_14_STRIP}
            stripLabel={NEWS_META.lunarStripLabel}
            fullMoonLabel={NEWS_META.lunarFullMoonLabel}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<LunarMasthead />`}</Code>],
          ["Source", <Code key="s">src/components/cd/LunarMasthead.tsx</Code>],
          ["Built on", <Code key="b">{`<MoonGlyph />`}</Code>],
          [
            "Props",
            <span key="p">
              <Code>today</Code>, <Code>strip</Code>, <Code>stripLabel</Code>,{" "}
              <Code>fullMoonLabel</Code>
            </span>,
          ],
          [
            "today",
            "Shape: { phase (0–1), name, illum, age }. Smaller than the full panel's today (no rise/set/nextFull).",
          ],
          [
            "Sizing",
            "Self-contained card; fits inside any container ≤ ~440px wide. Strip wraps gracefully via grid-cols-14.",
          ],
          [
            "Live data",
            "Pure component — parent feeds today/strip. Pair with the useToday() hook + lunar math from src/lib/lunar.ts for a live read-out.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 18 — Audio player ───────────────────────────────────────────────

function Section18_AudioPlayer() {
  return (
    <Chapter n="18" label="Audio player.">
      <ChapterIntro>
        Compact narration widget for long-form articles. Dark surface, rust
        play button, hairline progress strip. Fits within a 341px max width —
        sized for the article right rail. Preserved here for re-use when
        audio narration returns to the editorial flow.
      </ChapterIntro>

      <Stage label="Default state — narrated longform" padded minH={200}>
        <AudioPlayer
          title="Narrated · 42 min"
          byline="by the author"
          timeEnd="42:10"
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<AudioPlayer />`}</Code>],
          ["Source", <Code key="s">src/components/cd/AudioPlayer.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>title</Code>, <Code>byline</Code>, <Code>timeEnd</Code>,{" "}
              <Code>eyebrow?</Code>, <Code>timeStart?</Code>,{" "}
              <Code>onPlay?</Code>
            </span>,
          ],
          [
            "Defaults",
            <span key="d">
              <Code>eyebrow</Code> = "Audio", <Code>timeStart</Code> = "00:00".
            </span>,
          ],
          [
            "Surface",
            "Dark fill (bg-text-primary) with surface text; rust play button at action-primary.",
          ],
          [
            "Sizing",
            "max-w-[341px] — drops into a narrow rail. p-5 internal padding.",
          ],
          [
            "Used on",
            "/sections (demo). Wire onPlay to your audio source when re-introducing narration.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 19 — Ad slot ────────────────────────────────────────────────────

function Section19_AdSlot() {
  return (
    <Chapter n="19" label="Ad slot.">
      <ChapterIntro>
        On-page placeholder for an ad unit. Renders a dashed-border box at the
        unit's exact pixel dimensions with an "Advertisement" eyebrow and an
        interior dimension label. The wooom ad spec lists six supported sizes
        (310 × 400, 300 × 250, 1018 × 360, 980 × 100, 1360 × 180, 300 × 600);
        the component accepts arbitrary width / height so new units don't
        require a code change.
      </ChapterIntro>

      <Stage label="Default state — 310 × 400 (article right rail, top)" padded minH={460}>
        <AdSlot width={310} height={400} />
      </Stage>

      <Stage label="Compact unit — 300 × 250 (article right rail, mid)" padded minH={310}>
        <AdSlot width={300} height={250} />
      </Stage>

      <Stage label="Wide unit — 1018 × 360 (in-grid billboard)" padded minH={420}>
        <AdSlot width={1018} height={360} />
      </Stage>

      <Stage label="Top banner — 980 × 100 (above masthead / leaderboard)" padded minH={160}>
        <AdSlot width={980} height={100} />
      </Stage>

      <Stage label="Full-width banner — 1360 × 180" padded minH={240}>
        <AdSlot width={1360} height={180} />
      </Stage>

      <Stage label="Skyscraper — 300 × 600" padded minH={660}>
        <AdSlot width={300} height={600} />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<AdSlot />`}</Code>],
          ["Source", <Code key="s">src/components/cd/AdSlot.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>width</Code>, <Code>height</Code> (required);{" "}
              <Code>label?</Code>, <Code>eyebrow?</Code>,{" "}
              <Code>className?</Code>
            </span>,
          ],
          [
            "Supported sizes",
            "310×400 · 300×250 · 1018×360 · 980×100 · 1360×180 · 300×600",
          ],
          [
            "Treatment",
            "Eyebrow tick (\"Advertisement\") above; dashed border-text-primary/30 frame on bg-surface-soft; interior tick label shows the dimensions.",
          ],
          [
            "Used on",
            <span key="u">
              <Code>/article/[slug]</Code> right rail (3 units stacked);{" "}
              <Code>/</Code> homepage 3-up grid (trailing cell).
            </span>,
          ],
          [
            "Notes",
            "Renders at exact pixel dimensions — the wrapper is block-level so callers can place via grid / flex without the box stretching.",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 20 — Event card ─────────────────────────────────────────────────

function Section20_EventCard() {
  const sample = EVENTS[0];
  const paidSample = EVENTS.find((e) => e.priceIsk !== undefined) ?? EVENTS[1];
  return (
    <Chapter n="20" label="Event card.">
      <ChapterIntro>
        Card for a single advertised event (yoga class, walk, meetup, retreat,
        workshop, ceremony). Layout mirrors <Code>{`<BlogCard />`}</Code>:
        image on top, meta strip (type · time, with optional price), title,
        and a location tick. Clicking opens the event detail page at{" "}
        <Code>/event/[slug]</Code>.
      </ChapterIntro>

      <Stage label="Default — free event" minH={460}>
        <div className="max-w-[320px]">
          <EventCard
            href={`/event/${sample.slug}`}
            image={sample.image}
            title={sample.title}
            type={sample.type}
            timeLabel={sample.timeLabel}
            location={sample.location}
          />
        </div>
      </Stage>

      <Stage label="With price — paid event" minH={460}>
        <div className="max-w-[320px]">
          <EventCard
            href={`/event/${paidSample.slug}`}
            image={paidSample.image}
            title={paidSample.title}
            type={paidSample.type}
            timeLabel={paidSample.timeLabel}
            location={paidSample.location}
            priceLabel={paidSample.priceIsk ? formatIsk(paidSample.priceIsk) : undefined}
          />
        </div>
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<EventCard />`}</Code>],
          ["Source", <Code key="s">src/components/cd/EventCard.tsx</Code>],
          [
            "Built on",
            <span key="b">
              <Code>{`<Plate />`}</Code>, <Code>{`<Tick />`}</Code>
            </span>,
          ],
          [
            "Props",
            <span key="p">
              <Code>href</Code>, <Code>image</Code>, <Code>title</Code>,{" "}
              <Code>type</Code>, <Code>timeLabel</Code>,{" "}
              <Code>location</Code>; <Code>priceLabel?</Code>
            </span>,
          ],
          [
            "Image",
            "240px tall, full-width within the card. Rounded 8px (Plate default).",
          ],
          [
            "Meta strip",
            "Type (rust action-primary) · time (secondary). Optional price chip joins on the right when priceLabel is set.",
          ],
          [
            "Used on",
            <span key="u">
              <Code>/sections</Code> (demo), <Code>/events</Code> index grid,{" "}
              inside <Code>{`<EventStrip />`}</Code> on any page.
            </span>,
          ],
          [
            "Content source",
            <span key="d">
              <Code>EVENTS</Code> and <Code>WooomEvent</Code> type in{" "}
              <Code>src/content/events.ts</Code>. The controlled vocabulary
              for <Code>type</Code> lives in <Code>EVENT_TYPES</Code>.
            </span>,
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 21 — Event strip ────────────────────────────────────────────────

function Section21_EventStrip() {
  const items = EVENTS.map((e) => ({
    href: `/event/${e.slug}`,
    image: e.image,
    title: e.title,
    type: e.type,
    timeLabel: e.timeLabel,
    location: e.location,
    priceLabel: e.priceIsk === undefined ? undefined : formatIsk(e.priceIsk),
  }));

  return (
    <Chapter n="21" label="Event strip.">
      <ChapterIntro>
        Horizontal section that surfaces a row of upcoming events. Section
        header carries the title plus a "See all" link; the prev / next
        controls scroll the strip by one card width. Cards snap to the start
        edge for natural alignment. Use this anywhere events should be
        surfaced editorially — home page, article tail, category index.
      </ChapterIntro>

      <Stage label="Default state — eight events, paid + free mixed" padded minH={520}>
        <EventStrip
          title="Coming up."
          eyebrow="Events · this month"
          seeAllHref="/events"
          items={items}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<EventStrip />`}</Code>],
          ["Source", <Code key="s">src/components/cd/EventStrip.tsx</Code>],
          [
            "Renders",
            <span key="r">
              <Code>{`<EventCard />`}</Code> for each entry in{" "}
              <Code>items</Code>.
            </span>,
          ],
          [
            "Props",
            <span key="p">
              <Code>title</Code>, <Code>items</Code>;{" "}
              <Code>eyebrow?</Code>, <Code>seeAllHref?</Code>,{" "}
              <Code>seeAllLabel?</Code>, <Code>cardWidth?</Code>
            </span>,
          ],
          ["Default cardWidth", "320px — fits 3–4 cards per row at standard editorial widths."],
          [
            "Scroll",
            "Native horizontal overflow with CSS scroll-snap. Arrows call scrollBy ±(cardWidth + 24px gap) with smooth behavior.",
          ],
          [
            "Used on",
            <span key="u">
              <Code>/sections</Code> (demo). Designed for re-use on the home
              page and any editorial surface that should surface events.
            </span>,
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Section 22 — Category hero (featured longform) ──────────────────────────

function Section22_FeaturedPost() {
  const cat = CATEGORIES["mind"];
  if (!cat) return null;
  const post = cat.posts[0];
  return (
    <Chapter n="22" label="Category hero (featured longform).">
      <ChapterIntro>
        The editor's pick — featured longform — that opens every category page.
        12-col grid with a 7/5 split: hero plate on the left with an italic
        pull-quote overlay; meta strip, big H2, and excerpt on the right.
      </ChapterIntro>

      <Stage
        label="Default state — Mind featured post (cat.posts[0])"
        padded={false}
        minH={600}
      >
        <FeaturedPost
          href="/article/northern-lights-in-september"
          image={post.image}
          category={cat.name}
          title={post.title}
          excerpt={post.excerpt}
          quote={cat.featuredQuote}
          readTime={post.read}
          date={post.date}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<FeaturedPost />`}</Code>],
          [
            "Source",
            <Code key="s">src/components/cd/FeaturedPost.tsx</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>href</Code>, <Code>image</Code>, <Code>category</Code>,{" "}
              <Code>title</Code>, <Code>excerpt</Code>, <Code>quote</Code>,{" "}
              <Code>readTime</Code>, <Code>date</Code>
            </span>,
          ],
          [
            "Layout",
            "12-col grid, 7/5 split: 520px hero plate left, text column right.",
          ],
          ["H2 size", "text-display-m, font-medium; hover → action-primary"],
          [
            "Anatomy",
            "Plate (image + italic pull-quote overlay) · meta strip · H2 · excerpt",
          ],
          [
            "Used on",
            <span key="u">
              <Code>/category/[slug]</Code> — once per category page, as the
              editor's pick above the post grid.
            </span>,
          ],
        ]}
      />
    </Chapter>
  );
}

function Section23_OtherCategories() {
  const cat = CATEGORIES["mind"];
  if (!cat) return null;
  return (
    <Chapter n="23" label="Browse the other desks.">
      <ChapterIntro>
        Cross-link band at the bottom of a category page. Full-bleed dark
        surface with an eyebrow + italic-accent H1 on the left, supporting
        copy on the right, and a 3-up grid of numbered link cards each carrying
        a local-language tick, the English name, an arrow, and a short
        description.
      </ChapterIntro>

      <Stage
        label="Default state — Mind category, links to the other five"
        padded={false}
        minH={520}
      >
        <OtherCategories
          eyebrow="KEEP READING"
          headingPrefix="Browse the other "
          headingAccent="desks"
          subtext="Five categories, one northern perspective. If this page spoke to you, a few others likely will too."
          items={[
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
          ]}
        />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<OtherCategories />`}</Code>],
          [
            "Source",
            <Code key="s">src/components/cd/OtherCategories.tsx</Code>,
          ],
          [
            "Props",
            <span key="p">
              <Code>eyebrow</Code>, <Code>headingPrefix</Code>,{" "}
              <Code>headingAccent</Code>, <Code>subtext</Code>,{" "}
              <Code>items</Code>
            </span>,
          ],
          [
            "Layout",
            "py-24 bg-text-primary band; 12-col 8/4 header split; 3-up card grid",
          ],
          [
            "Item anatomy",
            "Numbered eyebrow (NN · LOCAL) · H2 English name + rust arrow · short description.",
          ],
          [
            "Used on",
            "Currently preserved here only. Previously sat between the category grid and the newsletter on /category/[slug].",
          ],
        ]}
      />
    </Chapter>
  );
}

function Section24_Almanac() {
  return (
    <Chapter n="24" label="Today almanac.">
      <ChapterIntro>
        Small printed-almanac block — today's date, current lunar phase glyph
        with name and illumination, location coords. Designed for footer or
        sidebar placement. Live: re-computes on mount via{" "}
        <Code>useToday()</Code> and the <Code>lunar.ts</Code> module. The
        signature data block wooom can claim that no other editorial site
        copies.
      </ChapterIntro>

      <Stage
        label="Default state — Reykjavík, computed today"
        padded
        minH={180}
      >
        <Almanac />
      </Stage>

      <Spec
        rows={[
          ["Component", <Code key="c">{`<Almanac />`}</Code>],
          ["Source", <Code key="s">src/components/cd/Almanac.tsx</Code>],
          [
            "Props",
            <span key="p">
              <Code>eyebrow?</Code>, <Code>coords?</Code>,{" "}
              <Code>glyphSize?</Code>
            </span>,
          ],
          [
            "Data source",
            <span key="d">
              <Code>useToday()</Code> + <Code>computeLunarPhase</Code>,{" "}
              <Code>lunarPhaseName</Code>, <Code>lunarIllumination</Code> from{" "}
              <Code>src/lib/lunar.ts</Code>
            </span>,
          ],
          [
            "Hydration",
            "SSR + first client render show stable placeholders (DD.MM.YYYY, Waxing crescent, 32%), then useEffect swaps in live values.",
          ],
          [
            "Anatomy",
            "Rust eyebrow · today's date (body) · moon glyph + phase name + illumination · location coords (tick).",
          ],
          [
            "Used on",
            "Concept C on /footer-ideas (Almanac column in the cream colophon block).",
          ],
        ]}
      />
    </Chapter>
  );
}

// ─── Page foot ───────────────────────────────────────────────────────────────

function PageFoot() {
  return (
    <section className="cd-page py-20 border-t border-border-secondary">
      <p className="font-body text-body-sm text-text-tertiary text-center">
        End of section library · v0.8 · 24 of 24 sections wired to real
        components in <Code>src/components/cd/</Code>
      </p>
    </section>
  );
}
