import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, Quote } from "lucide-react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("rounded-lg border border-line bg-surface p-6 sm:p-7", className)} {...props} />
  );
}

type ServiceCardProps = {
  href: string;
  title: string;
  description: string;
  items?: string[];
  icon?: ReactNode;
};

/** Whole card is one link; shows up to 4 sub-services. */
export function ServiceCard({ href, title, description, items = [], icon }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-lg border border-line bg-surface p-6 hover:border-brand motion-safe:transition-colors sm:p-7"
    >
      {icon && <div className="mb-5 text-brand [&_svg]:size-7">{icon}</div>}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-muted">{description}</p>
      {items.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm">
          {items.slice(0, 4).map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-dark">
        Learn more
        <ArrowRight aria-hidden className="size-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

type TestimonialCardProps = { quote: string; name: string; role?: string; company?: string };

export function TestimonialCard({ quote, name, role, company }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col rounded-lg bg-surface p-6 shadow-sm ring-1 ring-line sm:p-7">
      <Quote aria-hidden className="size-7 text-brand" />
      <blockquote className="mt-4 flex-1 text-text">{quote}</blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <div className="font-semibold text-ink">{name}</div>
        {(role || company) && (
          <div className="text-sm text-muted">{[role, company].filter(Boolean).join(", ")}</div>
        )}
      </figcaption>
    </figure>
  );
}
