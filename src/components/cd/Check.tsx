"use client";

import { clsx } from "clsx";
import { useState } from "react";

type CommonProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  forceState?: "default" | "hover" | "focus" | "checked" | "disabled";
  onChange?: (next: boolean) => void;
  label?: string;
  className?: string;
};

export function Checkbox({
  checked,
  defaultChecked = false,
  disabled = false,
  forceState,
  onChange,
  label,
  className,
}: CommonProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;
  const isDisabled = disabled || forceState === "disabled";
  const isChecked = forceState === "checked" ? true : on;
  const isFocusForced = forceState === "focus";
  const isHoverForced = forceState === "hover";

  const handle = () => {
    if (isDisabled) return;
    const next = !isChecked;
    setInternal(next);
    onChange?.(next);
  };

  return (
    <label className={clsx("inline-flex items-center gap-2.5 select-none cursor-pointer", isDisabled && "pointer-events-none opacity-40", className)}>
      <span
        className={clsx(
          "relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-150",
          isChecked
            ? "bg-action-primary border-action-primary"
            : "bg-surface border-border-primary",
          !isDisabled && !isChecked && "group-hover:border-text-primary hover:border-text-secondary",
          isHoverForced && !isChecked && "!border-text-secondary",
          isFocusForced && "ring-2 ring-offset-2 ring-offset-surface ring-action-primary-soft",
        )}
        onClick={handle}
        role="checkbox"
        aria-checked={isChecked}
        tabIndex={0}
      >
        {isChecked ? (
          <svg viewBox="0 0 12 12" fill="none" className="h-[10px] w-[10px] text-surface" aria-hidden="true">
            <path d="M2 6.2L5 9L10 3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
      {label ? <span className="font-body text-body-sm text-text-primary">{label}</span> : null}
    </label>
  );
}

type RadioProps = CommonProps & { name?: string; value?: string };

export function Radio({ checked, defaultChecked = false, disabled = false, forceState, onChange, label, className }: RadioProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;
  const isDisabled = disabled || forceState === "disabled";
  const isChecked = forceState === "checked" ? true : on;
  const isFocusForced = forceState === "focus";
  const isHoverForced = forceState === "hover";

  const handle = () => {
    if (isDisabled) return;
    setInternal(true);
    onChange?.(true);
  };

  return (
    <label className={clsx("inline-flex items-center gap-2.5 select-none cursor-pointer", isDisabled && "pointer-events-none opacity-40", className)}>
      <span
        className={clsx(
          "relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
          isChecked ? "border-action-primary" : "border-border-primary hover:border-text-secondary",
          isHoverForced && !isChecked && "!border-text-secondary",
          isFocusForced && "ring-2 ring-offset-2 ring-offset-surface ring-action-primary-soft",
        )}
        onClick={handle}
        role="radio"
        aria-checked={isChecked}
        tabIndex={0}
      >
        {isChecked ? <span className="h-[8px] w-[8px] rounded-full bg-action-primary" /> : null}
      </span>
      {label ? <span className="font-body text-body-sm text-text-primary">{label}</span> : null}
    </label>
  );
}
