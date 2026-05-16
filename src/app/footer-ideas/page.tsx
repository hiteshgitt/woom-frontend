"use client";

import type { ReactNode } from "react";
import { SiteNav } from "@/components/cd/SiteNav";
import { Tick } from "@/components/cd/Tick";
import { Wordmark } from "@/components/cd/Wordmark";
import { Input } from "@/components/cd/Input";
import { Button } from "@/components/cd/Button";
import { Almanac } from "@/components/cd/Almanac";

// ─── Link lists (shared content across concepts) ─────────────────────────────

const READ_LINKS = [
  { label: "Mind", href: "/category/mind" },
  { label: "Body", href: "/category/body" },
  { label: "Spirit", href: "/category/spirit" },
  { label: "Health", href: "/category/health" },
  { label: "Relationship", href: "/category/relationship" },
  { label: "Events", href: "/events" },
  { label: "Retreats", href: "/retreat/couples" },
];

const WOOOM_LINKS = [
  { label: "About", href: "#" },
  { label: "Contact", href: "mailto:wooom@wooom.is" },
  { label: "Advertising", href: "mailto:wooom@wooom.is" },
  { label: "Privacy", href: "https://www.wooom.is/privacy" },
  { label: "Cookies", href: "#" },
  { label: "Íslenska", href: "#" },
];

// ─── Concept A — The colophon ────────────────────────────────────────────────
// Ink band. Big rust wordmark + manifesto on the left, two narrow link
// columns on the right. Hairline. A real prose colophon paragraph naming
// editors, place, and set-in fonts. Hairline. Legal tick.
//
// Reference register: Granta, n+1, Paris Review website. Literary.

