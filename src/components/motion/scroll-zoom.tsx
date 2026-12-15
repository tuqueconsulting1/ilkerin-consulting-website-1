"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Content blocks that zoom in. A block inside another block moves with its parent. Any element can
 * opt in as one block with data-zoom-block (a card, a ruled heading row, a logo strip), or opt out
 * of moving as a whole with data-zoom-group, so the blocks inside it zoom one by one instead (a
 * full-screen panel that should stay put while its text grows in).
 */
const BLOCKS =
  "h1,h2,h3,h4,h5,h6,p,li,img,figure,blockquote,form,table,article,dl,address,iframe,a,button"
    .split(",")
    .map((tag) => `${tag}:not([data-zoom-group])`)
    .join(",") + ",[data-zoom-block]";
/** Left alone: the scroll-driven hero (it has its own motion), opt-outs and the older fade-up. */
const SKIP = ".scroll-scene, [data-no-zoom], .reveal";
const ROOTS = "main, footer";
const STAGGER = 70; // ms between blocks that come into view together
const MAX_DELAY = 350;

/**
 * Zoom in on scroll for the whole public site (mounted once in the site layout). Every content block
 * that starts below the fold is marked data-zoom="out" (faded, at 92%) and grows to full size as it
 * enters the viewport, in turn with its neighbours. Anything already on screen when the page opens
 * is never hidden, so first paint and Largest Contentful Paint are unaffected, and without
 * JavaScript nothing is hidden at all. Styles: globals.css ("Zoom in on scroll").
 */
export function ScrollZoom() {
  const pathname = usePathname();

  useEffect(() => {
    const seen = new WeakSet<Element>();

    const finish = (el: HTMLElement) => {
      el.removeAttribute("data-zoom");
      el.style.removeProperty("--zoom-delay");
    };

    const io = new IntersectionObserver(
      (entries) => {
        // In view once 15% of the block shows, or 15% of the screen height of a very tall block. A
        // fixed share works for the last lines of the page too, which never pass a trigger line.
        const enough = (e: IntersectionObserverEntry) =>
          e.isIntersecting && (e.intersectionRatio >= 0.15 || e.intersectionRect.height >= window.innerHeight * 0.15);
        const entering = entries
          .filter(enough)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        entering.forEach((e, i) => {
          const el = e.target as HTMLElement;
          io.unobserve(el);
          const delay = Math.min(i * STAGGER, MAX_DELAY);
          el.style.setProperty("--zoom-delay", `${delay}ms`);
          el.dataset.zoom = "in";
          // Hand the element back to its own styles once the zoom is over.
          const done = (ev?: TransitionEvent) => {
            if (ev && ev.target !== el) return;
            el.removeEventListener("transitionend", done);
            clearTimeout(timer);
            finish(el);
          };
          const timer = window.setTimeout(done, 700 + delay + 200);
          el.addEventListener("transitionend", done);
        });
      },
      { threshold: [0, 0.15, 0.3, 0.6, 1] },
    );

    const scan = () => {
      const fold = window.innerHeight;
      for (const root of document.querySelectorAll(ROOTS)) {
        for (const el of root.querySelectorAll<HTMLElement>(BLOCKS)) {
          if (seen.has(el)) continue;
          seen.add(el);
          if (el.closest(SKIP)) continue;
          // Only the outermost block moves; anything inside it goes along.
          const parent = el.parentElement?.closest(BLOCKS);
          if (parent && root.contains(parent)) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue; // not rendered
          if (r.top < fold) continue; // already on screen (or above): never hide it
          if (getComputedStyle(el).position === "fixed") continue;
          el.dataset.zoom = "out";
          io.observe(el);
        }
      }
    };

    scan();
    // Content streamed in later (Suspense) or added on the client.
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()));
    });
    for (const root of document.querySelectorAll(ROOTS)) mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(queued);
      // Leaving the page: show anything still waiting.
      document.querySelectorAll<HTMLElement>("[data-zoom]").forEach(finish);
    };
  }, [pathname]);

  return null;
}
