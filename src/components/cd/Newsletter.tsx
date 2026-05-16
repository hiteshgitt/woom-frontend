"use client";

import { clsx } from "clsx";
import { Tick } from "./Tick";

export type NewsletterProps = {
  /** "dark" — bg-text-primary (home page). "light" — bg-surface (article, category). */
  variant?: "dark" | "light";
  eyebrow: string;
  headingLine1: string;
  headingLine2?: string;
  /** Render headingLine2 in italic action-primary (category-style accent). */
  headingLine2Italic?: boolean;
  /** Heading type-scale token. Defaults to "h1" (56px). Use "display-m" for louder placement. */
  headingSize?: "h1" | "display-m";
  /** Optional supporting paragraph (max-width 540px). Light variant only. */
  body?: string;
  placeholder: string;
  cta: string;
  note: string;
  /** Extra classes on the outer <section>. Useful for top/bottom border rules. */
  className?: string;
};

export function Newsletter({
  variant = "light",
  eyebrow,
  headingLine1,
  headingLine2,
  headingLine2Italic = false,
  headingSize = "h1",
  body,
  placeholder,
  cta,
  note,
  className,
}: NewsletterProps) {
  const isDark = variant === "dark";

  const sectionClass = clsx(
    "cd-page py-20",
    isDark && "bg-text-primary text-surface",
    className,
  );
  const headingClass = clsx(
    "mt-4 font-display font-medium whitespace-pre-line",
    headingSize === "display-m" ? "text-display-m" : "text-h1",
    isDark && "text-surface",
  );

  const inputWrapperClass = clsx(
    "flex items-stretch overflow-hidden rounded-[14px] border",
    isDark ? "border-surface/30" : "border-border-primary",
  );
  const inputClass = clsx(
    "flex-1 bg-transparent outline-none px-4 py-3 text-body-sm font-body",
    isDark
      ? "text-surface placeholder:text-surface/50"
      : "text-text-primary placeholder:text-text-tertiary",
  );
  const buttonClass = clsx(
    "px-5 font-caption text-action uppercase cursor-pointer bg-action-primary text-surface",
  );
  const noteClass = clsx(
    "mt-3",
    isDark ? "text-surface/60" : "text-text-secondary",
  );

  return (
    <section className={sectionClass}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-7">
          <Tick className="text-action-primary">{eyebrow}</Tick>
          <h2 className={headingClass}>
            {headingLine1}
            {headingLine2 && (
              <>
                <br />
                {headingLine2Italic ? (
                  <span className="italic text-action-primary">
                    {headingLine2}
                  </span>
                ) : (
                  headingLine2
                )}
              </>
            )}
          </h2>
          {body && (
            <p
              className={clsx(
                "mt-6 font-body text-body max-w-[540px]",
                isDark ? "text-surface/80" : "text-text-secondary",
              )}
            >
              {body}
            </p>
          )}
        </div>
        <div className="col-span-12 md:col-span-5">
          <form
            className={inputWrapperClass}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder={placeholder}
              className={inputClass}
            />
            <button type="submit" className={buttonClass}>
              {cta}
            </button>
          </form>
          <Tick className={noteClass}>{note}</Tick>
        </div>
      </div>
    </section>
  );
}
