"use client";

import { use, useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Tick } from "@/components/cd/Tick";
import { SiteNav } from "@/components/cd/SiteNav";
import { Ulink } from "@/components/cd/Ulink";
import { ArticleLeftRail } from "@/components/cd/ArticleLeftRail";
import { ArticleImage } from "@/components/cd/ArticleImage";
import { CalloutQuote } from "@/components/cd/CalloutQuote";
import { FootnoteRef, FootnoteList } from "@/components/cd/Footnote";
import { AdSlot } from "@/components/cd/AdSlot";
import { BlogCard } from "@/components/cd/BlogCard";
import { Colophon } from "@/components/cd/Colophon";
import {
  FEATURED_ARTICLE,
  type Article,
  type ProseRun,
  type ArticleBodyBlock,
  type RelatedItem,
} from "@/content/articles";
import {
  fetchArticle,
  fetchArticlesFeed,
  type CmsArticle,
  type CmsChapter,
} from "@/lib/api";

// ─── Prose inline renderer ────────────────────────────────────────────────────

function Runs({ runs }: { runs: ProseRun[] }) {
  return (
    <>
      {runs.map((r, i) => {
        if (r.kind === "text") return <span key={i}>{r.text}</span>;
        // fn — sentence highlighted in yellow, footnote ref at the end
        return (
          <mark key={i} className="bg-mark">
            {r.text}
            <FootnoteRef n={r.n} />
          </mark>
        );
      })}
    </>
  );
}

// ─── Body block renderer ──────────────────────────────────────────────────────

function BodyBlocks({ blocks }: { blocks: ArticleBodyBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "h3") {
          return (
            <h3
              key={i}
              id={block.id}
              className="font-heading text-h3 font-medium mt-[1.6em] mb-[0.6em]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "quote") {
          return (
            <CalloutQuote
              key={i}
              text={block.text}
              className="my-[1.6em]"
            />
          );
        }

        if (block.type === "image") {
          return (
            <ArticleImage
              key={i}
              src={block.src}
              caption={block.caption}
              className="my-10"
            />
          );
        }

        // type: "p"
        return (
          <p
            key={i}
            className="font-body text-body-lead mb-[1.1em]"
          >
            <Runs runs={block.runs} />
          </p>
        );
      })}
    </>
  );
}

// ─── CMS → Article mapper ─────────────────────────────────────────────────────

