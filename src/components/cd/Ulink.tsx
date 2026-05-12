import { clsx } from "clsx";
import type { AnchorHTMLAttributes } from "react";

type UlinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  className?: string;
};

export function Ulink({ className, children, ...rest }: UlinkProps) {
  return (
    <a
      {...rest}
      className={clsx(
        "underline underline-offset-[3px] decoration-1 transition-colors duration-200 hover:text-action-primary",
        className,
      )}
    >
      {children}
    </a>
  );
}
