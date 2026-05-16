export type CategoryMastheadProps = {
  /** Category name (e.g. "Mind") */
  name: string;
  /** Tagline (large body-lead) */
  tagline: string;
  /** Supporting description (smaller body-sm) */
  description: string;
};

export function CategoryMasthead({
  name,
  tagline,
  description,
}: CategoryMastheadProps) {
  return (
    <section className="cd-page pt-32 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="col-span-8">
          <h1 className="font-display text-display-l font-medium text-text-primary">
            <span className="italic font-normal text-action-primary">
              {name}.
            </span>
          </h1>
        </div>
        <div className="col-span-4">
          <p className="font-body text-body-lead text-text-primary max-w-[380px]">
            {tagline}
          </p>
          <p className="mt-4 font-body text-body-sm text-text-secondary max-w-[380px]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
