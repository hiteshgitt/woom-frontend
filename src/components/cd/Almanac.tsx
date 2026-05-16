"use client";

import { Tick } from "./Tick";
import { MoonGlyph } from "./MoonGlyph";
import {
  useToday,
  formatDate,
  computeLunarPhase,
  lunarPhaseName,
  lunarIllumination,
} from "@/lib/lunar";

export type AlmanacProps = {
  /** Small rust eyebrow above the block. Default "Today". */
  eyebrow?: string;
  /** Location string in the bottom tick. Default Reykjavík with coords. */
  coords?: string;
  /** Moon glyph pixel size. Default 28. */
  glyphSize?: number;
};

/**
 * Live almanac block — today's date, current lunar phase glyph with name
 * and illumination, location coords. Designed as a small printed-almanac
 * box for footer or sidebar use. Hydration-safe: SSR + first client render
 * show stable placeholders, then `useEffect` swaps in live data.
 */
export function Almanac({
  eyebrow = "Today",
  coords = "Reykjavík · 64°08′ N · 21°56′ W",
  glyphSize = 28,
}: AlmanacProps) {
  const now = useToday();
  const phase = now ? computeLunarPhase(now) : 0.18;
  const phaseName = now ? lunarPhaseName(phase) : "Waxing crescent";
  const illum = now ? lunarIllumination(phase) : "32%";
  const dateLabel = now ? formatDate(now) : "DD.MM.YYYY";

  return (
    <div>
      <Tick as="div" className="text-action-primary mb-5">
        {eyebrow}
      </Tick>
      <div className="font-body text-body text-text-primary mb-3">
        {dateLabel}
      </div>
      <div className="flex items-center gap-3 mb-3">
        <MoonGlyph phase={phase} size={glyphSize} />
        <div className="font-body text-body-sm text-text-secondary">
          {phaseName} · {illum} illum.
        </div>
      </div>
      <Tick as="div" className="text-text-tertiary">
        {coords}
      </Tick>
    </div>
  );
}
