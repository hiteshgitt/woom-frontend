import { use } from "react";
import { notFound } from "next/navigation";
import { Tick } from "@/components/cd/Tick";
import { Plate } from "@/components/cd/Plate";
import { Button } from "@/components/cd/Button";
import { SiteNav } from "@/components/cd/SiteNav";
import { Colophon } from "@/components/cd/Colophon";
import { findEvent, formatIsk } from "@/content/events";

type Params = Promise<{ slug: string }>;

export default function EventPage({ params }: { params: Params }) {
  const { slug } = use(params);
  const event = findEvent(slug);
  if (!event) notFound();

  const priceLabel =
    event.priceIsk === undefined ? "Free event" : formatIsk(event.priceIsk);
  const ctaLabel =
    event.priceIsk === undefined ? "Reserve a place →" : "Book a ticket →";

  return (
    <div className="bg-surface text-text-primary font-body">
      <SiteNav />

      {/* Header */}
      <section className="cd-page pt-32 pb-10">
        <Tick as="div" className="text-action-primary mb-6">
          {event.type} · Event
        </Tick>
        <h1 className="font-display text-display-l font-medium whitespace-pre-line">
          {event.title}
        </h1>
        <div className="mt-8 flex items-center flex-wrap gap-x-6 gap-y-2 text-text-secondary">
          <Tick as="span">{event.timeLabel}</Tick>
          <Tick as="span">·</Tick>
          <Tick as="span">{event.location}</Tick>
          <Tick as="span">·</Tick>
          <Tick as="span">{priceLabel}</Tick>
        </div>
      </section>

      {/* Hero image */}
      <section className="cd-page">
        <Plate src={event.image} className="w-full h-[480px]" />
      </section>

      {/* Body + sidebar */}
      <section className="cd-page pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Description + creator */}
          <article className="md:col-span-8">
            <p className="font-body text-body-lead text-text-primary">
              {event.description}
            </p>

            <div className="mt-14 pt-10 border-t border-border-primary">
              <Tick as="div" className="text-text-tertiary mb-4">
                Hosted by
              </Tick>
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-full bg-border-primary flex items-center justify-center font-body italic text-body-lead text-text-primary shrink-0">
                  {event.creator.name[0]}
                </div>
                <div className="flex-1">
                  <div className="font-heading text-h3 font-medium text-text-primary">
                    {event.creator.name}
                  </div>
                  {event.creator.role && (
                    <Tick as="div" className="text-text-secondary mt-1">
                      {event.creator.role}
                    </Tick>
                  )}
                  {event.creator.bio && (
                    <p className="mt-3 font-body text-body-sm text-text-secondary">
                      {event.creator.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </article>

          {/* Right rail — sticky event meta + CTA */}
          <aside className="md:col-span-4">
            <div className="sticky top-28 self-start border border-border-primary rounded-[12px] p-6 bg-surface-soft">
              <Tick as="div" className="text-text-tertiary mb-4">
                Event details
              </Tick>
              <dl className="space-y-4">
                <div>
                  <Tick as="dt" className="text-text-secondary">When</Tick>
                  <dd className="mt-1 font-body text-body font-medium text-text-primary">
                    {event.timeLabel}
                  </dd>
                </div>
                <div>
                  <Tick as="dt" className="text-text-secondary">Where</Tick>
                  <dd className="mt-1 font-body text-body font-medium text-text-primary">
                    {event.location}
                  </dd>
                </div>
                <div>
                  <Tick as="dt" className="text-text-secondary">Type</Tick>
                  <dd className="mt-1 font-body text-body font-medium text-text-primary">
                    {event.type}
                  </dd>
                </div>
                <div>
                  <Tick as="dt" className="text-text-secondary">Price</Tick>
                  <dd className="mt-1 font-display text-h2 font-medium text-action-primary">
                    {priceLabel}
                  </dd>
                </div>
              </dl>
              <Button variant="primary" size="md" className="w-full mt-6 justify-center">
                {ctaLabel}
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <Colophon />
    </div>
  );
}
