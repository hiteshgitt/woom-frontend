import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type TickProps = HTMLAttributes<HTMLSpanElement> & {
  as?: "span" | "div" | "p" | "dt" | "dd";
};

export function Tick({ as: Tag = "span", className, children, ...rest }: TickProps) {
  return (
    <Tag
      {...rest}
      className={clsx(
        "font-caption text-tick uppercase",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
