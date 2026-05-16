import { Plate } from "./Plate";
import { Tick } from "./Tick";

export type EventCardProps = {
  href: string;
  image: string;
  /** Headline (e.g. "Sunrise yoga at Þingvellir."). */
  title: string;
  /** Event type label (e.g. "Yoga", "Walk", "Meetup"). Rendered as a rust tick. */
  type: string;
  /** Pre-formatted time, e.g. "20 May · 06:30". */
  timeLabel: string;
  /** Short location label, e.g. "Þingvellir National Park". */
  location: string;
  /** Optional price tag — shown on the meta strip when present. */
  priceLabel?: string;
};

/**
 * Card for a single event — used inside <EventStrip /> on home / sections,
 * and as a list item on the /events index page. Layout mirrors <BlogCard />
 * for visual rhythm: image on top, meta strip (type · time), title H3, and a
 * location tick beneath. Optional price tag joins the meta strip when set.
 */
export function EventCard({
  href,
  image,
  title,
  type,
  timeLabel,
  location,
  priceLabel,
}: EventCardProps) {
  return (
    <a href={href} className="group flex flex-col cursor-pointer">
      <Plate src={image} className="w-full h-[240px]" />
      <div className="pt-5 flex flex-col flex-1">
        <div className="flex items-center flex-wrap mb-3">
          <Tick as="span" className="text-action-primary">{type}</Tick>
          <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
          <Tick as="span" className="text-text-secondary">{timeLabel}</Tick>
          {priceLabel && (
            <>
              <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
              <Tick as="span" className="text-text-secondary">{priceLabel}</Tick>
            </>
          )}
        </div>
        <h3 className="font-heading text-h3 font-medium text-text-primary group-hover:text-action-primary transition-colors">
          {title}
        </h3>
        <Tick as="div" className="mt-3 text-text-secondary">{location}</Tick>
      </div>
    </a>
  );
}
