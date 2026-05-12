"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";
import { clsx } from "clsx";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { SiteNav } from "@/components/cd/SiteNav";
import { Ulink } from "@/components/cd/Ulink";
import { BlogCard } from "@/components/cd/BlogCard";
import { MoonGlyph } from "@/components/cd/MoonGlyph";
import {
  computeLunarPhase,
  lunarAgeDays,
  lunarIllumination,
  lunarPhaseName,
  lunarStrip,
  useToday,
} from "@/lib/lunar";
import {
  NEWS_CHAPTERS,
  NEWS_META,
  FOOTER_GROUPS,
  LUNAR_TODAY,
  LUNAR_14_STRIP,
  type NewsChapter,
} from "@/content/news";
import { fetchArticlesFeed, type CmsChapter } from "@/lib/api";

// ─── Logo flip ────────────────────────────────────────────────────────────────

type LogoFlipProps = {
  heroSlotRef: RefObject<HTMLDivElement | null>;
  navSlotRef: RefObject<HTMLDivElement | null>;
};

type LogoLayout = {
  fromX: number;
  fromYPage: number;
  fromH: number;
  toX: number;
  toY: number;
  toH: number;
};

const FLIP_RANGE = 240;

// Cubic ease-out: rapid initial movement, gentle settle as the wordmark
// arrives in the nav slot. Replaces the source prototype's quadratic
// ease-in-out, which was symmetric in/out and read languid for editorial
// pacing (per PRODUCT.md "Motion": things in the world slow down before
// they stop, not symmetrically in and out).
function easeOutCubic(p: number) {
  return 1 - Math.pow(1 - p, 3);
}

function LogoFlip({ heroSlotRef, navSlotRef }: LogoFlipProps) {
  const [layout, setLayout] = useState<LogoLayout | null>(null);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const measure = () => {
      const hero = heroSlotRef.current;
      const nav = navSlotRef.current;
      if (!hero || !nav) return;
      const h = hero.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      setLayout({
        fromX: h.left,
        fromYPage: h.top + window.scrollY,
        fromH: h.height,
        toX: n.left,
        toY: n.top,
        toH: n.height,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (heroSlotRef.current) ro.observe(heroSlotRef.current);
    if (navSlotRef.current) ro.observe(navSlotRef.current);
    window.addEventListener("resize", measure);
    const t = window.setTimeout(measure, 300);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(t);
    };
  }, [heroSlotRef, navSlotRef]);

  const progress = (y: number) => {
    const p = Math.max(0, Math.min(1, y / FLIP_RANGE));
    if (shouldReduceMotion) return p > 0.5 ? 1 : 0;
    return easeOutCubic(p);
  };

  const x = useTransform(scrollY, (y) => {
    if (!layout) return 0;
    return layout.fromX + (layout.toX - layout.fromX) * progress(y);
  });

  const yMv = useTransform(scrollY, (y) => {
    if (!layout) return 0;
    const fromScreenY = layout.fromYPage - y;
    return fromScreenY + (layout.toY - fromScreenY) * progress(y);
  });

  const scale = useTransform(scrollY, (y) => {
    if (!layout) return 1;
    return 1 + (layout.toH / layout.fromH - 1) * progress(y);
  });

  if (!layout) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 pointer-events-none origin-top-left text-action-primary"
      style={{
        x,
        y: yMv,
        scale,
        height: layout.fromH,
        willChange: "transform",
      }}
    >
      <Wordmark height={layout.fromH} />
    </motion.div>
  );
}

// ─── Compact lunar panel (masthead right slot) ───────────────────────────────

