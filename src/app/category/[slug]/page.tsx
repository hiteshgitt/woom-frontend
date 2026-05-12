"use client";

import { use, useState } from "react";
import { clsx } from "clsx";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Pill } from "@/components/cd/Pill";
import { Wordmark } from "@/components/cd/Wordmark";
import { SiteNav } from "@/components/cd/SiteNav";
import { Ulink } from "@/components/cd/Ulink";
import { BlogCard } from "@/components/cd/BlogCard";
import {
  CATEGORIES,
  SORT_OPTIONS,
  FOOTER_DESKS,
  FOOTER_MORE,
  FOOTER_CONTACT,
  FOOTER_TAGLINE,
  FOOTER_COPY,
  FOOTER_COORDS,
  type Category,
  type SortId,
} from "@/content/categories";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseDate(d: string): number {
  const [dd, mm, yy] = d.split(".").map((n) => parseInt(n, 10));
  return new Date(2000 + yy, mm - 1, dd).getTime();
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CategoryMasthead({ cat }: { cat: Category }) {
  return (
    <section className="cd-page pt-32 pb-12">
      {/* breadcrumb */}
      <div className="flex items-center gap-3 mb-8">
        <Ulink href="/" className="font-caption text-action uppercase text-text-secondary no-underline">
          Journal
        </Ulink>
        <Tick as="span" className="text-text-secondary">/</Tick>
        <Tick as="span" className="text-action-primary">{cat.name} · {cat.localName}</Tick>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="col-span-8">
          <Tick as="div" className="text-text-secondary mb-4">{cat.positionLabel}</Tick>
          <h1 className="font-display text-display-xl font-medium text-text-primary">
            <span className="italic font-normal text-action-primary">
              {cat.name}.
            </span>
          </h1>
          <Tick as="div" className="mt-5 text-text-secondary text-caption">
            {cat.localLabel}
          </Tick>
        </div>
        <div className="col-span-4">
          <p className="font-body text-body-lead text-text-primary max-w-[380px]">
            {cat.tagline}
          </p>
          <p className="mt-4 font-body text-body-sm text-text-secondary max-w-[380px]">
            {cat.description}
          </p>
        </div>
      </div>

      {/* meta strip */}
      <div className="mt-12 pt-5 flex items-center justify-between border-t border-border-primary">
        <Tick as="span" className="text-text-secondary">{cat.metaLeft}</Tick>
        <Tick as="span" className="text-text-secondary">{cat.metaRight}</Tick>
      </div>
    </section>
  );
}

function FeaturedPost({ cat }: { cat: Category }) {
  const post = cat.posts[0];
  return (
    <section className="cd-page pt-4 pb-16">
      <Tick as="div" className="text-action-primary mb-6">{cat.featuredEyebrow}</Tick>
      <a href="/article/northern-lights-in-september" className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* hero plate */}
        <div className="col-span-7">
          <Plate
            src={post.image}
            variant="hero"
            rounded="lg"
            className="w-full"
            style={{ height: "520px" }}
          >
            <div className="absolute top-5 left-5 flex items-center gap-2 z-[2]">
              <Pill variant="accent">{cat.name}</Pill>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-transparent font-caption text-action uppercase rounded-full bg-surface/90">
                {post.read} min read
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between z-[2] text-surface">
              <p
                className="font-body text-body-lead italic max-w-[60%]"
                style={{ opacity: 0.95 }}
              >
                {cat.featuredQuote}
              </p>
              <Tick as="span" style={{ opacity: 0.9 }}>
                {post.date} · {post.loc}
              </Tick>
            </div>
          </Plate>
        </div>

        {/* text column */}
        <div className="col-span-5 flex flex-col justify-between pt-2">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Tick as="span" className="text-action-primary">{cat.name}</Tick>
              <Tick as="span" className="text-text-secondary">·</Tick>
              <Tick as="span" className="text-text-secondary">{post.date}</Tick>
              <Tick as="span" className="text-text-secondary">·</Tick>
              <Tick as="span" className="text-text-secondary">{post.read} min read</Tick>
              <Tick as="span" className="text-text-secondary">·</Tick>
              <Tick as="span" className="text-text-secondary">{post.views.toLocaleString()} reads</Tick>
            </div>
            <h2 className="font-display text-display-m font-medium text-text-primary group-hover:text-action-primary transition-colors">
              {post.title}
            </h2>
            <p className="mt-6 font-body text-body-lead text-text-secondary">
              {post.excerpt}
            </p>
          </div>

          {/* byline */}
          <div className="mt-10 pt-6 flex items-center justify-between border-t border-border-primary">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center font-body italic text-body-lead w-10 h-10 rounded-full bg-border-primary">
                {post.by[0]}
              </div>
              <div>
                <div className="font-body text-body-sm font-medium text-text-primary">
                  {post.by}
                </div>
                <Tick as="div" className="text-text-secondary">{cat.featuredRole}</Tick>
              </div>
            </div>
            <Pill variant="accent">Read →</Pill>
          </div>
        </div>
      </a>
    </section>
  );
}

