"use client";

import { Tick } from "./Tick";
import { Plate } from "./Plate";
import { useT } from "@/lib/i18n";

export type RankedItem = {
  /** Stable id for React key. */
  id: string;
  /** Image source (filename in /cd-assets/, or full URL). */
  image: string;
  category: string;
  date: string;
  title: string;
  /** Read time in minutes (string so "12" stays as-is) */
  read: string;
  /** Anchor href for the row. */
  href?: string;
};

export type RankedColumnProps = {
  title: string;
  items: RankedItem[];
};

export function RankedColumn({ title, items }: RankedColumnProps) {
  return (
    <div>
      <h3 className="mb-4 font-heading text-h3 font-medium leading-none">
        {title}
      </h3>
      <div className="border-t border-border-primary">
        {items.map((item, i) => (
          <RankedItemRow key={item.id} item={item} rank={i + 1} />
        ))}
      </div>
    </div>
  );
}

function RankedItemRow({ item, rank }: { item: RankedItem; rank: number }) {
  const t = useT();
  return (
    <a
      href={item.href ?? "#"}
      className="group flex items-start gap-4 py-4 border-b border-border-primary"
    >
      <div
        className="font-display text-h3 font-medium shrink-0 text-action-primary"
        style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1', width: "40px" }}
      >
        {String(rank).padStart(2, "0")}
      </div>
      <Plate src={item.image} className="shrink-0 w-[96px] aspect-[4/3]" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center">
          <Tick as="span" className="text-action-primary">{item.category}</Tick>
          <Tick as="span" className="mx-1.5 text-text-secondary">·</Tick>
          <Tick as="span" className="text-text-secondary">{item.date}</Tick>
          <Tick as="span" className="mx-1.5 text-text-secondary">·</Tick>
          <Tick as="span" className="text-text-secondary">{item.read} {t("meta.min")}</Tick>
        </div>
        <div className="mt-1.5 font-body text-body font-medium group-hover:text-action-primary transition-colors">
          {item.title}
        </div>
      </div>
    </a>
  );
}
