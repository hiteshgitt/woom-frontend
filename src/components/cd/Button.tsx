"use client";

import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "ghost"
  | "text"
  | "destructive";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  forceState?: "default" | "hover" | "focus" | "active" | "disabled";
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 font-body font-medium uppercase text-action transition-all duration-200 cursor-pointer select-none focus-visible:outline-none";

// Button sizes vary in height and padding only; text size is fixed at the
// interactive minimum (text-action = 14px) per the design system.
const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 rounded-cd-sm",
  md: "h-10 px-5 rounded-cd-sm",
  lg: "h-12 px-7 rounded-cd-md",
};

const variants: Record<
  ButtonVariant,
  {
    rest: string;
    hover: string;
    focus: string;
    active: string;
    disabled: string;
  }
> = {
  primary: {
    rest: "bg-action-primary text-surface border border-action-primary",
    hover: "hover:bg-action-primary-hover hover:border-action-primary-hover",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-primary focus-visible:ring-offset-surface",
    active: "active:scale-[0.98]",
    disabled: "disabled:opacity-40 disabled:pointer-events-none",
  },
  ghost: {
    rest: "bg-transparent text-text-primary border border-border-primary",
    hover: "hover:border-text-primary hover:bg-surface-hover",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-primary-soft focus-visible:ring-offset-surface",
    active: "active:scale-[0.98]",
    disabled: "disabled:opacity-40 disabled:pointer-events-none",
  },
  text: {
    rest: "bg-transparent text-text-primary border border-transparent underline underline-offset-4 decoration-1",
    hover: "hover:text-action-primary hover:decoration-action-primary",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-primary-soft focus-visible:ring-offset-surface",
    active: "active:scale-[0.98]",
    disabled: "disabled:opacity-40 disabled:pointer-events-none",
  },
  destructive: {
    rest: "bg-destructive text-surface border border-destructive",
    hover: "hover:bg-destructive-hover hover:border-destructive-hover",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-destructive focus-visible:ring-offset-surface",
    active: "active:scale-[0.98]",
    disabled: "disabled:opacity-40 disabled:pointer-events-none",
  },
};

// Forced-state classes paint the visual without requiring real interaction —
// used in the design system page to show every state side-by-side.
function forcedStateClasses(variant: ButtonVariant, state: NonNullable<ButtonProps["forceState"]>) {
  if (state === "default") return "";
  if (state === "hover") {
    switch (variant) {
      case "primary":
        return "!bg-action-primary-hover !border-action-primary-hover";
      case "ghost":
        return "!border-text-primary !bg-surface-hover";
      case "text":
        return "!text-action-primary !decoration-action-primary";
      case "destructive":
        return "!bg-destructive-hover !border-destructive-hover";
    }
  }
  if (state === "focus") {
    return "ring-2 ring-offset-2 ring-offset-surface " +
      (variant === "primary"
        ? "ring-action-primary"
        : variant === "destructive"
          ? "ring-destructive"
          : "ring-action-primary-soft");
  }
  if (state === "active") return "!scale-[0.98]";
  if (state === "disabled") return "!opacity-40 !pointer-events-none";
  return "";
}

export function Button({
  variant = "primary",
  size = "md",
  forceState,
  iconLeft,
  iconRight,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const v = variants[variant];
  const forced = forceState ? forcedStateClasses(variant, forceState) : "";
  const isDisabled = disabled || forceState === "disabled";

  return (
    <button
      {...rest}
      disabled={isDisabled}
      className={clsx(
        base,
        sizes[size],
        v.rest,
        v.hover,
        v.focus,
        v.active,
        v.disabled,
        forced,
        className,
      )}
    >
      {iconLeft ? <span className="-ml-0.5 flex">{iconLeft}</span> : null}
      <span>{children}</span>
      {iconRight ? <span className="-mr-0.5 flex">{iconRight}</span> : null}
    </button>
  );
}
