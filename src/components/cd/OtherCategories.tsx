import { Tick } from "./Tick";

export type OtherCategoriesItem = {
  /** English / display name (e.g. "Body"). */
  en: string;
  /** Local-language name shown in the numbered eyebrow (e.g. "Líkami"). */
  is: string;
  href: string;
  desc: string;
};

export type OtherCategoriesProps = {
  /** Small rust-tinted eyebrow above the heading. */
  eyebrow: string;
  /** Heading text before the italic accent (e.g. "Browse the other "). */
  headingPrefix: string;
  /** Italic rust accent inside the heading (e.g. "desks"). */
  headingAccent: string;
  /** Supporting body copy in the right column. */
  subtext: string;
  /** Cross-link cards rendered in a 3-up grid. */
  items: OtherCategoriesItem[];
};

/**
 * Full-bleed dark band that cross-links from one category page to the others.
 * Eyebrow + H1 with italic accent on the left, supporting copy on the right,
 * then a 3-up grid of numbered link cards each with a local-language label,
 * the English name, an arrow, and a short description.
 */
export function OtherCategories({
  eyebrow,
  headingPrefix,
  headingAccent,
  subtext,
  items,
}: OtherCategoriesProps) {
  return (
    <section className="py-24 bg-text-primary text-surface">
      <div className="cd-page">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14 items-end">
          <div className="col-span-8">
            <Tick as="div" className="text-action-primary">{eyebrow}</Tick>
            <h2 className="mt-4 font-heading text-h1 font-medium">
              {headingPrefix}
              <span className="italic text-action-primary">{headingAccent}</span>
              .
            </h2>
          </div>
          <div className="col-span-4 text-surface/70">
            <p className="font-body text-body-sm">{subtext}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((c, i) => (
            <a
              key={i}
              href={c.href}
              className="block group border-t border-surface/20 pt-5"
            >
              <Tick as="div" className="text-surface/50">
                {String(i + 2).padStart(2, "0")} · {c.is.toUpperCase()}
              </Tick>
              <div className="flex items-baseline justify-between mt-2">
                <div className="font-heading text-h2 font-medium leading-none">
                  {c.en}
                </div>
                <Tick as="span" className="text-action-primary">→</Tick>
              </div>
              <p className="mt-3 font-body text-body-sm text-surface/65">
                {c.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
