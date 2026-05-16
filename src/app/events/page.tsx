import { Tick } from "@/components/cd/Tick";
import { SiteNav } from "@/components/cd/SiteNav";
import { EventCard } from "@/components/cd/EventCard";
import { Colophon } from "@/components/cd/Colophon";
import { EVENTS, formatIsk } from "@/content/events";

export default function EventsIndexPage() {
  return (
    <div className="bg-surface text-text-primary font-body">
      <SiteNav />

      {/* Header */}
      <section className="cd-page pt-32 pb-14">
        <Tick as="div" className="text-action-primary mb-6">
          Events · curated · paid placement
        </Tick>
        <h1 className="font-display text-display-l font-medium">
          What&apos;s on.
        </h1>
        <p className="mt-8 font-body text-body-lead text-text-secondary max-w-[680px]">
          Yoga, walks, workshops, meetups and ceremonies — published by
          practitioners, hosts and venues across Iceland. Every listing is
          moderated. To advertise an event, get in touch.
        </p>
      </section>

      {/* Grid */}
      <section className="cd-page pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
          {EVENTS.map((event) => (
            <EventCard
              key={event.slug}
              href={`/event/${event.slug}`}
              image={event.image}
              title={event.title}
              type={event.type}
              timeLabel={event.timeLabel}
              location={event.location}
              priceLabel={
                event.priceIsk === undefined ? "Free" : formatIsk(event.priceIsk)
              }
            />
          ))}
        </div>
      </section>

      <Colophon />
    </div>
  );
}
