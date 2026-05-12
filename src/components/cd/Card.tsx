import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type CardVariant = "surface" | "outlined" | "ghost" | "inverse";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
  interactive?: boolean;
  forceState?: "default" | "hover" | "focus";
  padding?: "none" | "sm" | "md" | "lg";
};

const variants: Record<CardVariant, string> = {
  surface: "bg-surface border border-border-primary",
  outlined: "bg-transparent border border-text-primary",
  ghost: "bg-surface-soft border border-transparent",
  inverse: "bg-text-primary text-surface border border-text-primary",
};

const paddings = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  variant = "surface",
  interactive = false,
  forceState,
  padding = "md",
  className,
  children,
  ...rest
}: CardProps) {
  const interactiveClasses = interactive
    ? "transition-all duration-200 cursor-pointer hover:border-text-primary hover:-translate-y-0.5 hover:shadow-lg"
    : "";

  const forced =
    forceState === "hover"
      ? "!border-text-primary !-translate-y-0.5 !shadow-lg"
      : forceState === "focus"
        ? "ring-2 ring-offset-2 ring-offset-surface ring-action-primary-soft"
        : "";

  return (
    <div
      {...rest}
      className={clsx(
        "rounded-[14px]",
        variants[variant],
        paddings[padding],
        interactiveClasses,
        forced,
        className,
      )}
    >
      {children}
    </div>
  );
}
