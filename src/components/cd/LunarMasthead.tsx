import { Tick } from "./Tick";
import { MoonGlyph } from "./MoonGlyph";
import type { LunarPanelDay } from "./LunarPanel";

export type LunarMastheadToday = {
  /** 0–1 — illuminated fraction, drives the MoonGlyph. */
  phase: number;
  /** Phase name, e.g. "Waning crescent". */
  name: string;
  /** Illumination percent, e.g. "6%". */
  illum: string;
  /** Age string, e.g. "27 d". */
  age: string;
};

export type LunarMastheadProps = {
  /** Today's lunar data — moon glyph, phase name, illumination, age. */
  today: LunarMastheadToday;
  /** 14-day strip data; one entry should be marked today: true. */
  strip: LunarPanelDay[];
  /** Caption above the strip, left side. */
  stripLabel: string;
  /** Caption above the strip, right side (next full moon, etc.). */
  fullMoonLabel: string;
};

/**
 * Compact lunar widget — designed for a masthead right-slot or a narrow
 * editorial rail. Pairs a 92px moon glyph with today's phase name,
 * illumination percent, and a 14-day strip with today marked in rust.
 * Sibling of <LunarPanel /> (the full editorial variant).
 */
export function LunarMasthead({
  today,
  strip,
  stripLabel,
  fullMoonLabel,
}: LunarMastheadProps) {
  return (
    <div className="border border-border-primary bg-surface rounded-[14px] overflow-hidden">
      {/* Top: moon glyph · today status */}
      <div className="flex items-center gap-5 p-5">
        <div className="shrink-0">
          <MoonGlyph phase={today.phase} size={92} />
        </div>
        <div className="flex-1 min-w-0">
          <Tick className="text-action-primary">
            Today · {today.age} after new moon
          </Tick>
          <div className="mt-1.5 font-heading text-h3 font-medium">
            {today.name}
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div
              className="font-display text-display-m font-medium text-action-primary"
              style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
            >
              {today.illum}
            </div>
            <Tick className="text-text-secondary">illuminated</Tick>
          </div>
        </div>
      </div>

      {/* 14-day strip */}
      <div className="px-5 py-4 border-t border-border-primary">
        <div className="flex items-center justify-between mb-3 gap-3">
          <Tick className="text-text-secondary truncate">{stripLabel}</Tick>
          <Tick className="text-text-secondary shrink-0">{fullMoonLabel}</Tick>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: "repeat(14, 1fr)" }}
        >
          {strip.map((s) => (
            <div key={`${s.date}-${s.d}`} className="text-center">
              <div
                className="mx-auto inline-block p-[2px]"
                style={{
                  border: s.today
                    ? "1.5px solid var(--action-primary)"
                    : "1px solid transparent",
                }}
              >
                <MoonGlyph phase={s.phase} size={18} />
              </div>
              <Tick
                as="div"
                className="mt-1"
                style={{
                  color: s.today
                    ? "var(--action-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {s.date} {s.d}
              </Tick>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
