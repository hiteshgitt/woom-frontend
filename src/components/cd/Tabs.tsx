"use client";

import { clsx } from "clsx";
import { useState, type ReactNode } from "react";

type TabItem = { id: string; label: string; content?: ReactNode };

type TabsVariant = "underline" | "pill" | "segmented";

type TabsProps = {
  items: TabItem[];
  defaultActive?: string;
  variant?: TabsVariant;
  className?: string;
};

export function Tabs({ items, defaultActive, variant = "underline", className }: TabsProps) {
  const [active, setActive] = useState(defaultActive ?? items[0]?.id);

  if (variant === "pill") {
    return (
      <div className={clsx("w-full", className)}>
        <div className="inline-flex gap-1.5 flex-wrap">
          {items.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={clsx(
                  "font-body text-action uppercase px-3.5 py-1.5 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:ring-action-primary-soft",
                  on
                    ? "bg-text-primary text-surface border-text-primary"
                    : "bg-surface text-text-primary border-border-primary hover:border-text-primary",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="mt-6 text-text-secondary font-body text-body-sm">
          {items.find((t) => t.id === active)?.content}
        </div>
      </div>
    );
  }

  if (variant === "segmented") {
    return (
      <div className={clsx("w-full", className)}>
        <div className="inline-flex rounded-cd-sm border border-border-primary bg-surface p-[3px]">
          {items.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={clsx(
                  "font-body text-action uppercase px-4 py-1.5 rounded-cd-sm transition-all duration-150",
                  on
                    ? "bg-text-primary text-surface shadow-[0_1px_2px_rgba(10,10,10,0.18)]"
                    : "text-text-secondary hover:text-text-primary",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="mt-6 text-text-secondary font-body text-body-sm">
          {items.find((t) => t.id === active)?.content}
        </div>
      </div>
    );
  }

  // underline (default)
  return (
    <div className={clsx("w-full", className)}>
      <div className="flex items-end gap-7 border-b border-border-primary">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={clsx(
                "relative font-body text-action uppercase pb-3 transition-colors duration-200 focus-visible:outline-none focus-visible:text-text-primary",
                on ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
              )}
            >
              {t.label}
              <span
                aria-hidden="true"
                className={clsx(
                  "absolute left-0 right-0 -bottom-px h-[2px] bg-text-primary transition-transform origin-left duration-200",
                  on ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>
      <div className="mt-6 text-text-secondary font-body text-body-sm">
        {items.find((t) => t.id === active)?.content}
      </div>
    </div>
  );
}
