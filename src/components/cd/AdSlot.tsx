"use client";

import { Tick } from "./Tick";
import { useT } from "@/lib/i18n";

export type AdSlotProps = {
  /** Ad width in pixels (e.g. 310, 300, 980). */
  width: number;
  /** Ad height in pixels (e.g. 400, 250, 100). */
  height: number;
  /** Override the dashed-box label. Defaults to `${width} × ${height}`. */
  label?: string;
  /** Override the eyebrow text above the box. Defaults to t("article.advertisement"). */
  eyebrow?: string;
  /** Pass-through className on the outer wrapper for layout placement. */
  className?: string;
};

/**
 * Ad placeholder — the on-page slot that maps to an actual ad unit. Renders
 * a dashed-border box at the unit's exact pixel dimensions with a tiny
 * eyebrow tick and an interior dimension label.
 *
 * The outer wrapper is constrained to `width` so the eyebrow's left edge
 * aligns with the box's left edge (the unit reads as a tight block). To
 * center the unit inside its parent, pass `className="mx-auto"`.
 *
 * Supported sizes (per the wooom ad spec):
 *   310 × 400 · 300 × 250 · 1018 × 360 · 980 × 100 · 1360 × 180 · 300 × 600
 */
export function AdSlot({
  width,
  height,
  label,
  eyebrow,
  className,
}: AdSlotProps) {
  const t = useT();
  return (
    <div className={className} style={{ width }}>
      <Tick as="div" className="mb-2 text-text-tertiary">
        {eyebrow ?? t("article.advertisement")}
      </Tick>
      <div
        className="flex items-center justify-center border border-dashed border-text-primary/30 bg-surface-soft"
        style={{ width, height }}
      >
        <Tick as="span" className="text-text-tertiary">
          {label ?? `${width} × ${height}`}
        </Tick>
      </div>
    </div>
  );
}
