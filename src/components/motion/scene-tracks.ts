import type { SceneTrack } from "./scroll-scene";

/*
 * Track builders shared by the scroll scenes. A scene of n steps splits its scroll into n equal
 * parts; step k owns [k/n, (k+1)/n]. Offsets are fractions of the whole scene.
 */

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
const FADE = 0.035; // crossfade width around each step boundary (of a 7-step scene; scaled by n)

/**
 * Step k is fully visible across its part of the scroll and crossfades at the edges. The first step
 * is visible from the start; the last stays visible to the end. `visibility` keeps hidden steps out
 * of keyboard and screen-reader navigation.
 */
export function stepTrack(selector: string, k: number, n: number): SceneTrack {
  const fade = (FADE * 7) / n;
  const start = k / n;
  const end = (k + 1) / n;
  const hidden = { opacity: 0, transform: "translateY(24px)", visibility: "hidden" };
  const shown = { opacity: 1, transform: "translateY(0)", visibility: "visible" };
  const out = { opacity: 0, transform: "translateY(-24px)", visibility: "hidden" };
  const keyframes: Keyframe[] =
    k === 0
      ? [{ offset: 0, ...shown }, { offset: end - fade, ...shown, easing: "ease-in" }, { offset: end + 0.005, ...out }]
      : [
          { offset: 0, ...hidden },
          { offset: start - 0.005, ...hidden, easing: EASE },
          { offset: start + fade, ...shown },
          ...(k === n - 1 ? [] : [{ offset: end - fade, ...shown, easing: "ease-in" }, { offset: end + 0.005, ...out }]),
        ];
  return { selector, keyframes };
}

/** A marker (dot, tab underline) that is lit while step k shows. */
export function markerTrack(selector: string, k: number, n: number): SceneTrack {
  const start = k / n;
  const end = (k + 1) / n;
  return {
    selector,
    keyframes:
      k === n - 1
        ? [{ offset: 0, opacity: 0 }, { offset: start, opacity: 0 }, { offset: start + 0.01, opacity: 1 }]
        : k === 0
          ? [{ offset: 0, opacity: 1 }, { offset: end, opacity: 1 }, { offset: end + 0.01, opacity: 0 }]
          : [
              { offset: 0, opacity: 0 },
              { offset: start, opacity: 0 },
              { offset: start + 0.01, opacity: 1 },
              { offset: end, opacity: 1 },
              { offset: end + 0.01, opacity: 0 },
            ],
  };
}

/** An element that zooms in (from 92%) at offset `at` and stays. */
export function popTrack(selector: string, at: number): SceneTrack {
  const hidden = { opacity: 0, transform: "scale(0.92)" };
  const shown = { opacity: 1, transform: "scale(1)" };
  return {
    selector,
    keyframes: [
      { offset: 0, ...hidden },
      { offset: Math.max(0, at), ...hidden, easing: EASE },
      { offset: Math.min(1, at + 0.015), ...shown },
    ],
  };
}

/** Where scrolling settles: the middle of every step (and the very start, if `withStart`). */
export function stepSnapPoints(n: number, withStart: boolean): number[] {
  const middles = Array.from({ length: n }, (_, k) => (k + 0.5) / n);
  return withStart ? [0, ...middles.slice(1)] : middles;
}
