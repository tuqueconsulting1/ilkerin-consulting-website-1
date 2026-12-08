import Link from "next/link";
import type { Category } from "@/lib/insights";
import { cn } from "@/lib/cn";

/** Category chips; `active` is the current category slug (undefined = all). */
export function CategoryFilter({ categories, active }: { categories: Category[]; active?: string }) {
  const items = [{ slug: undefined, name: "All articles" }, ...categories];
  return (
    <nav aria-label="Filter articles by category">
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => {
          const isActive = c.slug === active;
          return (
            <li key={c.slug ?? "all"}>
              <Link
                href={c.slug ? `/blog/category/${c.slug}` : "/blog"}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-block rounded-full border px-4 py-2 text-sm font-semibold motion-safe:transition-colors",
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-surface text-ink hover:border-brand-dark hover:text-brand-dark",
                )}
              >
                {c.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
