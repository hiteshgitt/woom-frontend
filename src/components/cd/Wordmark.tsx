import { clsx } from "clsx";

type WordmarkProps = {
  /**
   * Height — number for pixels (e.g. `22`), or any CSS length string
   * (e.g. `"clamp(48px, 12vw, 98px)"`) for responsive sizing.
   * Defaults to 22 to match source.
   */
  height?: number | string;
  /** Use wooom-logo-heavy.svg (bolder weight) for light-on-dark contexts. */
  heavy?: boolean;
  className?: string;
};

export function Wordmark({ height = 22, heavy = false, className }: WordmarkProps) {
  const src = heavy ? "/cd-assets/wooom-logo-heavy.svg" : "/cd-assets/wooom-logo.svg";
  // For numeric heights we also set the height attribute; for CSS-string
  // heights we leave it off so the inline style controls size alone.
  const heightAttr = typeof height === "number" ? height : undefined;
  return (
    // Plain <img> intentionally used instead of next/image — SVG wordmarks don't
    // benefit from Next.js image optimization and the extra wrapper div breaks
    // flex/inline layout in nav contexts.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="wooom"
      height={heightAttr}
      style={{ height }}
      className={clsx("block", className)}
    />
  );
}
