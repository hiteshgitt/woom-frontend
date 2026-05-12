import { useEffect, useState } from "react";

// Synodic lunar period (one new moon → next) in days. Stable to ~minutes/decade,
// well past the precision this UI cares about.
const LUNAR_PERIOD = 29.530588853;

// Astronomical reference: new moon at 2000-01-06 18:14 UTC.
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/**
 * Lunar phase as a number in [0, 1):
 *   0   = new moon
 *   0.25 = first quarter
 *   0.5 = full moon
 *   0.75 = last quarter
 */
export function computeLunarPhase(date: Date): number {
  const days = (date.getTime() - REFERENCE_NEW_MOON_MS) / MS_PER_DAY;
  return (((days / LUNAR_PERIOD) % 1) + 1) % 1;
}

export function lunarPhaseName(phase: number): string {
  // Bucket boundaries: each "quarter" (new / first / full / last) gets a narrow
  // ~1-day window; the four crescent/gibbous bands fill the rest.
  if (phase < 0.0335 || phase >= 0.9665) return "New moon";
  if (phase < 0.2165) return "Waxing crescent";
  if (phase < 0.2835) return "First quarter";
  if (phase < 0.4665) return "Waxing gibbous";
  if (phase < 0.5335) return "Full moon";
  if (phase < 0.7165) return "Waning gibbous";
  if (phase < 0.7835) return "Last quarter";
  return "Waning crescent";
}

/** Illuminated fraction in [0, 100], rounded. */
export function lunarIllumination(phase: number): number {
  return Math.round(50 * (1 - Math.cos(2 * Math.PI * phase)));
}

/** Days since the most recent new moon. */
export function lunarAgeDays(phase: number): number {
  return phase * LUNAR_PERIOD;
}

export type LunarStripDay = {
  d: string; // "Sat"
  date: string; // "15"
  phase: number;
  today?: true;
};

/**
 * Generate a strip of `total` consecutive days centered around `today`.
 * Default: 6 days back, today, 7 days forward = 14 days.
 */
export function lunarStrip(
  today: Date,
  daysBack = 6,
  total = 14,
): LunarStripDay[] {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - daysBack);

  const todayKey = today.toDateString();

  return Array.from({ length: total }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const isToday = d.toDateString() === todayKey;
    const day: LunarStripDay = {
      d: DAY_NAMES[d.getDay()],
      date: String(d.getDate()),
      phase: computeLunarPhase(d),
    };
    if (isToday) day.today = true;
    return day;
  });
}

/** Format a Date as `DD.MM.YYYY`. */
export function formatDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = String(d.getFullYear());
  return `${dd}.${mm}.${yyyy}`;
}

/**
 * Returns today's Date once the component has mounted on the client.
 * Returns null during SSR + first hydration to keep server/client output
 * identical and avoid hydration mismatches.
 */
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    setToday(new Date());
  }, []);
  return today;
}