function LunarMastheadPanel() {
  const now = useToday();
  // SSR + first-paint fallback uses the static fixture so server / client markup
  // matches; useToday flips to live values after mount.
  const phase = now ? computeLunarPhase(now) : LUNAR_TODAY.phase;
  const today = now
    ? {
        phase,
        name: lunarPhaseName(phase),
        illum: `${lunarIllumination(phase)}%`,
        age: `${Math.floor(lunarAgeDays(phase))} d`,
      }
    : LUNAR_TODAY;
  const strip = now ? lunarStrip(now) : LUNAR_14_STRIP;

  return (
    <div className="border border-border-primary bg-surface rounded-[14px] overflow-hidden">
      {/* Top: moon glyph · today status */}
      <div className="flex items-center gap-5 p-5">
        <div className="shrink-0">
          <MoonGlyph phase={today.phase} size={92} />
        </div>
        <div className="flex-1 min-w-0">
          <Tick className="text-action-primary">
            Today · {today.age} after new moon
          </Tick>
          <div className="mt-1.5 font-heading text-h3 font-medium">
            {today.name}
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div
              className="font-display text-display-m font-medium text-action-primary"
              style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
            >
              {today.illum}
            </div>
            <Tick className="text-text-secondary">illuminated</Tick>
          </div>
        </div>
      </div>

      {/* 14-day strip */}
      <div className="px-5 py-4 border-t border-border-primary">
        <div className="flex items-center justify-between mb-3 gap-3">
          <Tick className="text-text-secondary truncate">
            {NEWS_META.lunarStripLabel}
          </Tick>
          <Tick className="text-text-secondary shrink-0">
            {NEWS_META.lunarFullMoonLabel}
          </Tick>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: "repeat(14, 1fr)" }}
        >
          {strip.map((s) => (
            <div key={`${s.date}-${s.d}`} className="text-center">
              <div
                className="mx-auto inline-block p-[2px]"
                style={{
                  border: s.today
                    ? "1.5px solid var(--action-primary)"
                    : "1px solid transparent",
                }}
              >
                <MoonGlyph phase={s.phase} size={18} />
              </div>
              <Tick
                as="div"
                className="mt-1"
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
  );
}

// ─── Masthead ─────────────────────────────────────────────────────────────────

function Masthead({
  heroSlotRef,
}: {
  heroSlotRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <section className="relative">
      {/* main masthead — sits below the always-visible SiteNav */}
      <div className="cd-page pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          {/* Left: tagline + wordmark slot (invisible — the floating LogoFlip
             wordmark sits over this position at scroll 0, then animates toward
             the nav slot as the user scrolls) */}
          <div className="md:col-span-8">
            <Tick className="mb-6 text-text-secondary">
              {NEWS_META.subheading}
            </Tick>
            <div
              ref={heroSlotRef}
              style={{ visibility: "hidden" }}
              className="text-action-primary"
            >
              <Wordmark height="clamp(56px, 12vw, 98px)" />
            </div>
          </div>
          {/* Right: compact lunar widget */}
          <div className="md:col-span-4">
            <LunarMastheadPanel />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Featured article (hero left column) ─────────────────────────────────────

function FeaturedArticle({ c }: { c: NewsChapter }) {
  return (
    <a
      href={c.slug ? `/article/${c.slug}` : '#'}
      className="group flex flex-col"
    >
      <Plate src={c.img} className="w-full h-[440px]" />
      <div className="pt-6">
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <Tick className="text-action-primary">{c.cat}</Tick>
          <Tick className="text-text-secondary">·</Tick>
          <Tick className="text-text-secondary">{c.date}</Tick>
          <Tick className="text-text-secondary">·</Tick>
          <Tick className="text-text-secondary">{c.read} min read</Tick>
        </div>
        <h2 className="font-display text-h1 font-medium group-hover:text-action-primary transition-colors">
          {c.title}
        </h2>
        <p className="mt-5 text-text-secondary text-body">
          {c.excerpt}
        </p>
      </div>
    </a>
  );
}

// ─── Hero section ─────────────────────────────────────────────────────────────

function Hero({ chapters }: { chapters: NewsChapter[] }) {
  const featured = chapters[0];
  const popular = [...chapters]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <section className="cd-page pt-10 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7">
          <FeaturedArticle c={featured} />
        </div>
        <div className="md:col-span-5">
          <RankedColumn
            eyebrow={NEWS_META.popularEyebrow}
            title={NEWS_META.popularTitle}
            items={popular}
          />
        </div>
      </div>
    </section>
  );
}

// ─── Recent & Popular ─────────────────────────────────────────────────────────

