"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CardRowProps = {
  title: string;
  intro?: ReactNode;
  /** The cards, as <li> elements. */
  children: ReactNode;
  /** Columns from the lg breakpoint, where every card fits and the arrows hide. */
  desktopCols?: 3 | 4;
};

/**
 * Heading with a rule running to round arrow buttons, over a row of cards. Below lg the row scrolls
 * sideways (swipe, or the arrows); from lg every card shows in a grid and the arrows hide.
 */
export function CardRow({ title, intro, children, desktopCols = 4 }: CardRowProps) {
  const list = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = "flex size-12 items-center justify-center rounded-full border-2 border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white motion-safe:transition-colors";

  return (
    <div>
      <div data-zoom-block className="flex items-center gap-6">
        <h2 className="min-w-0 text-3xl font-semibold leading-tight sm:shrink-0 sm:text-4xl">{title}</h2>
        <span aria-hidden className="hidden h-px flex-1 bg-ink/25 sm:block" />
        <div className="ml-auto flex shrink-0 gap-3 lg:hidden">
          <button type="button" onClick={() => scroll(-1)} className={arrow}>
            <ChevronLeft aria-hidden className="size-5" />
            <span className="sr-only">Previous</span>
          </button>
          <button type="button" onClick={() => scroll(1)} className={arrow}>
            <ChevronRight aria-hidden className="size-5" />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </div>
      {intro && <div className="mt-5 max-w-3xl text-lg leading-relaxed text-text">{intro}</div>}
      <ul
        ref={list}
        className={cn(
          "-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6",
          "lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0",
          desktopCols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          "[&>li]:w-[78%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[45%] lg:[&>li]:w-auto",
        )}
      >
        {children}
      </ul>
    </div>
  );
}
