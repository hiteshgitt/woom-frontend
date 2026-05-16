import { Tick } from "./Tick";

export type PullQuoteProps = {
  text: string;
  attribution: string;
};

/**
 * Editorial pull-quote — full-bleed warm-12 band with centered italic Display
 * H3 text and a rust attribution tick below. Used between sections (e.g.
 * between the category featured post and the index grid).
 */
export function PullQuote({ text, attribution }: PullQuoteProps) {
  return (
    <section className="py-20 bg-warm-12">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-display text-h3 italic text-text-primary">{text}</p>
        <Tick as="div" className="mt-8 text-action-primary">
          {attribution}
        </Tick>
      </div>
    </section>
  );
}
