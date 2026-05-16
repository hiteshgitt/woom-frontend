"use client";

import { Tick } from "./Tick";
import { Plate } from "./Plate";
import { useT } from "@/lib/i18n";

export type FeaturedPostProps = {
  /** Article URL */
  href: string;
  /** Image URL for the hero plate */
  image: string;
  /** Category accent (e.g. "Mind") — rendered in the right-column meta strip */
  category: string;
  /** Article title (H2) */
  title: string;
  /** Article excerpt under the H2 */
  excerpt: string;
  /** Italic pull-quote overlaid on the image */
  quote: string;
  /** Read time, no units (e.g. "14") */
  readTime: string;
  /** Article date (e.g. "09.04.26") */
  date: string;
};

export function FeaturedPost({
  href,
  image,
  category,
  title,
  excerpt,
  quote,
  readTime,
  date,
}: FeaturedPostProps) {
  const t = useT();
  return (
    <section className="cd-page pt-4 pb-16">
      <a
        href={href}
        className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
      >
        <div className="col-span-7">
          <Plate
            src={image}
            variant="hero"
            className="w-full"
            style={{ height: "520px" }}
          >
            <div className="absolute bottom-5 left-5 right-5 z-[2] text-surface">
              <p
                className="font-body text-body-lead italic max-w-[60%]"
                style={{ opacity: 0.95 }}
              >
                {quote}
              </p>
            </div>
          </Plate>
        </div>

        <div className="col-span-5 pt-2">
          <div className="flex items-center gap-3 mb-6">
            <Tick as="span" className="text-action-primary">
              {category}
            </Tick>
            <Tick as="span" className="text-text-secondary">
              ·
            </Tick>
            <Tick as="span" className="text-text-secondary">
              {date}
            </Tick>
            <Tick as="span" className="text-text-secondary">
              ·
            </Tick>
            <Tick as="span" className="text-text-secondary">
              {readTime} {t("meta.minRead")}
            </Tick>
          </div>
          <h2 className="font-display text-display-m font-medium text-text-primary group-hover:text-action-primary transition-colors">
            {title}
          </h2>
          <p className="mt-6 font-body text-body-lead text-text-secondary">
            {excerpt}
          </p>
        </div>
      </a>
    </section>
  );
}