function RankedItem({
  c,
  rank,
  showViews,
}: {
  c: NewsChapter;
  rank: number;
  showViews?: boolean;
}) {
  return (
    <a
      href={c.slug ? `/article/${c.slug}` : '#'}
      className="group flex items-start gap-4 py-4 border-b border-border-primary"
    >
      <div
        className="font-display text-h3 font-medium shrink-0 text-action-primary"
        style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1', width: "40px" }}
      >
        {String(rank).padStart(2, "0")}
      </div>
      <Plate src={c.img} className="shrink-0 w-[68px] h-[68px]" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-0">
          <Tick className="text-action-primary">{c.cat}</Tick>
          <Tick className="text-text-secondary mx-1.5">·</Tick>
          <Tick className="text-text-secondary">{c.date}</Tick>
        </div>
        <div className="mt-1.5 font-body text-body font-medium group-hover:text-action-primary transition-colors">
          {c.title}
        </div>
        <div className="mt-1.5 flex items-center gap-0">
          <Tick className="text-text-secondary">
            {c.by} · {c.read} min
            {showViews && (
              <>
                {" · "}
                <span className="text-text-primary">
                  {c.views.toLocaleString()} reads
                </span>
              </>
            )}
          </Tick>
        </div>
      </div>
    </a>
  );
}

function RankedColumn({
  eyebrow,
  title,
  items,
  showViews,
}: {
  eyebrow: string;
  title: string;
  items: NewsChapter[];
  showViews?: boolean;
}) {
  return (
    <div>
      <div className="flex items-end justify-between mb-4">
        <div>
          <Tick className="text-action-primary">{eyebrow}</Tick>
          <h3 className="mt-2 font-heading text-h3 font-medium leading-none">
            {title}
          </h3>
        </div>
        <Ulink className="font-caption text-action uppercase text-text-secondary">
          {NEWS_META.viewAll}
        </Ulink>
      </div>
      <div className="border-t border-border-primary">
        {items.map((c, i) => (
          <RankedItem key={c.num} c={c} rank={i + 1} showViews={showViews} />
        ))}
      </div>
    </div>
  );
}

// ─── Index table ──────────────────────────────────────────────────────────────

