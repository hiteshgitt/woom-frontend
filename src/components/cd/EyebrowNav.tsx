"use client";

import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";

type EyebrowLinkProps = {
  href: string;
  icon?: ReactNode;
  children: ReactNode;
};

function EyebrowLink({ href, icon, children }: EyebrowLinkProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 h-8 px-3 rounded-[8px] font-caption text-action-sm uppercase text-text-secondary hover:text-action-primary transition-colors cursor-pointer"
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}

/**
 * Editorial eyebrow bar — sits above the SiteNav, only visible at scroll = 0.
 * Slides up on scroll alongside the main nav (see SiteNav for the animation
 * wrapper). Hidden on mobile to keep the bar tight.
 */
export function EyebrowNav() {
  const t = useT();
  return (
    <div className="hidden md:block bg-surface border-b border-border-primary">
      <div className="cd-page h-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <EyebrowLink href="#" icon={<InstagramIcon />}>
            {t("eyebrow.instagram")}
          </EyebrowLink>
          <EyebrowLink href="#" icon={<FacebookIcon />}>
            {t("eyebrow.facebook")}
          </EyebrowLink>
        </div>
        <div className="flex items-center gap-2">
          <EyebrowLink href="mailto:wooom@wooom.is">wooom@wooom.is</EyebrowLink>
          <EyebrowLink href="mailto:wooom@wooom.is">
            {t("eyebrow.advertisers")}
          </EyebrowLink>
        </div>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
    </svg>
  );
}