function PullQuote({ cat }: { cat: Category }) {
  return (
    <section className="py-20 border-y border-border-primary">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 text-center">
        <Tick as="div" className="text-action-primary mb-6">{cat.pullQuoteEyebrow}</Tick>
        <p className="font-display text-h1 italic text-text-primary">
          {cat.pullQuoteText}
        </p>
        <Tick as="div" className="mt-8 text-text-secondary">{cat.pullQuoteAttribution}</Tick>
      </div>
    </section>
  );
}

function MindGrid({ cat }: { cat: Category }) {
  const [sort, setSort] = useState<SortId>("recent");

  const rest = cat.posts.slice(1);
  const sorted =
    sort === "recent"
      ? [...rest].sort((a, b) => parseDate(b.date) - parseDate(a.date))
      : sort === "popular"
        ? [...rest].sort((a, b) => b.views - a.views)
        : [...rest].sort((a, b) => parseInt(b.read) - parseInt(a.read));

  // First two large, remainder 3-up
  const big = sorted.slice(0, 2);
  const small = sorted.slice(2);

  return (
    <section className="cd-page pt-20 pb-20">
      {/* section header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-end">
        <div className="col-span-8">
          <Tick as="div" className="text-action-primary">{cat.gridEyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium text-text-primary">
            {cat.gridHeadingPrefix}
            <span className="italic text-action-primary">{cat.gridHeadingAccent}</span>
            {cat.gridHeadingDesk}
          </h2>
        </div>
        <div className="col-span-4 text-right">
          <p className="font-body text-body-sm text-text-secondary">
            {cat.gridSubtext}
          </p>
        </div>
      </div>

      {/* sort bar */}
      <div className="flex items-center justify-between py-3 mb-10 border-y border-border-primary">
        <div className="flex items-center gap-2 flex-wrap">
          <Tick as="span" className="mr-2 text-text-secondary">Sort:</Tick>
          {SORT_OPTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSort(s.id)}
              className={clsx(
                "font-caption text-action uppercase cursor-pointer transition-colors px-2.5 py-1 border border-border-primary",
                sort === s.id
                  ? "bg-text-primary text-surface"
                  : "bg-transparent text-text-primary",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Tick as="div" className="text-text-secondary">
          {rest.length} posts · one new piece every Friday
        </Tick>
      </div>

      {/* 2-up large */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
        {big.map((post, i) => (
          <BlogCard
            key={i}
            href="/article/northern-lights-in-september"
            image={post.image}
            category={cat.name}
            date={post.date}
            loc={post.loc}
            read={post.read}
            title={post.title}
            excerpt={post.excerpt}
            by={post.by}
            size="lg"
          />
        ))}
      </div>

      {/* 3-up standard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {small.map((post, i) => (
          <BlogCard
            key={i}
            href="/article/northern-lights-in-september"
            image={post.image}
            category={cat.name}
            date={post.date}
            loc={post.loc}
            read={post.read}
            title={post.title}
            excerpt={post.excerpt}
            by={post.by}
          />
        ))}
      </div>

      {/* pagination */}
      <div className="flex items-center justify-between mt-14 pt-5 border-t border-border-primary">
        <Tick as="span" className="text-text-secondary">{cat.paginationLabel}</Tick>
        <div className="flex items-center gap-2">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border font-caption text-action uppercase rounded-full bg-surface text-text-primary border-border-primary"
          >
            ← Newer
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border font-caption text-action uppercase rounded-full text-surface bg-action-primary border-action-primary"
          >
            Older posts →
          </a>
        </div>
      </div>
    </section>
  );
}

function OtherCategories({ cat }: { cat: Category }) {
  return (
    <section className="py-24 bg-text-primary text-surface">
      <div className="cd-page">
        {/* header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14 items-end">
          <div className="col-span-8">
            <Tick as="div" className="text-action-primary">{cat.otherCategoriesEyebrow}</Tick>
            <h2 className="mt-4 font-heading text-h1 font-medium">
              {cat.otherCategoriesHeadingPrefix}
              <span className="italic text-action-primary">
                {cat.otherCategoriesHeadingAccent}
              </span>
              .
            </h2>
          </div>
          <div className="col-span-4 text-surface/70">
            <p className="font-body text-body-sm">
              {cat.otherCategoriesSubtext}
            </p>
          </div>
        </div>

        {/* 3-col grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cat.otherCategories.map((c, i) => (
            <a
              key={i}
              href={c.href}
              className="block group border-t border-surface/20 pt-5"
            >
              <Tick as="div" className="text-surface/50">
                {String(i + 2).padStart(2, "0")} · {c.is.toUpperCase()}
              </Tick>
              <div className="flex items-baseline justify-between mt-2">
                <div className="font-heading text-h2 font-medium leading-none">
                  {c.en}
                </div>
                <Tick as="span" className="text-action-primary">→</Tick>
              </div>
              <p className="mt-3 font-body text-body-sm text-surface/65">
                {c.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter({ cat }: { cat: Category }) {
  return (
    <section className="cd-page py-24 border-b border-border-primary">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="col-span-7">
          <Tick as="div" className="text-action-primary">{cat.newsletterEyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium text-text-primary">
            {cat.newsletterHeadingLine1}
            <br />
            <span className="italic text-action-primary">
              {cat.newsletterHeadingAccent}
            </span>
          </h2>
          <p className="mt-6 font-body text-body text-text-secondary max-w-[540px]">
            {cat.newsletterBody}
          </p>
        </div>
        <div className="col-span-5">
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder={cat.newsletterPlaceholder}
              className="font-body text-body-sm text-text-primary bg-transparent"
              style={{
                flex: 1,
                padding: "14px 18px",
                border: "1px solid var(--border-primary)",
                borderRadius: "999px",
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-[22px] py-[14px] border font-caption text-action uppercase rounded-full bg-action-primary text-surface border-action-primary cursor-pointer"
            >
              {cat.newsletterCta}
            </button>
          </form>
          <Tick as="div" className="mt-3 text-text-secondary">{cat.newsletterNote}</Tick>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="cd-page py-14">
      <div className="flex items-start justify-between gap-8">
        <div>
          <a href="/" className="text-action-primary">
            <Wordmark height={28} />
          </a>
          <Tick as="div" className="mt-4 text-text-secondary">{FOOTER_TAGLINE}</Tick>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          <div>
            <Tick as="div" className="text-text-secondary">Desks</Tick>
            {FOOTER_DESKS.map((d, i) => (
              <a
                key={d.label}
                href={d.href}
                className={clsx(
                  "block font-caption text-action uppercase no-underline hover:text-action-primary transition-colors",
                  i === 0 ? "mt-3" : "mt-2",
                  d.accent ? "text-action-primary" : "text-text-primary",
                )}
              >
                {d.label}
              </a>
            ))}
          </div>
          <div>
            <Tick as="div" className="text-text-secondary">More</Tick>
            {FOOTER_MORE.map((d, i) => (
              <a
                key={d.label}
                href={d.href}
                className={clsx(
                  "block font-caption text-action uppercase no-underline hover:text-action-primary transition-colors text-text-primary",
                  i === 0 ? "mt-3" : "mt-2",
                )}
              >
                {d.label}
              </a>
            ))}
          </div>
          <div>
            <Tick as="div" className="text-text-secondary">Contact</Tick>
            {FOOTER_CONTACT.map((d, i) => (
              <a
                key={d.label}
                href={d.href}
                className={clsx(
                  "block font-caption text-action uppercase no-underline hover:text-action-primary transition-colors text-text-primary",
                  i === 0 ? "mt-3" : "mt-2",
                )}
              >
                {d.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <Rule className="mt-10 mb-4" />
      <div className="flex items-center justify-between">
        <Tick as="span" className="text-text-secondary">{FOOTER_COPY}</Tick>
        <Tick as="span" className="text-text-secondary">{FOOTER_COORDS}</Tick>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Params = Promise<{ slug: string }>;

export default function CategoryPage({ params }: { params: Params }) {
  const { slug } = use(params);
  const cat = CATEGORIES[slug];

  if (!cat) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center space-y-6">
          <Tick as="p" className="text-text-secondary">category</Tick>
          <h1 className="font-display text-h1 font-medium text-text-primary">
            Not found
          </h1>
          <a href="/" className="font-caption text-action uppercase text-action-primary underline underline-offset-4">
            back home
          </a>
        </div>
      </main>
    );
  }

  return (
    <div className="bg-surface text-text-primary font-body">
      <SiteNav />
      <CategoryMasthead cat={cat} />
      <FeaturedPost cat={cat} />
      <PullQuote cat={cat} />
      <MindGrid cat={cat} />
      <OtherCategories cat={cat} />
      <Newsletter cat={cat} />
      <SiteFooter />
    </div>
  );
}
