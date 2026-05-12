import { Plate } from "./Plate";
import { Tick } from "./Tick";

export type BlogCardProps = {
  href: string;
  image: string;
  category: string;
  date: string;
  loc: string;
  read: string;
  title: string;
  excerpt: string;
  by: string;
  size?: "md" | "lg";
};

export function BlogCard({
  href,
  image,
  category,
  date,
  loc,
  read,
  title,
  excerpt,
  by,
  size = "md",
}: BlogCardProps) {
  if (size === "lg") {
    return (
      <a href={href} className="group flex flex-col cursor-pointer">
        <Plate src={image} className="w-full h-[360px]" />
        <div className="pt-5 flex flex-col flex-1">
          <div className="flex items-center mb-3">
            <Tick as="span" className="text-action-primary">{category}</Tick>
            <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
            <Tick as="span" className="text-text-secondary">{date}</Tick>
            <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
            <Tick as="span" className="text-text-secondary">{loc}</Tick>
            <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
            <Tick as="span" className="text-text-secondary">{read} min</Tick>
          </div>
          <h3 className="font-heading text-h3 font-medium text-text-primary group-hover:text-action-primary transition-colors">
            {title}
          </h3>
          <p className="mt-3 font-body text-body text-text-secondary">
            {excerpt}
          </p>
          <Tick as="div" className="mt-5 text-text-secondary">By {by}</Tick>
        </div>
      </a>
    );
  }

  return (
    <a href={href} className="group flex flex-col cursor-pointer">
      <Plate src={image} className="w-full h-[240px]" />
      <div className="pt-5 flex flex-col flex-1">
        <div className="flex items-center mb-3">
          <Tick as="span" className="text-action-primary">{category}</Tick>
          <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
          <Tick as="span" className="text-text-secondary">{date}</Tick>
          <Tick as="span" className="mx-2 text-text-secondary">·</Tick>
          <Tick as="span" className="text-text-secondary">{loc}</Tick>
        </div>
        <h3 className="font-heading text-h3 font-medium text-text-primary group-hover:text-action-primary transition-colors">
          {title}
        </h3>
        <p className="mt-3 font-body text-body-sm text-text-secondary">
          {excerpt}
        </p>
        <Tick as="div" className="mt-4 text-text-secondary">
          {by} · {read} min
        </Tick>
      </div>
    </a>
  );
}
