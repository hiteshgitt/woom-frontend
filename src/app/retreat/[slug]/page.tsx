"use client";

import { use, useState } from "react";
import { Tick } from "@/components/cd/Tick";
import { Rule } from "@/components/cd/Rule";
import { Plate } from "@/components/cd/Plate";
import { Wordmark } from "@/components/cd/Wordmark";
import { SiteNav } from "@/components/cd/SiteNav";
import { Ulink } from "@/components/cd/Ulink";
import {
  COUPLES_RETREAT,
  type Retreat,
  type AlternatingSection,
  type PhotoStripData,
  type Guide,
  type Faq,
} from "@/content/retreats";

type Params = Promise<{ slug: string }>;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Renders a heading string where words wrapped in *asterisks* become an inline
 * italic accent in the action-primary color. The em inherits its font from the
 * parent heading, so it uses Cormorant inside a Display (h1) or Space Grotesk
 * inside a Heading (h2) — keeping inline accents in role with their context.
 */
function RichHeading({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em
              key={i}
              className="italic font-normal text-action-primary"
            >
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Splits body copy on blank lines into paragraphs. */
function BodyParagraphs({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const paras = text.split(/\n\s*\n/);
  return (
    <>
      {paras.map((p, i) => (
        <p
          key={i}
          className={`font-body text-body-lead text-text-primary ${className}`}
        >
          {p}
        </p>
      ))}
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ r }: { r: Retreat }) {
  return (
    <section className="cd-page pt-28 pb-16">
      {/* eyebrow row */}
      <div className="flex items-center justify-between mb-8">
        <Tick className="text-text-secondary">
          RETREAT / LUXURY COUPLES / ICELAND 2026
        </Tick>
        <Tick className="text-text-secondary">{r.heroCoords}</Tick>
      </div>

      {/* headline + pricing card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-10">
        <div className="col-span-8">
          <Tick as="div" className="mb-4 text-action-primary">
            {r.heroPretitle.toUpperCase()} · {r.pricingFacts[0]?.v}
          </Tick>
          <h1 className="font-display text-display-l font-medium">
            <RichHeading text={r.heroTitle} />
          </h1>
          <p className="mt-6 font-body text-body-lead italic text-text-secondary max-w-[560px]">
            {r.heroSubtitle}
          </p>
        </div>

        {/* pricing card */}
        <div className="col-span-4">
          <div className="border border-border-primary rounded-[20px] p-7 bg-surface">
            <Tick className="text-text-secondary">FROM</Tick>
            <div className="flex items-baseline gap-3 mt-2">
              <div className="font-display text-h1 font-medium">
                {r.price}
              </div>
              <Tick className="text-text-secondary">{r.priceUnit}</Tick>
            </div>
            <Rule className="my-5" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-body-sm">
              {r.pricingFacts.map((row) => (
                <div key={row.k} className="contents">
                  <Tick className="text-text-secondary">{row.k}</Tick>
                  <span className="font-body font-medium">{row.v}</span>
                </div>
              ))}
            </div>
            <a
              href={r.cta.href}
              className="mt-6 flex items-center justify-center w-full font-caption text-action uppercase bg-action-primary text-surface border border-action-primary rounded-full px-4 py-3"
            >
              {r.cta.label}
            </a>
            <Ulink
              href={r.ctaSecondary.href}
              className="mt-3 block text-center font-caption text-action uppercase text-text-secondary"
            >
              {r.ctaSecondary.label}
            </Ulink>
          </div>
        </div>
      </div>

      {/* big hero image with quote */}
      <Plate src={r.heroImage} variant="hero" rounded="lg" className="h-[540px]">
        <div className="flex flex-col justify-end h-full p-8">
          <div className="flex items-end justify-between text-surface">
            <div>
              <Tick as="div" className="mb-2 opacity-85">
                Kleif Farm · the Icelandic mountains
              </Tick>
              <em className="block font-body text-h2 italic font-normal max-w-[640px]">
                &ldquo;{r.heroQuote}&rdquo;
              </em>
            </div>
            <div className="text-right">
              <Tick as="div" className="opacity-85">
                {r.heroSubtitle}
              </Tick>
              <Tick as="div" className="mt-1 opacity-85">
                Fully booked · private
              </Tick>
            </div>
          </div>
        </div>
      </Plate>
    </section>
  );
}

// ─── Alternating text + image section ────────────────────────────────────────

function AlternatingBlock({
  s,
  number,
  bg = "transparent",
}: {
  s: AlternatingSection;
  number: string;
  bg?: "transparent" | "cream" | "dark";
}) {
  const bgClass =
    bg === "cream"
      ? "bg-surface"
      : bg === "dark"
        ? "bg-text-primary text-surface"
        : "";
  const textColor = bg === "dark" ? "text-surface" : "text-text-primary";
  const labelColor =
    bg === "dark" ? "text-action-primary" : "text-action-primary";
  const imageFirst = s.imageSide === "left";

  return (
    <section className={`${bgClass} py-24`}>
      <div className="cd-page">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Image column */}
          <div className={imageFirst ? "col-span-6 order-1" : "col-span-6 order-2"}>
            <Plate
              src={s.image}
              rounded="lg"
              className="w-full aspect-[4/3]"
              aria-label={s.imageAlt}
            />
          </div>

          {/* Text column */}
          <div
            className={`${imageFirst ? "col-span-6 order-2" : "col-span-6 order-1"} ${textColor}`}
          >
            <Tick className={labelColor}>
              {number} · {(s.label ?? "Chapter").toUpperCase()}
            </Tick>
            <h2 className="font-heading text-h1 font-medium mt-5">
              <RichHeading text={s.heading} />
            </h2>
            <div className="mt-7 space-y-5 max-w-[560px]">
              <BodyParagraphs text={s.body} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Photo gallery (full-bleed strip or grid) ────────────────────────────────

function PhotoStrip({ data }: { data: PhotoStripData }) {
  return (
    <section className="py-20">
      {/* Heading stays in the editorial column */}
      <div className="cd-page mb-10">
        <Tick className="text-action-primary">{data.eyebrow}</Tick>
        <h2 className="mt-4 font-heading text-h1 font-medium">
          <RichHeading text={data.heading} />
        </h2>
      </div>

      {/* Edge-bleeding horizontal scroller. Left padding aligns the first
          image with the editorial column; the right side bleeds off so the
          eye knows there's more to see. */}
      <div
        className="overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
      >
        <div
          className="flex gap-4 w-max pr-8"
          style={{ paddingLeft: "max(2rem, calc((100vw - 1440px) / 2 + 2rem))" }}
        >
          {data.images.map((img) => (
            <Plate
              key={img.src}
              src={img.src}
              rounded="md"
              className="w-[440px] aspect-[3/4] shrink-0 snap-start"
              aria-label={img.alt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoGrid({ data }: { data: PhotoStripData }) {
  return (
    <section className="cd-page py-20">
      <div className="flex items-end justify-between mb-8">
        <div>
          <Tick className="text-action-primary">{data.eyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium">
            <RichHeading text={data.heading} />
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <Plate
          src={data.images[0].src}
          rounded="md"
          className="col-span-7 h-[460px]"
          aria-label={data.images[0].alt}
        />
        <Plate
          src={data.images[1].src}
          rounded="md"
          className="col-span-5 h-[460px]"
          aria-label={data.images[1].alt}
        />
        <Plate
          src={data.images[2].src}
          rounded="md"
          className="col-span-4 h-[340px]"
          aria-label={data.images[2].alt}
        />
        <Plate
          src={data.images[3].src}
          rounded="md"
          className="col-span-4 h-[340px]"
          aria-label={data.images[3].alt}
        />
        <Plate
          src={data.images[4].src}
          rounded="md"
          className="col-span-4 h-[340px]"
          aria-label={data.images[4].alt}
        />
      </div>
    </section>
  );
}

// ─── Guides ───────────────────────────────────────────────────────────────────

function GuidesSection({
  eyebrow,
  heading,
  guides,
}: {
  eyebrow: string;
  heading: string;
  guides: Guide[];
}) {
  return (
    <section className="bg-text-primary text-surface py-24">
      <div className="cd-page">
        <div className="flex items-end justify-between mb-12">
          <div>
            <Tick className="text-action-primary">{eyebrow}</Tick>
            <h2 className="mt-4 font-heading text-h1 font-medium">
              <RichHeading text={heading} />
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {guides.map((g) => (
            <article key={g.name} className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="col-span-5">
                <Plate
                  src={g.image}
                  bw
                  rounded="md"
                  className="w-full aspect-[3/4]"
                  aria-label={g.name}
                />
              </div>
              <div className="col-span-7">
                <h3 className="font-heading text-h3 font-medium">
                  {g.name}
                </h3>
                <Tick as="div" className="mt-2 text-surface/70">
                  {g.role}
                </Tick>
                <p className="mt-4 font-body text-body text-surface/85">
                  {g.bio}
                </p>
                <div className="mt-5 pt-5 border-t border-surface/20">
                  <em className="font-body text-body-lead italic font-normal text-action-primary">
                    &ldquo;{g.quote}&rdquo;
                  </em>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────

function PricingSection({ r }: { r: Retreat }) {
  return (
    <section
      id="pricing"
      className="cd-page py-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="col-span-5">
          <Tick className="text-action-primary">{r.pricingEyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium">
            <RichHeading text={r.pricingHeading} />
          </h2>
          <div className="mt-8 flex items-baseline gap-4">
            <div
              className="font-display text-display-m font-medium text-action-primary"
              style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
            >
              {r.price}
            </div>
            <Tick className="text-text-secondary">{r.priceUnit}</Tick>
          </div>
          <Tick as="div" className="mt-4 text-text-secondary">
            {r.pricingCapacity}
          </Tick>
          <a
            href={r.cta.href}
            className="mt-8 inline-flex items-center font-caption text-action uppercase bg-action-primary text-surface border border-action-primary rounded-full px-7 py-3.5"
          >
            {r.cta.label}
          </a>
        </div>
        <div className="col-span-7">
          <Tick className="text-text-secondary">WHAT&rsquo;S INCLUDED</Tick>
          <Rule variant="thick" className="mt-3 mb-6" />
          <ul className="space-y-4">
            {r.inclusions.map((item, i) => (
              <li
                key={i}
                className="flex gap-4 pb-4 border-b border-border-primary"
              >
                <Tick
                  as="span"
                  className="shrink-0 text-action-primary font-caption text-action font-medium tracking-normal"
                  style={{
                    fontFeatureSettings: '"tnum" 1, "lnum" 1',
                    width: "32px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </Tick>
                <p className="font-body text-body text-text-primary">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Philosophy ───────────────────────────────────────────────────────────────

function PhilosophySection({ r }: { r: Retreat }) {
  return (
    <section className="bg-surface py-28">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 lg:px-8 text-center">
        <Tick className="text-action-primary">{r.philosophyEyebrow}</Tick>
        <h2 className="mt-6 font-heading text-display-m font-medium text-text-primary">
          <RichHeading text={r.philosophyHeading} />
        </h2>
        <div className="mt-10 max-w-[760px] mx-auto space-y-5 text-left">
          <BodyParagraphs text={r.philosophyBody} />
        </div>
        <Rule className="my-12 mx-auto" style={{ maxWidth: "120px" }} />
        <em className="font-body text-h3 italic font-normal text-text-primary block max-w-[820px] mx-auto">
          &ldquo;{r.philosophyQuote}&rdquo;
        </em>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

function FaqItem({ faq, defaultOpen = false }: { faq: Faq; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border-primary">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-6 py-6 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-heading text-h4 font-medium text-text-primary">
          {faq.q}
        </span>
        <span
          className="shrink-0 font-caption text-caption text-action-primary text-center"
          style={{ width: "20px" }}
          aria-hidden
        >
          {open ? "–" : "+"}
        </span>
      </button>
      {open && (
        <div className="pb-7 max-w-[820px]">
          <p className="font-body text-body-lead text-text-secondary">
            {faq.a}
          </p>
        </div>
      )}
    </div>
  );
}

function FaqSection({ r }: { r: Retreat }) {
  return (
    <section className="cd-page py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="col-span-4">
          <Tick className="text-action-primary">{r.faqEyebrow}</Tick>
          <h2 className="mt-4 font-heading text-h1 font-medium sticky top-20">
            <RichHeading text={r.faqHeading} />
          </h2>
        </div>
        <div className="col-span-8">
          <Rule variant="thick" className="mb-2" />
          {r.faqs.map((faq, i) => (
            <FaqItem key={faq.q} faq={faq} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Closing ─────────────────────────────────────────────────────────────────

function Closing({ r }: { r: Retreat }) {
  return (
    <section className="bg-text-primary text-surface py-32">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-display-m font-medium">
          <RichHeading text={r.closingHeading} />
        </h2>
        <a
          href={r.cta.href}
          className="mt-12 inline-flex items-center font-caption text-action uppercase bg-action-primary text-surface border border-action-primary rounded-full px-7 py-3.5"
        >
          {r.cta.label}
        </a>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function ColophonFooter() {
  return (
    <footer className="cd-page py-12 border-t border-border-primary">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="col-span-3 text-action-primary">
          <Wordmark height={28} />
        </div>
        <Tick as="div" className="col-span-3 text-text-secondary">
          Health &amp; wellness, from the north
        </Tick>
        <Tick as="div" className="col-span-3 text-text-secondary">
          wooom@wooom.is
        </Tick>
        <Tick as="div" className="col-span-3 text-right text-text-secondary">
          © 2026 wooom. All rights reserved.
        </Tick>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RetreatPage({ params }: { params: Params }) {
  const { slug } = use(params);
  const r = slug === COUPLES_RETREAT.slug ? COUPLES_RETREAT : COUPLES_RETREAT;

  return (
    <div className="min-h-screen bg-surface text-text-primary font-body">
      <SiteNav />

      <Hero r={r} />

      <AlternatingBlock s={r.whyIceland} number="01" />
      <AlternatingBlock s={r.experience} number="02" bg="cream" />

      <PhotoStrip data={r.homeInMountains} />

      <AlternatingBlock s={r.whoFor} number="03" />
      <AlternatingBlock s={r.privateRetreat} number="04" bg="cream" />

      <PhotoGrid data={r.privateExperience} />

      <AlternatingBlock s={r.whatsDifferent} number="05" />

      <GuidesSection
        eyebrow={r.guidesEyebrow}
        heading={r.guidesHeading}
        guides={r.guides}
      />

      <PricingSection r={r} />
      <PhilosophySection r={r} />
      <FaqSection r={r} />
      <Closing r={r} />
      <ColophonFooter />
    </div>
  );
}
