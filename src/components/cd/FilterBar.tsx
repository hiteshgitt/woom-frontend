import { clsx } from "clsx";
import { Tick } from "./Tick";

export type FilterBarProps = {
  /** Label that precedes the chips (e.g. "Filter:" or "Sort:"). */
  label: string;
  /** Chip options — the active one is filled, others outlined. */
  options: string[];
  /** Currently active option (must match one of `options`). */
  value: string;
  /** Called when the user clicks a different chip. */
  onChange: (next: string) => void;
  /** Optional right-aligned status tick (e.g. "10 posts · sorted by date"). */
  rightLabel?: string;
};

/**
 * Horizontal filter / sort bar — a row of pill-button chips on the left and a
 * status tick on the right, framed by top + bottom rules. Controlled
 * component: parent owns the active value.
 */
export function FilterBar({
  label,
  options,
  value,
  onChange,
  rightLabel,
}: FilterBarProps) {
  return (
    <div className="flex items-center justify-between py-3 mb-8 border-t border-b border-border-primary">
      <div className="flex items-center gap-2 flex-wrap">
        <Tick className="mr-2 text-text-secondary">{label}</Tick>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={clsx(
              "font-caption text-action uppercase px-3 py-1.5 border border-border-primary cursor-pointer transition-colors",
              value === option
                ? "bg-text-primary text-surface"
                : "bg-transparent text-text-primary",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      {rightLabel && <Tick className="text-text-secondary">{rightLabel}</Tick>}
    </div>
  );
}
