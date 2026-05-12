import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type PillVariant = "default" | "fill" | "accent";

type PillProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: PillVariant;
  rounded?: "full" | "none";
};

export function Pill({
  variant = "default",
  rounded = "full",
  className,
  children,
  ...rest
}: PillProps) {
  const base =
    "inline-flex items-center gap-1.5 px-3 py-1.5 border text-action font-caption uppercase";
  const roundClass = rounded === "full" ? "rounded-full" : "rounded-none";
  const variantClass =
    variant === "fill"
      ? "bg-text-primary text-surface border-text-primary"
      : variant === "accent"
        ? "bg-action-primary text-surface border-action-primary"
        : "bg-surface text-text-primary border-border-primary";
  return (
    <span {...rest} className={clsx(base, roundClass, variantClass, className)}>
      {children}
    </span>
  );
}
