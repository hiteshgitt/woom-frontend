"use client";

import { use, useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Pill } from "@/components/cd/Pill";
import { Wordmark } from "@/components/cd/Wordmark";
import { SiteNav } from "@/components/cd/SiteNav";
import { Ulink } from "@/components/cd/Ulink";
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
        if (r.kind === "mark")
          return (
            <mark key={i} className="bg-mark px-[3px]">
              {r.text}
            </mark>
          );
        // fn superscript
        return (
          <sup
            key={i}
            className="text-action-primary font-caption font-medium text-caption px-0.5"
          >
            <a href={`#fn-${r.n}`}>{r.n}</a>
          </sup>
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
            <blockquote
              key={i}
              className="border-l-4 border-action-primary pl-6 py-1 my-[1.6em]"
            >
              <p className="font-heading text-h2 font-normal m-0">
                {block.text}
              </p>
            </blockquote>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={i} className="my-10">
              <Plate
                src={block.src}
                rounded="none"
                className="w-full h-[360px]"
              />
              <figcaption className="mt-3">
                <Tick as="span" className="text-text-secondary">
                  {block.caption}
                </Tick>
              </figcaption>
            </figure>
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

      {/* ── Header — kicker + H1 + dek ── */}
      <section className="cd-page pt-14 pb-12">
        <Tick as="div" className="text-action-primary">
          {article.kicker}
        </Tick>
        <h1 className="mt-6 font-display text-display-m font-medium whitespace-pre-line">
          {article.title}
        </h1>
        <p className="mt-6 md:mt-10 font-body text-body-lead italic text-text-secondary max-w-[780px]">
          {article.dek}
        </p>
      </section>

      {/* ── Hero image ── */}
      <section className="cd-page pt-12">
        <figure>
          <Plate
            src={article.heroImage}
            rounded="none"
            className="w-full h-[680px]"
          />
          <figcaption className="mt-3 flex items-center justify-between">
            <Tick as="span" className="text-text-secondary">
              {article.heroCaption}
            </Tick>
            <Tick as="span" className="text-text-secondary">
              {article.heroIndex}
            </Tick>
          </figcaption>
        </figure>
      </section>

      {/* ── Article body — 3-column layout ── */}
      <section className="cd-page pt-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left rail — author + share + TOC + actions */}
          <aside className="col-span-2">
            <div className="sticky top-20 self-start">
              {/* Author */}
              <Tick as="div" className="mb-2 text-text-secondary">
                Author
              </Tick>
              <div className="font-body text-body-sm font-medium text-text-primary">
                {article.filedBy}
              </div>

              {/* Share */}
              <Tick as="div" className="mt-6 mb-3 text-text-secondary">
                Share
              </Tick>
              <div className="flex items-center gap-2 mb-6">
                <a
                  href="#"
                  aria-label="Share on X"
                  className="w-9 h-9 flex items-center justify-center border border-border-primary text-text-primary hover:text-action-primary hover:border-action-primary transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Share on Facebook"
                  className="w-9 h-9 flex items-center justify-center border border-border-primary text-text-primary hover:text-action-primary hover:border-action-primary transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Share on Pinterest"
                  className="w-9 h-9 flex items-center justify-center border border-border-primary text-text-primary hover:text-action-primary hover:border-action-primary transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.137.893 2.738a.36.36 0 0 1 .083.345c-.091.379-.293 1.193-.333 1.36-.053.219-.173.265-.4.16-1.495-.696-2.43-2.881-2.43-4.638 0-3.776 2.744-7.246 7.913-7.246 4.154 0 7.385 2.96 7.385 6.916 0 4.128-2.604 7.45-6.215 7.45-1.214 0-2.354-.629-2.744-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Share by email"
                  className="w-9 h-9 flex items-center justify-center border border-border-primary text-text-primary hover:text-action-primary hover:border-action-primary transition-colors"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M0 3v18h24V3H0Zm21.518 2L12 12.713 2.482 5h19.036ZM2 19V6.21l9.385 7.605a1 1 0 0 0 1.23 0L22 6.21V19H2Z" />
                  </svg>
                </a>
              </div>

              <Rule variant="thin" className="mb-6" />

              <Tick as="div" className="mb-3 text-text-secondary">
                In this piece
              </Tick>
              <ol className="space-y-2.5">
                {article.toc.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-2 text-body-sm"
                  >
                    <Tick as="span" className="text-text-tertiary">
                      {String(i + 1).padStart(2, "0")}
                    </Tick>
                    <a
                      href={`#${item.id}`}
                      className={
                        i === 0
                          ? "text-action-primary"
                          : "text-text-primary hover:text-action-primary transition-colors"
                      }
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>

              <Rule variant="thin" className="my-6" />

              <Tick as="div" className="mb-3 text-text-secondary">
                Actions
              </Tick>
              <div className="flex flex-col gap-2">
                <button className="text-left py-1 hover:text-action-primary transition-colors">
                  <Tick as="span">♫ Listen · 42m</Tick>
                </button>
              </div>
            </div>
          </aside>

          {/* Article prose column */}
          <article className="col-span-6">
            <BodyBlocks blocks={article.body} />

            {/* Footnotes */}
            <Rule variant="thin" className="mt-16 mb-6" />
            <Tick as="div" className="mb-3">
              Footnotes
            </Tick>
            <ol className="space-y-3 text-body-sm text-text-secondary font-body list-decimal pl-5">
              {article.footnotes.map((fn) => (
                <li key={fn.n} id={`fn-${fn.n}`}>
                  <sup className="text-action-primary font-medium text-caption px-0.5">
                    {fn.n}
                  </sup>
                  {fn.text}
                  {fn.emText && <em>{fn.emText}</em>}
                  {fn.n === 2 && (
                    <> (Reykjavík: Mál og menning, 2019), chapter 3.</>
                  )}
                </li>
              ))}
            </ol>

          </article>

          {/* Right rail — ad placeholders */}
          <aside className="col-span-4">
            <div className="sticky top-20 self-start space-y-6">
              {/* Ad slot 1 — 310 × 400 */}
              <div>
                <Tick as="div" className="mb-2 text-text-tertiary">
                  Advertisement
                </Tick>
                <div
                  className="flex items-center justify-center border border-dashed border-text-primary/30 bg-surface-soft"
                  style={{ width: 310, height: 400 }}
                >
                  <Tick as="span" className="text-text-tertiary">
                    310 × 400
                  </Tick>
                </div>
              </div>

              {/* Ad slot 2 — 300 × 250 */}
              <div>
                <Tick as="div" className="mb-2 text-text-tertiary">
                  Advertisement
                </Tick>
                <div
                  className="flex items-center justify-center border border-dashed border-text-primary/30 bg-surface-soft"
                  style={{ width: 300, height: 250 }}
                >
                  <Tick as="span" className="text-text-tertiary">
                    300 × 250
                  </Tick>
                </div>
              </div>

              {/* Ad slot 3 — 300 × 250 */}
              <div>
                <Tick as="div" className="mb-2 text-text-tertiary">
                  Advertisement
                </Tick>
                <div
                  className="flex items-center justify-center border border-dashed border-text-primary/30 bg-surface-soft"
                  style={{ width: 300, height: 250 }}
                >
                  <Tick as="span" className="text-text-tertiary">
                    300 × 250
                  </Tick>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ── Related articles ── */}
      <section className="cd-page pb-24 pt-14 border-t-4 border-text-primary">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-end">
          <div className="col-span-8">
            <Tick as="div" className="text-action-primary">
              {article.relatedEyebrow}
            </Tick>
            <h2 className="mt-4 font-heading text-h1 font-medium whitespace-pre-line">
              {article.relatedHeading}
            </h2>
          </div>
          <div className="col-span-4 text-right">
            <a href="/">
              <Pill variant="accent" rounded="none">
                ← Back to the index
              </Pill>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {article.related.map((item) => (
            <a href={item.href} key={item.num} className="block group">
              <Plate
                src={item.img}
                rounded="none"
                className="w-full h-[280px]"
              />
              <div className="mt-4 flex items-center justify-between">
                <Tick as="span" className="text-action-primary">
                  {item.num} · {item.cat}
                </Tick>
                <Tick as="span" className="text-text-secondary">
                  {item.readTime}
                </Tick>
              </div>
              <h4 className="mt-3 font-heading text-h4 font-normal">
                {item.title}
              </h4>
              <Tick as="div" className="mt-2 text-text-secondary">
                by {item.by}
              </Tick>
            </a>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="cd-page py-20 border-t-4 border-text-primary">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="col-span-8">
            <Tick as="div" className="text-action-primary">
              {article.newsletterEyebrow}
            </Tick>
            <h2 className="mt-4 font-display text-display-m font-medium whitespace-pre-line">
              {article.newsletterHeading}
            </h2>
          </div>
          <div className="col-span-4">
            <div className="flex items-stretch border border-text-primary">
              <input
                placeholder={article.newsletterPlaceholder}
                className="flex-1 bg-transparent outline-none px-4 py-3 text-body-sm"
              />
              <button className="px-5 bg-action-primary text-surface font-caption text-action uppercase">
                {article.newsletterCta}
              </button>
            </div>
            <Tick as="div" className="mt-3 text-text-secondary">
              {article.newsletterNote}
            </Tick>
          </div>
        </div>
      </section>

      {/* ── Colophon / footer ── */}
      <footer className="cd-page py-10 border-t border-text-primary">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="col-span-3 text-text-primary">
            <Wordmark height={16} />
          </div>
          <Tick as="div" className="col-span-3 text-text-secondary">
            {article.colophonLine1}
          </Tick>
          <Tick as="div" className="col-span-3 text-text-secondary">
            {article.colophonLine2}
          </Tick>
          <Tick as="div" className="col-span-3 text-right text-text-secondary">
            {article.colophonCopyright}
          </Tick>
        </div>
      </footer>
    </div>
  );
}
