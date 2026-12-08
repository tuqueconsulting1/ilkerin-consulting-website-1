import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/site/json-ld";
import { absoluteUrl } from "@/lib/site-url";
import { cn } from "@/lib/cn";

type Crumb = { href: string; label: string };

type PageHeaderProps = {
  title: ReactNode;
  intro?: ReactNode;
  /** Parent pages, e.g. [{ href: "/about-us", label: "About Us" }]. Home is added automatically. */
  breadcrumbs?: Crumb[];
  /** This page's path, for the BreadcrumbList structured data. */
  path?: string;
  /** Background photo (decorative; a dark overlay keeps the text readable). */
  image?: string;
  children?: ReactNode;
};

/** Top of every inner page: breadcrumbs, H1 and intro. */
export function PageHeader({ title, intro, breadcrumbs = [], path, image, children }: PageHeaderProps) {
  const crumbs = [{ href: "/", label: "Home" }, ...breadcrumbs];
  const trail = path && typeof title === "string" ? [...crumbs, { href: path, label: title }] : null;
  return (
    <section
      data-header-overlay={image ? "" : undefined}
      className={cn("relative isolate overflow-hidden", image ? "bg-ink text-white" : "border-b border-line bg-surface-alt")}
    >
      {image && (
        <>
          <Image src={image} alt="" fill sizes="100vw" preload className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-ink/70" />
        </>
      )}
      {trail && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: trail.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.label,
              item: absoluteUrl(c.href),
            })),
          }}
        />
      )}
      <Container className={image ? "pb-20 pt-36 sm:pb-24 sm:pt-40 lg:pb-32 lg:pt-48" : "py-12 sm:py-16 lg:py-20"}>
        <nav aria-label="Breadcrumb" className={cn("mb-5 text-sm", image ? "text-white/80" : "text-muted")}>
          <ol className="flex flex-wrap items-center gap-1.5">
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-1.5">
                <Link href={c.href} className={image ? "hover:text-white hover:underline" : "hover:text-brand-dark"}>
                  {c.label}
                </Link>
                <ChevronRight aria-hidden className="size-3.5" />
              </li>
            ))}
            <li aria-current="page" className={cn("font-medium", image ? "text-white" : "text-ink")}>
              {title}
            </li>
          </ol>
        </nav>
        <h1 className={cn("max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl", image && "text-white")}>
          {title}
        </h1>
        {intro && <p className={cn("mt-5 max-w-2xl text-lg sm:text-xl", image ? "text-white/85" : "text-muted")}>{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