function cmsToArticle(cms: CmsArticle, related: CmsChapter[]): Article {
  const cat = cms.categories?.[0]?.title ?? 'Journal'
  const kicker = cms.kicker ?? FEATURED_ARTICLE.kicker
  const breadcrumbParts = kicker.split('·').map(s => s.trim()).filter(Boolean)
  const breadcrumb = ['Journal', cat, breadcrumbParts[2] ?? breadcrumbParts[0] ?? 'Article']

  const relatedItems: RelatedItem[] = related
    .filter(r => r.slug !== cms.slug)
    .slice(0, 3)
    .map(r => ({
      num: r.num,
      cat: r.cat,
      title: r.title,
      img: r.img,
      readTime: `${r.read} min`,
      by: r.by,
      href: `/article/${r.slug}`,
    }))

  return {
    slug: cms.slug,
    breadcrumb,
    breadcrumbMeta: cms.location ? `${cms.location} · ${FEATURED_ARTICLE.breadcrumbMeta.split('·').slice(1).join('·').trim()}` : FEATURED_ARTICLE.breadcrumbMeta,
    kicker,
    title: cms.title,
    dek: cms.dek ?? FEATURED_ARTICLE.dek,
    heroImage: cms.heroImage?.filename ?? cms.heroImage?.url ?? FEATURED_ARTICLE.heroImage,
    heroCaption: cms.heroCaption ?? '',
    heroIndex: FEATURED_ARTICLE.heroIndex,
    body: (cms.bodyBlocks ?? []) as ArticleBodyBlock[],
    toc: cms.toc ?? [],
    filedBy: cms.author?.name ? `Filed by ${cms.author.name}` : FEATURED_ARTICLE.filedBy,
    footnotes: FEATURED_ARTICLE.footnotes,
    relatedEyebrow: FEATURED_ARTICLE.relatedEyebrow,
    relatedHeading: FEATURED_ARTICLE.relatedHeading,
    related: relatedItems.length > 0 ? relatedItems : FEATURED_ARTICLE.related,
    newsletterEyebrow: FEATURED_ARTICLE.newsletterEyebrow,
    newsletterHeading: FEATURED_ARTICLE.newsletterHeading,
    newsletterPlaceholder: FEATURED_ARTICLE.newsletterPlaceholder,
    newsletterCta: FEATURED_ARTICLE.newsletterCta,
    newsletterNote: FEATURED_ARTICLE.newsletterNote,
    colophonLine1: FEATURED_ARTICLE.colophonLine1,
    colophonLine2: FEATURED_ARTICLE.colophonLine2,
    colophonLine3: FEATURED_ARTICLE.colophonLine3,
    colophonCopyright: FEATURED_ARTICLE.colophonCopyright,
    readTime: cms.readTime ? `${cms.readTime} min read` : FEATURED_ARTICLE.readTime,
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [article, setArticle] = useState<Article>(FEATURED_ARTICLE);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let cancelled = false
    Promise.all([
      fetchArticle(slug, 'is'),
      fetchArticlesFeed('is', 20),
    ]).then(([cms, feed]) => {
      if (cancelled || !cms) return
      setArticle(cmsToArticle(cms, feed.data))
    }).catch(() => {
      // keep FEATURED_ARTICLE as fallback
    })
    return () => { cancelled = true }
  }, [slug])

  return (
    <div className="min-h-screen bg-surface text-text-primary font-body">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-border-secondary z-50">
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: "0 0" }}
          className="h-full bg-action-primary"
        />
      </div>

      {/* Sticky top nav — visible from the start, identical to home */}
      <SiteNav />

      {/* ── Breadcrumb bar ── */}
      <div className="border-b border-border-primary">
        <div className="cd-page py-3 flex items-center justify-between">
          <Tick as="div" className="flex items-center gap-3 text-text-primary">
            {article.breadcrumb.map((crumb, i) => (
              <span key={i} className="flex items-center gap-3">
                {i > 0 && (
                  <span className="text-text-tertiary">/</span>
                )}
                {i === 0 ? (
                  <Ulink href="/" className="no-underline text-text-primary">
                    {crumb}
                  </Ulink>
                ) : i === 1 ? (
                  <span className="text-action-primary">{crumb}</span>
                ) : (
                  <span>{crumb}</span>
                )}
              </span>
            ))}
          </Tick>
          <Tick as="div" className="text-text-secondary">
            {article.breadcrumbMeta}
          </Tick>
        </div>
      </div>

      {/* ── Hero — title left, image right ── */}
      <section className="cd-page pt-14 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-end">
          <div className="md:col-span-4">
            <h1 className="font-heading text-h1 font-medium whitespace-pre-line">
              {article.title}
            </h1>
            <p className="mt-6 md:mt-8 font-body text-body-lead italic text-text-secondary">
              {article.dek}
            </p>
          </div>
          <div className="md:col-span-8">
            <ArticleImage
              src={article.heroImage}
              caption={article.heroCaption}
              meta={article.heroIndex}
              aspect="4/3"
            />
          </div>
        </div>
      </section>

      {/* ── Article body — 3-column layout ── */}
      <section className="cd-page pt-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left rail — author + share + TOC + actions */}
          <aside className="col-span-2">
            <ArticleLeftRail
              author={article.filedBy}
              toc={article.toc}
              actions={[]}
            />
          </aside>

          {/* Article prose column */}
          <article className="col-span-6">
            <BodyBlocks blocks={article.body} />

            <FootnoteList footnotes={article.footnotes} />
          </article>

          {/* Right rail — ad placeholders */}
          <aside className="col-span-4">
            <div className="sticky top-20 self-start space-y-6">
              <AdSlot width={310} height={400} />
              <AdSlot width={300} height={250} />
            </div>
          </aside>
        </div>
      </section>

      {/* ── Related articles ── */}
      <section className="cd-page pb-24 pt-14">
        <h2 className="mb-8 font-heading text-h1 font-medium whitespace-pre-line">
          {article.relatedHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {article.related.map((item) => (
            <BlogCard key={item.title} size="md" {...item} />
          ))}
        </div>
      </section>

      <Colophon />
    </div>
  );
}
