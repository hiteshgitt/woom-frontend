"use client";

import { useRef } from "react";
import { EventCard, type EventCardProps } from "./EventCard";
import { Ulink } from "./Ulink";
import { useT } from "@/lib/i18n";

export type EventStripItem = EventCardProps;

export type EventStripProps = {
  /** Section heading, e.g. "Events near you" or "Coming up". */
  title: string;
  /** Optional short eyebrow / kicker above the title. */
  eyebrow?: string;
  /** Card data — one entry per visible event. */
  items: EventStripItem[];
  /** Destination of the "See all" link in the header. */
  seeAllHref?: string;
  /** Link label. Defaults to "See all". */
  seeAllLabel?: string;
  /** Card width in pixels — drives how many fit per viewport and the arrow scroll step. */
  cardWidth?: number;
};

/**
 * Horizontal strip of events with a section header (title + "See all" link)
 * and prev / next arrow controls. Cards scroll natively via the browser with
 * CSS scroll-snap; arrows scroll the container by one card width using
 * `scrollBy`. Designed to drop into a page section without additional chrome.
 */
export function EventStrip({
  title,
  eyebrow,
  items,
  seeAllHref = "#",
  seeAllLabel,
  cardWidth = 320,
}: EventStripProps) {
  const t = useT();
  const seeAll = seeAllLabel ?? t("cta.seeAll");
  const scrollRef = useRef<HTMLDivElement>(null);
  const GAP = 24;

  const scrollByStep = (direction: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (cardWidth + GAP), behavior: "smooth" });
  };

  return (
    <section>
      {/* Header */}
      <div className="flex items-end justify-between gap-6 mb-8 flex-wrap">
        <div className="flex items-baseline gap-6 flex-wrap">
          {eyebrow && (
            <span className="font-caption text-tick uppercase text-action-primary block w-full">
              {eyebrow}
            </span>
          )}
          <h2 className="font-heading text-h1 font-medium text-text-primary">
            {title}
          </h2>
          <Ulink
            href={seeAllHref}
            className="font-caption text-action uppercase text-action-primary"
          >
            {seeAll}
          </Ulink>
        </div>
        <div className="flex items-center gap-2">
          <ArrowButton onClick={() => scrollByStep(-1)} direction="prev" />
          <ArrowButton onClick={() => scrollByStep(1)} direction="next" />
        </div>
      </div>

      {/* Strip */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4"
        style={{ gap: GAP, scrollbarWidth: "thin" }}
      >
        {items.map((item) => (
          <div
            key={item.href}
            className="snap-start flex-shrink-0"
            style={{ width: cardWidth }}
          >
            <EventCard {...item} />
          </div>
        ))}
      </div>
    </section>
  );
}

function ArrowButton({
  onClick,
  direction,
}: {
  onClick: () => void;
  direction: "prev" | "next";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous events" : "Next events"}
      className="h-10 w-10 flex items-center justify-center rounded-full border border-border-primary text-text-primary hover:border-action-primary hover:text-action-primary transition-colors cursor-pointer"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4"
        aria-hidden="true"
      >
        {direction === "prev" ? (
          <path
            d="M12 4l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M8 4l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
