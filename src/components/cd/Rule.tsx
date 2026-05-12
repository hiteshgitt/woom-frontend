import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type RuleProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "thin" | "thick";
};

export function Rule({ variant = "default", className, ...rest }: RuleProps) {
  const bg = variant === "thin" ? "bg-border-secondary" : "bg-border-primary";
  const height = variant === "thick" ? "h-[4px]" : "h-px";
  return (
    <div
      {...rest}
      aria-hidden="true"
      className={clsx(height, bg, "w-full", className)}
    />
  );
}
