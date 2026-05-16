import { clsx } from "clsx";
import { Plate } from "./Plate";
import { Tick } from "./Tick";

export type ArticleImageProps = {
  src: string;
  caption: string;
  /** Right-aligned meta tick (e.g. "PLATE 02/06" on the hero). */
  meta?: string;
  /** Image height in pixels. Defaults to 360 (in-body); use 680 for hero. */
  height?: number;
  /** CSS aspect-ratio (e.g. "4/3", "3/2"). When set, overrides height — image scales with column width. */
  aspect?: string;
  className?: string;
};

export function ArticleImage({
  src,
  caption,
  meta,
  height = 360,
  aspect,
  className,
}: ArticleImageProps) {
  return (
    <figure className={className}>
      <Plate
        src={src}
        className="w-full"
        style={aspect ? { aspectRatio: aspect } : { height: `${height}px` }}
      />
      <figcaption
        className={clsx(
          "mt-3",
          meta && "flex items-center justify-between",
        )}
      >
        <Tick as="span" className="text-text-secondary">
          {caption}
        </Tick>
        {meta && (
          <Tick as="span" className="text-text-secondary">
            {meta}
          </Tick>
        )}
      </figcaption>
    </figure>
  );
}
