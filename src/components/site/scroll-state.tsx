"use client";

import { useEffect } from "react";

/**
 * Sets `data-scrolled` on <html> so CSS can turn the transparent header solid: once the hero
 * (`data-header-overlay`) has scrolled up under the header, or, on other pages, once the page has
 * scrolled a little. A tall pinned hero therefore keeps the header transparent. Renders nothing.
 */
export function ScrollState() {
  useEffect(() => {
    const root = document.documentElement;
    let scrolled: boolean | null = null;
    const update = () => {
      const hero = document.querySelector("main [data-header-overlay]");
      const header = document.querySelector(".site-header");
      const now = hero
        ? hero.getBoundingClientRect().bottom <= (header?.getBoundingClientRect().height ?? 72)
        : window.scrollY > 8;
      if (now === scrolled) return;
      scrolled = now;
      if (now) root.dataset.scrolled = "";
      else delete root.dataset.scrolled;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
