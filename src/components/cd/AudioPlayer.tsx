"use client";

import { Tick } from "./Tick";
import { useT } from "@/lib/i18n";

export type AudioPlayerProps = {
  /** Uppercase tick label above the player. Defaults to t("audio.eyebrow"). */
  eyebrow?: string;
  /** Primary line, e.g. "Narrated · 42 min". */
  title: string;
  /** Secondary line, e.g. "by the author". */
  byline: string;
  /** Current playhead, e.g. "00:00". Defaults to "00:00". */
  timeStart?: string;
  /** Total duration, e.g. "42:10". */
  timeEnd: string;
  /** Click handler for the play button. */
  onPlay?: () => void;
};

/**
 * Compact narration widget for long-form articles. Dark surface, rust play
 * button, hairline progress strip. Designed for the article right rail —
 * fits within a 341px max width.
 */
export function AudioPlayer({
  eyebrow,
  title,
  byline,
  timeStart = "00:00",
  timeEnd,
  onPlay,
}: AudioPlayerProps) {
  const t = useT();
  return (
    <div className="max-w-[341px]">
      <div className="p-5 bg-text-primary text-surface">
        <Tick as="div" className="mb-3 text-text-tertiary">
          {eyebrow ?? t("audio.eyebrow")}
        </Tick>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPlay}
            aria-label={t("audio.playAria")}
            className="w-11 h-11 rounded-full bg-action-primary text-surface flex items-center justify-center text-body-lead cursor-pointer hover:bg-action-primary-hover transition-colors"
          >
            ▶
          </button>
          <div className="flex-1">
            <div className="text-body-sm font-medium">{title}</div>
            <Tick as="div" className="mt-0.5 text-text-tertiary">
              {byline}
            </Tick>
          </div>
        </div>
        <Tick as="div" className="mt-4 text-text-tertiary">
          {timeStart} ───────────── {timeEnd}
        </Tick>
      </div>
    </div>
  );
}
