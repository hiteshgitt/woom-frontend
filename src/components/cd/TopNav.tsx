"use client";

import { clsx } from "clsx";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useState, type ReactNode } from "react";

type TopNavProps = {
  /** Left slot (typically a Wordmark or site-label tick). */
  left?: ReactNode;
  /** Center slot (typically primary nav links). Omit for a 2-slot layout. */
  center?: ReactNode;
  /** Right slot (typically a CTA pill + lang switch). */
  right?: ReactNode;
  /**
   * Scroll threshold (in px) past which the nav reveals.
   * Omit to render the nav visible from the start (no scroll-reveal).
   */
  revealAt?: number;
  className?: string;
};

export function TopNav({ left, center, right, revealAt, className }: TopNavProps) {
  const isStatic = revealAt === undefined;
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(isStatic);

  // Binary state change as scroll crosses the threshold. Once triggered, the
  // materialize tweens over a fixed duration regardless of scroll speed —
  // this isn't position-encoding (the value of "where you are" inside an
  // 80px fade zone wasn't communicating anything), it's a state change.
  // Matches the source prototype's `.revealed` class-toggle pattern.
  useMotionValueEvent(scrollY, "change", (y) => {
    if (isStatic) return;
    setRevealed(y > revealAt);
  });

  return (
    <motion.div
      initial={false}
      animate={revealed ? "visible" : "hidden"}
      variants={{
        hidden: {
          opacity: 0,
          y: -6,
          filter: "blur(2px)",
          pointerEvents: "none",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          pointerEvents: "auto",
        },
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", bounce: 0, duration: 0.45 }
      }
      style={{ willChange: "transform, opacity, filter" }}
      className={clsx(
        "fixed top-0 left-0 right-0 z-40 bg-surface-glass backdrop-blur-[8px] border-b border-border-primary",
        className,
      )}
    >
      <div className="cd-page h-12 flex items-center justify-between gap-6">
        <div className="flex items-center">{left}</div>
        {center && <div className="flex items-center gap-6">{center}</div>}
        <div className="flex items-center gap-6">{right}</div>
      </div>
    </motion.div>
  );
}
