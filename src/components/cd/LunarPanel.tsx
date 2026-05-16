import { Tick } from "./Tick";
import { Ulink } from "./Ulink";
import { MoonGlyph } from "./MoonGlyph";

export type LunarPanelToday = {
  /** Header strip label, e.g. "Lunar cycle · week of 21.04.2026" */
  label: string;
  /** Header strip coords, e.g. "Reykjavík · 64°08′ N · 21°56′ W" */
  coords: string;
  /** 0–1 — illuminated fraction, drives MoonGlyph */
  phase: number;
  /** Age string, e.g. "5 d" */
  age: string;
  /** Phase name, e.g. "Waxing crescent" */
  name: string;
  /** Illumination percent, e.g. "32%" */
  illum: string;
  /** Moonrise time, e.g. "10:48" */
  rise: string;
  /** Moonset time, e.g. "01:22" */
  set: string;
  /** Next full date, e.g. "01.05" */
  nextFull: string;
  /** Days until next full, e.g. "+10 d" */
  nextFullDays: string;
};

export type LunarPanelDay = {
  d: string;
  date: string;
  phase: number;
  today?: boolean;
};

export type LunarPanelProps = {
  /** Editorial eyebrow above the heading (uppercase tick). */
  eyebrow: string;
  /** Main heading; supports `\n` for hard line breaks. */
  heading: string;
  /** Body paragraph below the heading. */
  body: string;
  /** Inline-link CTA label. */
  ctaLabel: string;
  ctaHref?: string;
  /** Today's lunar data — drives the right-hand widget. */
  today: LunarPanelToday;
  /** 14-day strip data; one entry centered on `today: true`. */
  strip: LunarPanelDay[];
  /** Strip caption left, e.g. "Fourteen days · new moon → first quarter → full" */
  stripLabel: string;
  /** Strip caption right, e.g. "04.05 full moon" */
  fullMoonLabel: string;
};

/**
 * Full editorial lunar section — editorial intro column on the left, the
 * LunarWide widget (header, big moon, today panel, rise/set/next-full stack,
 * 14-day strip) on the right. Originally a full-width band on the home page;
 * preserved as a reusable section for retreat, ritual, or natural-rhythm
 * contexts.
 */
export function LunarPanel({
  eyebrow,
  heading,
  body,
  ctaLabel,
  ctaHref = "#",
  today,
  strip,
  stripLabel,
  fullMoonLabel,
}: LunarPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="col-span-12 md:col-span-4">
        <Tick className="text-action-primary">{eyebrow}</Tick>
        <h2 className="mt-4 font-heading text-h1 font-medium whitespace-pre-line">
          {heading}
        </h2>
        <p className="mt-5 text-text-secondary text-body">{body}</p>
        <Ulink
          href={ctaHref}
          className="font-caption text-action uppercase text-action-primary mt-6 inline-block"
        >
          {ctaLabel}
        </Ulink>
      </div>
      <div className="col-span-12 md:col-span-8">
        <div className="border border-border-primary bg-surface rounded-[20px] overflow-hidden">
          <div className="flex justify-between items-center px-[18px] py-3 border-b border-border-primary bg-text-primary text-surface">
            <Tick>{today.label}</Tick>
            <Tick style={{ opacity: 0.7 }}>{today.coords}</Tick>
          </div>

          <div
            className="grid border-b border-border-primary"
            style={{ gridTemplateColumns: "220px 1fr 260px" }}
          >
            <div className="p-7 flex items-center justify-center border-r border-border-primary">
              <MoonGlyph phase={today.phase} size={170} />
            </div>
            <div className="px-8 py-7 flex flex-col justify-center border-r border-border-primary">
              <Tick className="text-action-primary">
                Today · {today.age} after new moon
              </Tick>
              <div className="mt-3 font-heading text-h2 font-medium">
                {today.name}
              </div>
              <div className="flex items-baseline gap-4 mt-[18px]">
                <div
                  className="font-display text-display-m font-medium text-action-primary"
                  style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
                >
                  {today.illum}
                </div>
                <Tick className="text-text-secondary">illuminated</Tick>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="px-5 py-3.5 border-b border-border-primary flex justify-between items-baseline">
                <Tick className="text-text-secondary">Moonrise</Tick>
                <span className="font-body text-body-lead font-medium">
                  {today.rise}
                </span>
              </div>
              <div className="px-5 py-3.5 border-b border-border-primary flex justify-between items-baseline">
                <Tick className="text-text-secondary">Moonset</Tick>
                <span className="font-body text-body-lead font-medium">
                  {today.set}
                </span>
              </div>
              <div className="px-5 py-3.5 flex justify-between items-baseline">
                <Tick className="text-text-secondary">Next full</Tick>
                <span className="font-body text-body-lead font-medium">
                  {today.nextFull}{" "}
                  <Tick className="text-text-secondary ml-1.5">
                    {today.nextFullDays}
                  </Tick>
                </span>
              </div>
            </div>
          </div>

          <div className="px-7 py-[22px]">
            <div className="flex items-center justify-between mb-4">
              <Tick className="text-text-secondary">{stripLabel}</Tick>
              <Tick className="text-text-secondary">{fullMoonLabel}</Tick>
            </div>
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: "repeat(14, 1fr)" }}
            >
              {strip.map((s) => (
                <div key={`${s.date}-${s.d}`} className="text-center">
                  <div
                    className="mx-auto inline-block p-[3px]"
                    style={{
                      border: s.today
                        ? "1.5px solid var(--action-primary)"
                        : "1px solid transparent",
                    }}
                  >
                    <MoonGlyph phase={s.phase} size={44} />
                  </div>
                  <Tick
                    as="div"
                    className="mt-2"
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
      </div>
    </div>
  );
}
