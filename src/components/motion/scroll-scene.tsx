"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Keyframes for one animated element; each keyframe's `offset` is the scroll progress (0–1). */
export type SceneTrack = { selector: string; keyframes: Keyframe[] };

type ScrollSceneProps = {
  /** Total scroll length of the scene, e.g. "260vh". The content stays pinned for (height − 100vh). */
  height: string;
  tracks: SceneTrack[];
  className?: string;
  /** Classes for the pinned, full-screen layer. */
  stickyClassName?: string;
  children: ReactNode;
  /** Marks the scene as the page hero, so the transparent header sits over it. */
  headerOverlay?: boolean;
  /**
   * Step positions (0–1 of the pinned distance). When the visitor stops scrolling inside the scene,
   * the page eases on to the next step in the direction they were going, so each scroll reveals
   * one step. Past the last step (or above the first) scrolling is left alone.
   */
  snapPoints?: number[];
  /**
   * In-page anchors that live in the scene: links to "#id" (and opening the page with that hash)
   * scroll to position `at` (0–1 of the pinned distance) instead of to the element itself.
   */
  anchors?: { id: string; at: number }[];
  /** Lay the scene out as a normal static section, as with reduced motion (e.g. when it can't fit). */
  staticMode?: boolean;
};

/**
 * Scroll-scrubbed scene: the content is pinned while you scroll through the section, and every
 * track's animation is played exactly as far as the scroll position (forwards and backwards).
 *
 * Built on the Web Animations API: each track becomes a paused animation whose currentTime follows
 * scroll progress, so only transform and opacity change and the browser composites them.
 * With reduced motion (or without JavaScript) CSS lays the scene out as a normal static section
 * (globals.css, "Scroll scenes") and no animations are created.
 */
export function ScrollScene({
  height,
  tracks,
  className,
  stickyClassName,
  children,
  headerOverlay,
  snapPoints = [],
  anchors = [],
  staticMode = false,
}: ScrollSceneProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || staticMode || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const DURATION = 1000;
    const animations = tracks.flatMap(({ selector, keyframes }) =>
      [...root.querySelectorAll(selector)].map((el) => {
        // Hold the first and last states to the ends of the scroll range. Without explicit keyframes
        // at 0 and 1, the browser would animate back to the element's CSS style.
        const first = keyframes[0];
        const last = keyframes[keyframes.length - 1];
        const frames = [
          ...(first.offset != null && first.offset > 0 ? [{ ...first, offset: 0, easing: "linear" }] : []),
          ...keyframes,
          ...(last.offset != null && last.offset < 1 ? [{ ...last, offset: 1 }] : []),
        ];
        const a = el.animate(frames, { duration: DURATION, fill: "both", easing: "linear" });
        a.pause();
        return a;
      }),
    );

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      for (const a of animations) a.currentTime = progress * DURATION;
      // Other scene parts (e.g. FrameSequence) follow the same progress.
      root.dispatchEvent(new CustomEvent("scene-progress", { detail: progress }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Step settling. Runs when scrolling stops ("scrollend", or a short pause where unsupported).
    let settledAt = window.scrollY;
    let idle = 0;
    let jumping = false; // an anchor jump is in progress: don't settle
    const settle = () => {
      if (jumping) return;
      const y = window.scrollY;
      const top = root.getBoundingClientRect().top + y;
      const distance = root.offsetHeight - window.innerHeight;
      const points = snapPoints.map((p) => Math.round(top + p * distance));
      const delta = y - settledAt;
      const near = points.find((p) => Math.abs(p - y) <= 4);
      let target: number | undefined;
      if (near === undefined && Math.abs(delta) > 4) {
        target = delta > 0 ? points.find((p) => p > y) : [...points].reverse().find((p) => p < y);
      }
      // Only inside the pinned range, so the rest of the page scrolls normally.
      if (target !== undefined && y > top - 4 && y < top + distance) {
        window.scrollTo({ top: target, behavior: "smooth" });
        settledAt = target;
      } else {
        settledAt = y;
      }
    };
    // Settle when scrolling stops: on "scrollend", and also after a short still moment, because some
    // browsers (Safari, and some wheel and keyboard scrolls elsewhere) don't always fire scrollend.
    // Never while a finger is still on the screen.
    let touching = false;
    const onTouchStart = () => (touching = true);
    const onTouchEnd = () => {
      touching = false;
      onScrollIdle();
    };
    const onScrollEnd = () => {
      if (!touching) settle();
    };
    const onScrollIdle = () => {
      clearTimeout(idle);
      idle = window.setTimeout(() => !touching && settle(), 180);
    };
    if (snapPoints.length) {
      window.addEventListener("scrollend", onScrollEnd);
      window.addEventListener("scroll", onScrollIdle, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
      window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    }

    // Anchors: scroll to the anchor's step rather than to the (pinned) element.
    const anchorY = (id: string) => {
      const a = anchors.find((x) => x.id === id);
      if (!a) return undefined;
      const top = root.getBoundingClientRect().top + window.scrollY;
      return Math.round(top + a.at * (root.offsetHeight - window.innerHeight));
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!link || link.pathname !== window.location.pathname || link.origin !== window.location.origin) return;
      const y = anchorY(decodeURIComponent(link.hash.slice(1)));
      if (y === undefined) return;
      e.preventDefault();
      history.replaceState(history.state, "", link.hash);
      window.scrollTo({ top: y, behavior: "smooth" });
      settledAt = y;
    };
    // Opened with a hash (or the hash changes): the browser first scrolls, often smoothly, to the
    // element itself. Wait until that scroll has stopped, then jump to the anchor's step.
    let hashTimer = 0;
    let waitForStop: (() => void) | null = null;
    const jumpToHash = () => {
      const y = anchorY(decodeURIComponent(window.location.hash.slice(1)));
      if (y === undefined) return;
      jumping = true;
      const finish = () => {
        window.removeEventListener("scroll", wait);
        waitForStop = null;
        window.scrollTo({ top: y, behavior: "instant" });
        settledAt = y;
        hashTimer = window.setTimeout(() => (jumping = false), 150);
      };
      const wait = () => {
        clearTimeout(hashTimer);
        hashTimer = window.setTimeout(finish, 150);
      };
      if (waitForStop) window.removeEventListener("scroll", waitForStop);
      waitForStop = wait;
      window.addEventListener("scroll", wait, { passive: true });
      wait();
    };
    if (anchors.length) {
      if (window.location.hash) jumpToHash();
      document.addEventListener("click", onClick);
      window.addEventListener("hashchange", jumpToHash);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(hashTimer);
      if (waitForStop) window.removeEventListener("scroll", waitForStop);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", jumpToHash);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("scroll", onScrollIdle);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      clearTimeout(idle);
      cancelAnimationFrame(frame);
      for (const a of animations) a.cancel();
    };
  }, [tracks, snapPoints, anchors, staticMode]);

  return (
    <section
      ref={ref}
      data-header-overlay={headerOverlay ? "" : undefined}
      data-static={staticMode ? "" : undefined}
      className={cn("scroll-scene relative", className)}
      style={{ height }}
    >
      <div className={cn("scroll-scene-sticky sticky top-0 h-svh overflow-hidden", stickyClassName)}>{children}</div>
    </section>
  );
}
