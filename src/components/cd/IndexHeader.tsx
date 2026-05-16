import { Tick } from "./Tick";
import { Ulink } from "./Ulink";

export type IndexHeaderProps = {
  /** Small uppercase eyebrow above the heading. */
  eyebrow: string;
  /** First (or only) line of the H2 heading. */
  headingLine1: string;
  /** Optional second line — renders after a <br>. */
  headingLine2?: string;
  /** Short description in the right column. */
  description: string;
  /** Optional "View all →" link rendered below the description. */
  viewAllLabel?: string;
  viewAllHref?: string;
};

/**
 * Two-column section header for an article index — eyebrow + big H2 on the
 * left (col-span 8), description + optional "View all" link on the right
 * (col-span 4). Used at the top of the home page index grid.
 */
export function IndexHeader({
  eyebrow,
  headingLine1,
  headingLine2,
  description,
  viewAllLabel,
  viewAllHref,
}: IndexHeaderProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-end">
      <div className="col-span-12 md:col-span-8">
        <Tick className="text-action-primary">{eyebrow}</Tick>
        <h2 className="mt-4 font-heading text-h1 font-medium">
          {headingLine1}
          {headingLine2 && (
            <>
              <br />
              {headingLine2}
            </>
          )}
        </h2>
      </div>
      <div className="col-span-12 md:col-span-4 md:text-right">
        <p className="text-text-secondary text-body-sm">{description}</p>
        {viewAllLabel && (
          <Ulink
            href={viewAllHref ?? "#"}
            className="font-caption text-action uppercase text-action-primary mt-3 inline-block"
          >
            {viewAllLabel}
          </Ulink>
        )}
      </div>
    </div>
  );
}
