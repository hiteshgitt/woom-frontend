"use client";

import { clsx } from "clsx";
import { Wordmark } from "./Wordmark";
import { Tick } from "./Tick";
import { Input } from "./Input";
import { Button } from "./Button";
import { Almanac } from "./Almanac";

// ─── Footer content (hardcoded, prototype-stable) ─────────────────────────────
// Per the current placeholder direction, Colophon ships with its content
// declared inline. If a consumer needs to customize later, lift these arrays
// to props with these as defaults.

const DESKS_LINKS = [
  { label: "Mind", href: "/category/mind" },
  { label: "Body", href: "/category/body" },
  { label: "Spirit", href: "/category/spirit" },
  { label: "Health", href: "/category/health" },
  { label: "Relationship", href: "/category/relationship" },
];

const SITE_LINKS = [
  { label: "About", href: "#" },
  { label: "Contact", href: "mailto:wooom@wooom.is" },
  { label: "Advertising", href: "mailto:wooom@wooom.is" },
  { label: "Events", href: "/events" },
  { label: "Retreats", href: "/retreat/couples" },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "https://www.wooom.is/privacy" },
  { label: "Cookies", href: "#" },
  { label: "IS / EN", href: "#" },
];

export type ColophonProps = {
  className?: string;
};

export function Colophon({ className }: ColophonProps = {}) {
  return (
    <footer className={clsx("bg-surface text-text-primary", className)}>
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
            <a href="/" className="block text-action-primary">
              <Wordmark height={32} />
            </a>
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
              {DESKS_LINKS.map((l) => (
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
              {SITE_LINKS.map((l) => (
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
            <Almanac />
          </div>
        </div>

        <div className="h-px bg-border-primary mb-5" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Tick as="div" className="text-text-tertiary">
            © 2026 wooom · Set in Space Grotesk and Jost
          </Tick>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="font-caption text-action uppercase text-text-secondary hover:text-action-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
