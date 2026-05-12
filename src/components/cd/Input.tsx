"use client";

import { clsx } from "clsx";
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
} from "react";

type FieldState = "default" | "hover" | "focus" | "error" | "disabled";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  forceState?: FieldState;
  error?: boolean;
};

const base =
  "w-full font-body text-body-sm text-text-primary placeholder:text-text-tertiary bg-surface border rounded-cd-sm px-3.5 py-2.5 transition-all duration-150 focus:outline-none";

function stateClasses(state: FieldState | undefined, error: boolean) {
  if (error || state === "error") {
    return "!border-destructive !ring-2 !ring-destructive-soft";
  }
  if (state === "hover") return "!border-text-secondary";
  if (state === "focus") return "!border-action-primary !ring-2 !ring-action-primary-soft";
  if (state === "disabled") return "!bg-surface-hover !text-text-tertiary !pointer-events-none";
  return "border-border-primary hover:border-text-secondary focus:border-action-primary focus:ring-2 focus:ring-action-primary-soft";
}

export function Input({ forceState, error = false, disabled, className, ...rest }: InputProps) {
  const isDisabled = disabled || forceState === "disabled";
  return (
    <input
      {...rest}
      disabled={isDisabled}
      className={clsx(base, stateClasses(forceState, error), isDisabled && "disabled:bg-surface-hover disabled:text-text-tertiary", className)}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  forceState?: FieldState;
  error?: boolean;
};

export function Textarea({ forceState, error = false, disabled, className, ...rest }: TextareaProps) {
  const isDisabled = disabled || forceState === "disabled";
  return (
    <textarea
      {...rest}
      disabled={isDisabled}
      className={clsx(base, "min-h-[92px] resize-y", stateClasses(forceState, error), isDisabled && "disabled:bg-surface-hover disabled:text-text-tertiary", className)}
    />
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  forceState?: FieldState;
  error?: boolean;
};

export function Select({ forceState, error = false, disabled, className, children, ...rest }: SelectProps) {
  const isDisabled = disabled || forceState === "disabled";
  return (
    <div className="relative w-full">
      <select
        {...rest}
        disabled={isDisabled}
        className={clsx(
          base,
          "appearance-none pr-9",
          stateClasses(forceState, error),
          isDisabled && "disabled:bg-surface-hover disabled:text-text-tertiary",
          className,
        )}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 8"
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-3 h-2 text-text-secondary"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      >
        <path d="M1 1.5L6 6.5L11 1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
