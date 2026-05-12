"use client";

import { clsx } from "clsx";
import { useState } from "react";

type ToggleProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  forceState?: "default" | "hover" | "focus" | "checked" | "disabled";
  onChange?: (next: boolean) => void;
  label?: string;
  className?: string;
};

export function Toggle({
  checked,
  defaultChecked = false,
  disabled = false,
  forceState,
  onChange,
  label,
  className,
}: ToggleProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;

  const isDisabled = disabled || forceState === "disabled";
  const isChecked = forceState === "checked" ? true : on;

  const handleClick = () => {
    if (isDisabled) return;
    const next = !isChecked;
    setInternal(next);
    onChange?.(next);
  };

  const forcedFocus = forceState === "focus" ? "ring-2 ring-offset-2 ring-offset-surface ring-action-primary-soft" : "";

  return (
    <label className={clsx("inline-flex items-center gap-3 select-none", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={isDisabled}
        onClick={handleClick}
        className={clsx(
          "relative h-[22px] w-[38px] rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:ring-action-primary-soft",
          isChecked
            ? "bg-action-primary border-action-primary"
            : "bg-surface border-border-primary hover:border-text-secondary",
          isDisabled && "opacity-40 pointer-events-none",
          forcedFocus,
        )}
      >
        <span
          aria-hidden="true"
          className={clsx(
            "absolute top-[2px] h-[16px] w-[16px] rounded-full transition-all duration-200",
            isChecked
              ? "left-[18px] bg-surface"
              : "left-[2px] bg-text-primary",
          )}
        />
      </button>
      {label ? (
        <span className="font-body text-body-sm text-text-primary">{label}</span>
      ) : null}
    </label>
  );
}
