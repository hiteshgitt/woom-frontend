import { clsx } from "clsx";

export type CalloutQuoteProps = {
  text: string;
  className?: string;
};

export function CalloutQuote({ text, className }: CalloutQuoteProps) {
  return (
    <blockquote
      className={clsx(
        "border-l-4 border-action-primary pl-6 py-1",
        className,
      )}
    >
      <p className="font-heading text-h4 font-normal m-0">{text}</p>
    </blockquote>
  );
}
