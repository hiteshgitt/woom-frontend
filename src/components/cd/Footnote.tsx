"use client";

import { Tick } from "./Tick";
import { Rule } from "./Rule";
import { useT } from "@/lib/i18n";

// ─── Inline reference (in body copy) ────────────────────────────────────────

export type FootnoteRefProps = { n: number };

export function FootnoteRef({ n }: FootnoteRefProps) {
  return (
    <sup className="font-caption font-medium text-caption ml-0.5">
      <a href={`#fn-${n}`} className="text-text-primary hover:text-action-primary">
        {n}
      </a>
    </sup>
  );
}

// ─── Reference list (article footer) ────────────────────────────────────────

export type FootnoteEntry = { n: number; text: string; emText?: string };

export type FootnoteListProps = {
  footnotes: FootnoteEntry[];
  /** Heading label above the list. Defaults to t("article.footnotes"). */
  label?: string;
  /** Render a thin rule above the heading. Defaults to true. */
  withRule?: boolean;
};

export function FootnoteList({
  footnotes,
  label,
  withRule = true,
}: FootnoteListProps) {
  const t = useT();
  return (
    <>
      {withRule && <Rule variant="thin" className="mt-16 mb-6" />}
      <Tick as="div" className="mb-3">
        {label ?? t("article.footnotes")}
      </Tick>
      <ol className="space-y-3 text-body-sm text-text-secondary font-body list-decimal pl-5">
        {footnotes.map((fn) => (
          <li key={fn.n} id={`fn-${fn.n}`}>
            <sup className="text-action-primary font-medium text-caption px-0.5">
              {fn.n}
            </sup>
            {fn.text}
            {fn.emText && <em>{fn.emText}</em>}
          </li>
        ))}
      </ol>
    </>
  );
}