function ConceptA() {
  return (
    <footer className="bg-text-primary text-surface">
      <div className="cd-page pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-6">
            <Wordmark height={64} className="text-action-primary" />
            <p className="mt-8 font-heading text-h2 text-surface max-w-[18ch]">
              Health & wellness,
              <br />
              from the north.
            </p>
          </div>

          <div className="md:col-span-3">
            <Tick as="div" className="text-surface/45 mb-5">
              Read
            </Tick>
            <ul className="space-y-2.5">
              {READ_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-body text-body text-surface hover:text-action-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <Tick as="div" className="text-surface/45 mb-5">
              Wooom
            </Tick>
            <ul className="space-y-2.5">
              {WOOOM_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-body text-body text-surface hover:text-action-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px bg-surface/15 mb-10" />

        <p className="font-body text-body text-surface/75 max-w-[58ch] mb-10">
          wooom is an independent journal of slow living, founded in
          Reykjavík in 2024. New writing every Friday. Letters and pitches to{" "}
          <a
            href="mailto:wooom@wooom.is"
            className="text-surface underline underline-offset-4 hover:text-action-primary"
          >
            wooom@wooom.is
          </a>
          .
        </p>

        <div className="h-px bg-surface/15 mb-6" />

        <Tick as="div" className="text-surface/40">
          © 2026 wooom · Reykjavík · 64°08′ N · 21°56′ W · Set in Space
          Grotesk and Jost
        </Tick>
      </div>
    </footer>
  );
}

// ─── Concept B — The fold ────────────────────────────────────────────────────
// Warm-12 band, Sunday-letter prompt on the left, two link columns on the
// right. Would replace the standalone <Newsletter> section above on category
// pages — three warm-12 bands stacking becomes the page's bottom voice
// (PullQuote → EventStrip → Footer).
//
// Reference register: Healthline, The Cut, NYT. Newsletter-led.

function ConceptB() {
  return (
    <footer className="bg-warm-12 text-text-primary">
      <div className="cd-page pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-7 md:pr-12">
            <Wordmark height={36} className="text-action-primary" />
            <Tick as="div" className="text-text-secondary mt-10 mb-3">
              The Sunday letter · one email a week
            </Tick>
            <h2 className="font-heading text-h2 text-text-primary mb-5 max-w-[22ch]">
              Letters from the north,
              <span className="italic text-action-primary"> slowly written.</span>
            </h2>
            <p className="font-body text-body text-text-secondary max-w-[58ch] mb-6">
              One email on Sunday mornings. Long reads from the week, a
              recipe, the moon, one quiet practice. Unsubscribe any time.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-[480px]"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="you@wherever.is"
                className="flex-1"
              />
              <Button variant="primary" size="md">
                Subscribe →
              </Button>
            </form>
            <Tick as="div" className="text-text-tertiary mt-4">
              Joined by 12,400 readers · written by hand
            </Tick>
          </div>

          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <Tick as="div" className="text-text-tertiary mb-5">
                  Read
                </Tick>
                <ul className="space-y-2.5">
                  {READ_LINKS.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Tick as="div" className="text-text-tertiary mb-5">
                  Wooom
                </Tick>
                <ul className="space-y-2.5">
                  {WOOOM_LINKS.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-border-primary mb-6" />

        <Tick as="div" className="text-text-tertiary">
          © 2026 wooom · Reykjavík · 64°08′ N · 21°56′ W · Set in Space
          Grotesk and Jost
        </Tick>
      </div>
    </footer>
  );
}

// ─── Concept C — Almanac + Letter ────────────────────────────────────────────
// The blend: warm-12 newsletter band on top (Sunday letter prompt + input +
// Subscribe), then a cream 4-col main footer below — wordmark, Desks, The
// site, and a live <Almanac /> in the rightmost column. Privacy / Cookies /
// IS-EN sit in the bottom tick row, not in a column.
//
// Structurally: this replaces the standalone <Newsletter> section above on
// category pages — the warm-12 band continues the page's bottom voice
// (PullQuote → EventStrip → Newsletter-band) and the cream main footer
// flows below as the formal sign-off.

function ConceptC() {
  return (
    <footer className="bg-surface text-text-primary">
      {/* Newsletter band — warm-12 */}
      <div className="bg-warm-12">
        <div className="cd-page py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-7 md:pr-12">
              <Tick as="div" className="text-text-secondary mb-3">
                Newsletter
              </Tick>
              <h2 className="font-heading text-h2 text-text-primary mb-4 max-w-[22ch]">
                Subscribe to our
                <span className="italic text-action-primary"> newsletter.</span>
              </h2>
              <p className="font-body text-body text-text-secondary max-w-[56ch]">
                Get the latest from wooom in your inbox. Unsubscribe any time.
              </p>
            </div>
            <div className="md:col-span-5">
              <form
                className="flex flex-col sm:flex-row gap-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input
                  type="email"
                  placeholder="you@wherever.is"
                  className="flex-1"
                />
                <Button variant="primary" size="md">
                  Subscribe →
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-col colophon — cream */}
      <div className="cd-page pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-3">
            <Wordmark height={32} className="text-action-primary" />
            <p className="mt-6 font-body text-body-sm text-text-secondary max-w-[24ch]">
              Health & wellness.
            </p>
            <Tick as="div" className="text-text-tertiary mt-6">
              wooom.is · Reykjavík
            </Tick>
          </div>

          <div className="md:col-span-3">
            <Tick as="div" className="text-action-primary mb-5">
              Desks
            </Tick>
            <ul className="space-y-2.5">
              {READ_LINKS.slice(0, 5).map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <Tick as="div" className="text-action-primary mb-5">
              The site
            </Tick>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="mailto:wooom@wooom.is"
                  className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="mailto:wooom@wooom.is"
                  className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                >
                  Advertising
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="/retreat/couples"
                  className="font-body text-body text-text-primary hover:text-action-primary transition-colors"
                >
                  Retreats
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <Almanac />
          </div>
        </div>

        <div className="h-px bg-border-primary mb-5" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Tick as="div" className="text-text-tertiary">
            © 2026 wooom · Set in Space Grotesk and Jost
          </Tick>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a
                href="https://www.wooom.is/privacy"
                className="font-caption text-action uppercase text-text-secondary hover:text-action-primary transition-colors"
              >
                Privacy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-caption text-action uppercase text-text-secondary hover:text-action-primary transition-colors"
              >
                Cookies
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-caption text-action uppercase text-text-secondary hover:text-action-primary transition-colors"
              >
                IS / EN
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

// ─── Concept D — Quiet sign-off ──────────────────────────────────────────────
// Single narrow centered column on ink. All chrome inline in prose form,
// separated by mid-dots. Maximum quiet. Risk: may disappear; included as the
// range endpoint to show how distilled the brand can go.
//
// Reference register: Granta print colophon, McSweeney's last page.

function ConceptD() {
  return (
    <footer className="bg-text-primary text-surface">
      <div className="mx-auto max-w-[560px] px-6 pt-20 pb-12 text-center">
        <div className="flex justify-center">
          <Wordmark height={44} className="text-action-primary" />
        </div>
        <p className="mt-8 font-body text-body text-surface/80">
          Health & wellness, from the north.
        </p>

        <div className="h-px bg-surface/15 my-10" />

        <p className="font-body text-body text-surface/80 leading-relaxed">
          <a
            href="#"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            About wooom
          </a>
          {" · "}
          <a
            href="mailto:wooom@wooom.is"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            Contact us
          </a>
          {" · "}
          <a
            href="mailto:wooom@wooom.is"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            Advertising
          </a>
          {" · "}
          <a
            href="https://www.wooom.is/privacy"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            Privacy
          </a>
          {" · "}
          <a
            href="#"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            Cookies
          </a>
          {" · "}
          <a
            href="#"
            className="text-surface hover:text-action-primary underline underline-offset-4 transition-colors"
          >
            Íslenska
          </a>
        </p>

        <p className="mt-8 font-body text-body-sm text-surface/60">
          Letters to wooom@wooom.is. Reykjavík · 64°08′ N · 21°56′ W.
        </p>

        <div className="h-px bg-surface/15 my-10" />

        <Tick as="div" className="text-surface/40">
          © 2026 wooom · New writing every Friday · Set in Space Grotesk and Jost
        </Tick>
      </div>
    </footer>
  );
}

// ─── Page chrome ─────────────────────────────────────────────────────────────

function ConceptCard({
  letter,
  title,
  oneLiner,
  surfaceLabel,
  densityLabel,
  reference,
  children,
}: {
  letter: "A" | "B" | "C" | "D";
  title: string;
  oneLiner: string;
  surfaceLabel: string;
  densityLabel: string;
  reference: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-24">
      <div className="cd-page pb-10 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <Tick as="div" className="text-action-primary mb-3">
              Concept {letter}
            </Tick>
            <h2 className="font-heading text-display-m font-medium text-text-primary">
              {title}
            </h2>
            <p className="mt-4 max-w-[60ch] font-body text-body-lead text-text-secondary">
              {oneLiner}
            </p>
          </div>
          <div className="md:col-span-4">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <Tick as="dt" className="text-text-tertiary">Surface</Tick>
              <Tick as="dd" className="text-text-primary">{surfaceLabel}</Tick>
              <Tick as="dt" className="text-text-tertiary">Density</Tick>
              <Tick as="dd" className="text-text-primary">{densityLabel}</Tick>
              <Tick as="dt" className="text-text-tertiary">Reference</Tick>
              <Tick as="dd" className="text-text-primary">{reference}</Tick>
            </dl>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function FooterIdeasPage() {
  return (
    <div className="bg-surface text-text-primary font-body min-h-screen">
      <SiteNav />

      <section className="cd-page pt-32 pb-16">
        <Tick as="div" className="text-action-primary mb-4">
          Design exploration · 15.05.2026
        </Tick>
        <h1 className="font-heading text-display-l font-medium text-text-primary">
          Four footers.
        </h1>
        <p className="mt-6 max-w-[64ch] font-body text-body-lead text-text-secondary">
          Pick a direction. The concepts diverge on tone (ink vs cream), on
          composition (gridded vs asymmetric vs narrow), and on density
          (almanac-rich vs distilled). One is editorial-literary; one rides
          the warm-12 band already on the page; one turns the footer into a
          live almanac no other editorial site has; one is the print
          colophon, as quiet as the brand will go.
        </p>
        <p className="mt-4 max-w-[64ch] font-body text-body-sm text-text-tertiary">
          Note: on category pages there are already two warm-12 bands above
          the footer (PullQuote and EventStrip). Concept B adds a third on
          purpose; concepts A, C, and D break that tone.
        </p>
      </section>

      <div className="h-px bg-border-primary mx-6 md:mx-12 mb-12" />

      <ConceptCard
        letter="A"
        title="The colophon."
        oneLiner="Ink band. Asymmetric. A real prose colophon naming the editors, the place, and the fonts. Reads like the last page of a literary quarterly."
        surfaceLabel="bg-text-primary (ink)"
        densityLabel="High — wordmark + manifesto + 2 link columns + prose + legal"
        reference="Granta, n+1, Paris Review"
      >
        <ConceptA />
      </ConceptCard>

      <ConceptCard
        letter="B"
        title="The fold."
        oneLiner="Warm-12 band, Sunday-letter prompt left, two link columns right. Built to replace the standalone Newsletter section above on category pages — three warm-12 bands become the page's bottom voice."
        surfaceLabel="bg-warm-12 (cream-warm)"
        densityLabel="Medium-high — newsletter + 2 link columns + legal"
        reference="Healthline, The Cut, NYT"
      >
        <ConceptB />
      </ConceptCard>

      <ConceptCard
        letter="C"
        title="Almanac + letter."
        oneLiner="The blend. Warm-12 newsletter band on top, then a cream 4-col main footer below with Wordmark, Desks, The site, and a live Almanac (today's date, lunar phase glyph, Reykjavík coords). Replaces the standalone Newsletter section above on category pages — the page concludes in a single coherent footer block."
        surfaceLabel="warm-12 newsletter + cream colophon"
        densityLabel="High — newsletter band + 4 cols (Wordmark / Desks / Site / Almanac) + legal"
        reference="Healthline + NYT print almanac"
      >
        <ConceptC />
      </ConceptCard>

      <ConceptCard
        letter="D"
        title="Quiet sign-off."
        oneLiner="Single narrow centered column on ink. All chrome inline in prose, separated by mid-dots. The print-colophon endpoint of the range — included so the quietest option is visible."
        surfaceLabel="bg-text-primary (ink)"
        densityLabel="Low — narrow centered, prose-form links"
        reference="Granta print colophon, McSweeney's"
      >
        <ConceptD />
      </ConceptCard>
    </div>
  );
}
