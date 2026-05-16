"use client";

import { Tick } from "./Tick";
import { Rule } from "./Rule";
import { useT } from "@/lib/i18n";

export type TocEntry = { id: string; label: string };
export type ArticleAction = { label: string };

export type ArticleLeftRailProps = {
  author: string;
  toc: TocEntry[];
  /** Index of the entry to highlight. Defaults to 0 (first item). */
  activeIndex?: number;
  /** Action buttons rendered below the TOC. Defaults to a single "Listen" entry. */
  actions?: ArticleAction[];
  /** Stick offset from viewport top. Defaults to 80px (top-20). */
  stickyTop?: string;
};

const SHARE_LINKS: { label: string; href: string; path: string }[] = [
  {
    label: "Share on X",
    href: "#",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    label: "Share on Facebook",
    href: "#",
    path: "M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z",
  },
  {
    label: "Share on Pinterest",
    href: "#",
    path: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.137.893 2.738a.36.36 0 0 1 .083.345c-.091.379-.293 1.193-.333 1.36-.053.219-.173.265-.4.16-1.495-.696-2.43-2.881-2.43-4.638 0-3.776 2.744-7.246 7.913-7.246 4.154 0 7.385 2.96 7.385 6.916 0 4.128-2.604 7.45-6.215 7.45-1.214 0-2.354-.629-2.744-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0Z",
  },
  {
    label: "Share by email",
    href: "#",
    path: "M0 3v18h24V3H0Zm21.518 2L12 12.713 2.482 5h19.036ZM2 19V6.21l9.385 7.605a1 1 0 0 0 1.23 0L22 6.21V19H2Z",
  },
];

const DEFAULT_ACTIONS: ArticleAction[] = [{ label: "♫ Listen · 42m" }];

export function ArticleLeftRail({
  author,
  toc,
  activeIndex = 0,
  actions = DEFAULT_ACTIONS,
  stickyTop = "top-20",
}: ArticleLeftRailProps) {
  const t = useT();
  return (
    <div className={`sticky ${stickyTop} self-start`}>
      <Tick as="div" className="mb-2 text-text-secondary">
        {t("article.author")}
      </Tick>
      <div className="font-body text-body-sm font-medium text-text-primary">
        {author}
      </div>

      <Tick as="div" className="mt-6 mb-3 text-text-secondary">
        {t("cta.share")}
      </Tick>
      <div className="flex items-center gap-2 mb-6">
        {SHARE_LINKS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            className="w-9 h-9 flex items-center justify-center border border-border-primary text-text-primary hover:text-action-primary hover:border-action-primary transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d={s.path} />
            </svg>
          </a>
        ))}
      </div>

      <Rule variant="thin" className="mb-6" />

      <Tick as="div" className="mb-3 text-text-secondary">
        {t("article.inThisPiece")}
      </Tick>
      <ol className="space-y-2.5">
        {toc.map((item, i) => (
          <li key={item.id} className="flex items-baseline gap-2 text-body-sm">
            <Tick as="span" className="text-text-tertiary">
              {String(i + 1).padStart(2, "0")}
            </Tick>
            <a
              href={`#${item.id}`}
              className={
                i === activeIndex
                  ? "text-action-primary"
                  : "text-text-primary hover:text-action-primary transition-colors"
              }
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>

      {actions.length > 0 && (
        <>
          <Rule variant="thin" className="my-6" />
          <Tick as="div" className="mb-3 text-text-secondary">
            Actions
          </Tick>
          <div className="flex flex-col gap-2">
            {actions.map((a, i) => (
              <button
                key={i}
                className="text-left py-1 hover:text-action-primary transition-colors"
              >
                <Tick as="span">{a.label}</Tick>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
