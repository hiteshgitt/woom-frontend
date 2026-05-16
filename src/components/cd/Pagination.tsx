"use client";

import { Pill } from "./Pill";
import { Tick } from "./Tick";
import { useT } from "@/lib/i18n";

export type PaginationProps = {
  /** Status tick on the left, e.g. "Showing 1–6 of 112 posts · archive back to 2023" */
  info: string;
  /** Label for the previous-page button. Defaults to t("home.newer"). */
  prevLabel?: string;
  prevHref?: string;
  /** Label for the next-page button. Defaults to t("home.older"). */
  nextLabel?: string;
  nextHref?: string;
};

/**
 * Pagination row at the bottom of an article index — status tick on the left,
 * Newer/Older pill buttons on the right. The "Older" button uses the filled
 * variant (the loudest pixel, since reading newer→older is the default flow).
 */
export function Pagination({
  info,
  prevLabel,
  prevHref,
  nextLabel,
  nextHref,
}: PaginationProps) {
  const t = useT();
  const prev = prevLabel ?? t("home.newer");
  const next = nextLabel ?? t("home.older");
  return (
    <div className="flex items-center justify-between mt-10 pt-5 border-t border-border-primary">
      <Tick className="text-text-secondary">{info}</Tick>
      <div className="flex items-center gap-2">
        {prevHref ? (
          <a href={prevHref}>
            <Pill variant="default">{prev}</Pill>
          </a>
        ) : (
          <Pill variant="default">{prev}</Pill>
        )}
        {nextHref ? (
          <a href={nextHref}>
            <Pill variant="fill">{next}</Pill>
          </a>
        ) : (
          <Pill variant="fill">{next}</Pill>
        )}
      </div>
    </div>
  );
}
