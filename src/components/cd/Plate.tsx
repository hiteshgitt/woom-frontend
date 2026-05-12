import { clsx } from "clsx";
import type { CSSProperties, HTMLAttributes } from "react";

type PlateVariant = "default" | "hero";

type PlateProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * One of:
   * — a filename in /public/cd-assets/ (e.g. "img-mountains.jpg")
   * — an absolute path under /public (e.g. "/retreat/hero-bg.png")
   * — a full remote URL starting with http(s):// (e.g. Unsplash)
   */
  src: string;
  variant?: PlateVariant;
  /** Apply grayscale filter (used for portraits + editor cards). */
  bw?: boolean;
  rounded?: "sm" | "md" | "lg" | "none";
};

export function Plate({
  src,
  variant = "default",
  bw = false,
  rounded = "sm",
  className,
  style,
  children,
  ...rest
}: PlateProps) {
  const roundClass = {
    sm: "rounded-[8px]",
    md: "rounded-[14px]",
    lg: "rounded-[20px]",
    none: "",
  }[rounded];

  const base = "relative bg-cover bg-center overflow-hidden";
  const bwClass = bw ? "grayscale contrast-[1.05]" : "";
  const overlay =
    variant === "hero"
      ? "after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(10,10,10,0.15)_0%,rgba(10,10,10,0.05)_40%,rgba(10,10,10,0.55)_100%)]"
      : "";

  const isRemote = /^https?:\/\//.test(src);
  const isAbsolute = src.startsWith("/");
  const resolvedSrc = isRemote || isAbsolute ? src : `/cd-assets/${src}`;
  const mergedStyle: CSSProperties = {
    backgroundImage: `url('${resolvedSrc}')`,
    ...style,
  };

  return (
    <div
      {...rest}
      style={mergedStyle}
      className={clsx(base, roundClass, bwClass, overlay, className)}
    >
      {children ? <div className="absolute inset-0 z-[1]">{children}</div> : null}
    </div>
  );
}