function IndexTable({ chapters }: { chapters: NewsChapter[] }) {
  const [filter, setFilter] = useState("All");
  const cats = [
    "All",
    ...Array.from(new Set(chapters.map((c) => c.cat))),
  ];
  // Hero already shows CHAPTERS[0]; this grid shows the rest
  const rest = chapters.slice(1);
  const shown = filter === "All" ? rest : rest.filter((c) => c.cat === filter);

  return (
    <section className="cd-page pt-6 pb-24">
      <Rule variant="thick" className="bg-text-primary mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-end">
        <div className="col-span-8">
          <Tick className="text-action-primary">{NEWS_META.indexEyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium">
            {NEWS_META.indexH2Line1}
            <br />
            {NEWS_META.indexH2Line2}
          </h2>
        </div>
        <div className="col-span-4 text-right">
          <p className="text-text-secondary text-body-sm">
            {NEWS_META.indexDek}
          </p>
          <Ulink
            href="#"
            className="font-caption text-action uppercase text-action-primary mt-3 inline-block"
          >
            {NEWS_META.indexViewAll}
          </Ulink>
        </div>
      </div>

      {/* category filter bar */}
      <div className="flex items-center justify-between py-3 mb-8 border-t border-b border-border-primary">
        <div className="flex items-center gap-2 flex-wrap">
          <Tick className="mr-2 text-text-secondary">{NEWS_META.filterLabel}</Tick>
          {cats.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={clsx(
                "font-caption text-action uppercase px-3 py-1.5 border border-border-primary cursor-pointer transition-colors",
                filter === cat
                  ? "bg-text-primary text-surface"
                  : "bg-transparent text-text-primary",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <Tick className="text-text-secondary">
          {shown.length} {shown.length === 1 ? "post" : "posts"} ·{" "}
          {NEWS_META.sortLabel}
        </Tick>
      </div>

      {/* Featured row — 2 large cards */}
      {shown.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {shown.slice(0, 2).map((c) => (
            <BlogCard
              key={c.num}
              size="lg"
              href={c.slug ? `/article/${c.slug}` : '#'}
              image={c.img}
              category={c.cat}
              date={c.date}
              loc={c.loc}
              read={c.read}
              title={c.title}
              excerpt={c.excerpt}
              by={c.by}
            />
          ))}
        </div>
      )}

      {/* Remainder — 3-up grid of standard cards */}
      {shown.length > 2 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {shown.slice(2).map((c) => (
            <BlogCard
              key={c.num}
              href={c.slug ? `/article/${c.slug}` : '#'}
              image={c.img}
              category={c.cat}
              date={c.date}
              loc={c.loc}
              read={c.read}
              title={c.title}
              excerpt={c.excerpt}
              by={c.by}
            />
          ))}
        </div>
      )}

      {/* pagination row */}
      <div className="flex items-center justify-between mt-10 pt-5 border-t border-border-primary">
        <Tick className="text-text-secondary">{NEWS_META.indexPaginationInfo}</Tick>
        <div className="flex items-center gap-2">
          <Pill variant="default">← Newer</Pill>
          <Pill variant="fill">Older posts →</Pill>
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ───────────────────────────────────────────────────────────────

function Newsletter() {
  return (
    <section className="bg-text-primary text-surface py-24">
      <div className="cd-page grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="col-span-8">
          <Tick className="text-action-primary">{NEWS_META.newsletterEyebrow}</Tick>
          <h2 className="mt-4 font-display text-h1 font-medium text-surface">
            {NEWS_META.newsletterH3Line1}
            <br />
            {NEWS_META.newsletterH3Line2}
          </h2>
        </div>
        <div className="col-span-4">
          <div className="flex items-stretch border border-surface/30 rounded-[14px] overflow-hidden">
            <input
              type="email"
              placeholder={NEWS_META.newsletterPlaceholder}
              className="flex-1 bg-transparent outline-none px-4 py-3 text-body-sm font-body text-surface placeholder:text-surface/50"
            />
            <button className="px-5 font-caption text-action uppercase bg-action-primary text-surface cursor-pointer">
              {NEWS_META.newsletterCta}
            </button>
          </div>
          <Tick className="mt-3 text-surface/60">{NEWS_META.newsletterNote}</Tick>
        </div>
      </div>
    </section>
  );
}

// ─── Colophon / footer ────────────────────────────────────────────────────────

function Colophon() {
  return (
    <footer className="cd-page py-14 border-t border-border-primary">
      <div className="flex items-start justify-between gap-8">
        <div>
          <div className="text-action-primary">
            <Wordmark height={28} />
          </div>
          <Tick className="mt-4 text-text-secondary">{NEWS_META.footerTagline}</Tick>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.heading}>
              <Tick className="text-text-secondary">{group.heading}</Tick>
              {group.links.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`block font-caption text-action uppercase underline underline-offset-[3px] decoration-1 hover:text-action-primary transition-colors ${
                    i === 0 ? "mt-3" : "mt-2"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Rule className="mt-10 mb-4" />
      <div className="flex items-center justify-between">
        <Tick className="text-text-secondary">{NEWS_META.footerCopyright}</Tick>
        <Tick className="text-text-secondary">{NEWS_META.footerCoords}</Tick>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function cmsChapterToNews(c: CmsChapter): NewsChapter {
  return {
    num: c.num,
    cat: c.cat,
    title: c.title,
    excerpt: c.excerpt,
    by: c.by,
    date: c.date,
    read: c.read,
    img: c.img,
    loc: c.loc,
    slug: c.slug,
    views: c.views,
  };
}

export default function HomePage() {
  const heroSlotRef = useRef<HTMLDivElement | null>(null);
  const navSlotRef = useRef<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();
  const labelOpacity = useTransform(scrollY, [0, FLIP_RANGE], [1, 0]);

  const [chapters, setChapters] = useState<NewsChapter[]>(NEWS_CHAPTERS);

  useEffect(() => {
    fetchArticlesFeed('is', 20)
      .then((res) => {
        if (res.data.length > 0) setChapters(res.data.map(cmsChapterToNews));
      })
      .catch(() => {
        // fall back to static data on error
      });
  }, []);

  return (
    <div
      data-density="comfortable"
      className="min-h-screen bg-surface text-text-primary font-body"
    >
      <SiteNav labelOpacity={labelOpacity} wordmarkSlotRef={navSlotRef} />

      <Masthead heroSlotRef={heroSlotRef} />
      <Hero chapters={chapters} />
      <IndexTable chapters={chapters} />
      <Newsletter />
      <Colophon />

      {/* Floating wordmark that travels from the hero slot to the nav slot on scroll */}
      <LogoFlip heroSlotRef={heroSlotRef} navSlotRef={navSlotRef} />
    </div>
  );
}
