"use client";

import { Fragment, use, useState } from "react";
import { Tick } from "@/components/cd/Tick";
import { FeaturedPost } from "@/components/cd/FeaturedPost";
import { SiteNav } from "@/components/cd/SiteNav";
import { BlogCard } from "@/components/cd/BlogCard";
import { Button } from "@/components/cd/Button";
import { CategoryMasthead } from "@/components/cd/CategoryMasthead";
import { PullQuote } from "@/components/cd/PullQuote";
import { AdSlot } from "@/components/cd/AdSlot";
import { EventStrip } from "@/components/cd/EventStrip";
import { Colophon } from "@/components/cd/Colophon";
import {
  CATEGORIES,
  type Category,
} from "@/content/categories";
import { EVENTS, formatIsk } from "@/content/events";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseDate(d: string): number {
  const [dd, mm, yy] = d.split(".").map((n) => parseInt(n, 10));
  return new Date(2000 + yy, mm - 1, dd).getTime();
}

// ─── Sub-components ───────────────────────────────────────────────────────────

// Each "page" of the archive grid is 8 cards + 1 AdSlot interleaved at
// position 5 of the small batch — exactly 9 cells = exactly 3 full rows in
// the 3-up grid. Mirrors the home page IndexTable.
const MORE_BATCH = 8;

function CategoryGrid({ cat }: { cat: Category }) {
  const [moreVisible, setMoreVisible] = useState(MORE_BATCH);

  // posts[0] is rendered above as FeaturedPost; sort the rest by recent date.
  const rest = cat.posts.slice(1);
  const sorted = [...rest].sort((a, b) => parseDate(b.date) - parseDate(a.date));

  // First two large, remainder feeds a cycled archive pool for Load more.
  const big = sorted.slice(0, 2);
  const small = sorted.slice(2);

  // Cycle the small pool 3× so Load more has multiple batches to reveal,
  // then cap to a multiple of MORE_BATCH so the final state is always a
  // clean number of full rows (no solo card hanging in the last row).
  // Stable _key allows React to reconcile cycled entries correctly.
  const rawArchive = [...small, ...small, ...small];
  const archivePoolSize =
    Math.floor(rawArchive.length / MORE_BATCH) * MORE_BATCH;
  const archivePool = rawArchive
    .slice(0, archivePoolSize)
    .map((post, i) => ({ ...post, _key: `more-${i}` }));
  const archiveShown = archivePool.slice(0, moreVisible);
  const hasMore = moreVisible < archivePool.length;

  return (
    <section className="cd-page pt-20 pb-24">
      {/* 2-up large featured */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {big.map((post, i) => (
          <BlogCard
            key={i}
            href="/article/northern-lights-in-september"
            image={post.image}
            category={cat.name}
            date={post.date}
            read={post.read}
            title={post.title}
            excerpt={post.excerpt}
            size="lg"
          />
        ))}
      </div>

      {/* 3-up grid with AdSlot interleaved every 5th cell + Load more */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {archiveShown.map((post, i) => (
          <Fragment key={post._key}>
            <BlogCard
              href="/article/northern-lights-in-september"
              image={post.image}
              category={cat.name}
              date={post.date}
              read={post.read}
              title={post.title}
              excerpt={post.excerpt}
            />
            {i % MORE_BATCH === 4 && (
              <AdSlot width={310} height={400} className="mx-auto" />
            )}
          </Fragment>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-12">
          <Button
            variant="ghost"
            size="md"
            onClick={() =>
              setMoreVisible((v) =>
                Math.min(v + MORE_BATCH, archivePool.length),
              )
            }
          >
            Load more
          </Button>
        </div>
      )}
    </section>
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
      <CategoryMasthead
        name={cat.name}
        tagline={cat.tagline}
        description={cat.description}
      />
      <FeaturedPost
        href="/article/northern-lights-in-september"
        image={cat.posts[0].image}
        category={cat.name}
        title={cat.posts[0].title}
        excerpt={cat.posts[0].excerpt}
        quote={cat.featuredQuote}
        readTime={cat.posts[0].read}
        date={cat.posts[0].date}
      />
      <PullQuote
        text={cat.pullQuoteText}
        attribution={cat.pullQuoteAttribution}
      />
      <CategoryGrid cat={cat} />
      <section className="bg-warm-12 py-20">
        <div className="cd-page">
          <EventStrip
            title="Coming up."
            eyebrow="Events · this month"
            seeAllHref="/events"
            items={EVENTS.map((e) => ({
              href: `/event/${e.slug}`,
              image: e.image,
              title: e.title,
              type: e.type,
              timeLabel: e.timeLabel,
              location: e.location,
              priceLabel:
                e.priceIsk === undefined ? undefined : formatIsk(e.priceIsk),
            }))}
          />
        </div>
      </section>
      <Colophon />
    </div>
  );
}
