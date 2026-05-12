"use client";

import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, motion, type MotionValue } from "framer-motion";
import { Pill } from "@/components/cd/Pill";
import { Tick } from "@/components/cd/Tick";
import { Wordmark } from "@/components/cd/Wordmark";
import { TopNav } from "@/components/cd/TopNav";
import { NEWS_NAV_ITEMS, NEWS_META } from "@/content/news";
import { formatDate, useToday } from "@/lib/lunar";

type SiteNavProps = {
  /** Scroll threshold past which the nav reveals. Omit for always-visible (default). */
  revealAt?: number;
  /**
   * Scroll-driven motion value (1 → 0) for fading the desktop site label as the
   * LogoFlip wordmark arrives in the nav. Home page only.
   */
  labelOpacity?: MotionValue<number>;
  /**
   * Ref attached to a hidden wordmark slot inside the desktop left area —
   * the destination point for the home page's LogoFlip animation.
   */
  wordmarkSlotRef?: RefObject<HTMLDivElement | null>;
};

const NAV_LINK_CLASS =
  "font-caption text-action uppercase hover:text-action-primary transition-colors";

export function SiteNav({ revealAt, labelOpacity, wordmarkSlotRef }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const today = useToday();
  // SSR + first hydration use the static fallback so the markup matches; the
  // useEffect inside useToday then swaps in today's date on the client.
  const siteLabel = today
    ? `${NEWS_META.siteLabelPrefix} · ${formatDate(today)}`
    : NEWS_META.siteLabel;

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Close on Escape — lightweight a11y nicety.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <TopNav
        revealAt={revealAt}
        left={
          <>
            {/* Mobile: wordmark anchor */}
            <a
              href="/"
              className="block text-action-primary md:hidden"
              aria-label="wooom home"
            >
              <Wordmark height={22} />
            </a>
            {/* Desktop: home mode (labelOpacity provided) shows the fading
                site-label tick + the LogoFlip destination slot. Subpage mode
                shows a static wordmark link back to /. */}
            {labelOpacity ? (
              <div className="hidden md:block relative">
                <motion.span
                  style={{ opacity: labelOpacity }}
                  className="font-caption text-tick uppercase whitespace-nowrap text-text-primary"
                >
                  {siteLabel}
                </motion.span>
                {wordmarkSlotRef && (
                  <div
                    ref={wordmarkSlotRef}
                    aria-hidden
                    className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ visibility: "hidden" }}
                  >
                    <Wordmark height={22} />
                  </div>
                )}
              </div>
            ) : (
              <a
                href="/"
                className="hidden md:block text-text-primary"
                aria-label="wooom home"
              >
                <Wordmark height={22} />
              </a>
            )}
          </>
        }
        center={
          <nav className="hidden md:flex items-center gap-6">
            {NEWS_NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} className={NAV_LINK_CLASS}>
                {item.label}
              </a>
            ))}
          </nav>
        }
        right={
          <>
            {/* Desktop: subscribe pill + lang switch */}
            <div className="hidden md:flex items-center gap-4">
              <Pill variant="fill" className="cursor-pointer">
                {NEWS_META.subscribeCta}
              </Pill>
              <Tick className="text-text-secondary">{NEWS_META.lang}</Tick>
            </div>

            {/* Mobile: subscribe + hamburger */}
            <div className="flex md:hidden items-center gap-3">
              <Pill variant="fill" className="cursor-pointer">
                {NEWS_META.subscribeCta}
              </Pill>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-primary bg-surface text-text-primary cursor-pointer"
              >
                <HamburgerGlyph />
              </button>
            </div>
          </>
        }
      />

      {/* ── Mobile menu sheet ── */}
      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

// ─── Mobile menu sheet ────────────────────────────────────────────────────────

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="mobile-menu-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-text-primary/60 md:hidden"
        aria-hidden
      />

      {/* Panel */}
      <motion.div
        key="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="fixed inset-y-0 right-0 z-[70] w-[88vw] max-w-[360px] bg-surface flex flex-col md:hidden"
      >
        {/* Top row — wordmark + close */}
        <div className="flex items-center justify-between px-6 h-14 border-b border-border-primary">
          <a
            href="/"
            onClick={onClose}
            className="block text-action-primary"
            aria-label="wooom home"
          >
            <Wordmark height={22} />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-primary text-text-primary cursor-pointer"
          >
            <CloseGlyph />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-6 pt-8 pb-10">
          <ul className="space-y-5">
            {NEWS_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={onClose}
                  className="block font-heading text-h3 font-medium text-text-primary hover:text-action-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer CTA */}
        <div className="px-6 pb-8 pt-4 border-t border-border-primary">
          <a
            href="#"
            onClick={onClose}
            className="block w-full text-center font-caption text-action uppercase bg-text-primary text-surface rounded-full px-6 py-3.5"
          >
            {NEWS_META.subscribeCta}
          </a>
        </div>
      </motion.div>
    </>
  );
}

// ─── Glyphs ───────────────────────────────────────────────────────────────────

function HamburgerGlyph() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-[14px] w-[14px]"
      aria-hidden="true"
    >
      <path
        d="M2 4h12M2 8h12M2 12h12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-[12px] w-[12px]"
      aria-hidden="true"
    >
      <path
        d="M3 3l10 10M13 3L3 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
