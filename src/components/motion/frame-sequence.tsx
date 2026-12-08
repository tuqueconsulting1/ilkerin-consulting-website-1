"use client";

import { useEffect, useRef } from "react";

type FrameSequenceProps = {
  /** Folder of numbered frames (000.webp, 001.webp, …) at full size. */
  large: string;
  /** Optional folder of smaller copies for small boxes (phones). Without it every screen gets `large`. */
  small?: string;
  count: number;
  /** Size of the large frames, used for cover-fitting. */
  frameWidth: number;
  frameHeight: number;
  /**
   * Frame range for each step of the scene, e.g. [[0, 6], [6, 22], …]. Scroll progress is split into
   * equal parts, one per step, and each part plays its own range, so every step gets the same
   * scroll distance however long its part of the video is.
   * A step can also be [from, settle, to]: the first half of its scroll plays from → settle and the
   * second half settle → to, so the step's key frame shows at its middle, where scrolling settles.
   */
  segments: ([number, number] | [number, number, number])[];
  /**
   * Frames before the first segment that play once, at `fps`, when the page opens at the top of the
   * scene (an opening flourish). Scrolling during the intro hands control straight back to the scroll.
   */
  introFrames?: number;
  fps?: number;
  /** Horizontal focus when the frame is cropped to cover the box (0 = left, 0.5 = centre, 1 = right). */
  focusX?: number;
  className?: string;
};

const frameUrl = (folder: string, i: number) => `${folder}/${String(i).padStart(3, "0")}.webp`;

/**
 * Loading order: the intro in sequence, then the rest coarse to fine (every 32nd frame, then every
 * 16th, …), so wherever the visitor scrolls there is a near frame early. With Data Saver on, the
 * finest levels are skipped (every 4th frame still loads).
 */
function loadOrder(count: number, intro: number, saveData: boolean) {
  const order: number[] = [];
  const seen = new Set<number>();
  const add = (i: number) => {
    if (i < count && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  for (let i = 0; i <= intro; i++) add(i);
  for (let stride = 32; stride >= (saveData ? 4 : 1); stride /= 2) {
    for (let i = intro; i < count; i += stride) add(i);
  }
  add(count - 1);
  return order;
}

/**
 * Scroll-scrubbed video drawn frame by frame on a canvas that covers its box (like a background
 * video). Listens to the "scene-progress" events of the enclosing ScrollScene. The first frame is a
 * normal image underneath, so something shows before the frames load. Decorative: the scene's text
 * carries the content. With reduced motion nothing is downloaded beyond the first frame.
 */
export function FrameSequence({
  large,
  small,
  count,
  frameWidth,
  frameHeight,
  segments,
  introFrames = 0,
  fps = 30,
  focusX = 0.5,
  className,
}: FrameSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = canvas?.closest(".scroll-scene");
    if (!canvas || !scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const frames: (HTMLImageElement | null)[] = Array(count).fill(null);
    let target = 0;
    let drawn = -1;

    const draw = () => {
      // Nearest loaded frame at or before the target (falls forward if none is loaded yet).
      let i = target;
      while (i > 0 && !frames[i]) i--;
      if (!frames[i]) i = frames.findIndex(Boolean);
      if (i < 0 || i === drawn) return;
      const img = frames[i]!;
      // Cover: fill the canvas, crop the overflow around the focus point.
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, (canvas.width - w) * focusX, (canvas.height - h) / 2, w, h);
      drawn = i;
      canvas.dataset.frame = String(i);
    };

    // Match the canvas to its box (and again on resize / rotation).
    const fit = () => {
      const box = canvas.getBoundingClientRect();
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      drawn = -1;
      draw();
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);

    // Frame set: large unless a small set exists and the covered area is small enough for it.
    const needed = Math.max(canvas.width, (canvas.height * frameWidth) / frameHeight);
    const folder = small && needed <= 900 ? small : large;

    // Intro: plays once from frame 0 while the page is still at the top of the scene.
    let introPlaying = introFrames > 0;
    let introStart = 0;
    let introRaf = 0;
    const playIntro = (now: number) => {
      if (!introPlaying) return;
      introStart ||= now;
      const f = Math.min(introFrames, Math.floor(((now - introStart) / 1000) * fps));
      target = f;
      draw();
      if (f >= introFrames) introPlaying = false;
      else introRaf = requestAnimationFrame(playIntro);
    };

    const onProgress = (e: Event) => {
      const p = (e as CustomEvent<number>).detail;
      if (introPlaying) {
        if (p <= 0) return; // still at the top: let the intro run
        introPlaying = false; // the visitor scrolled: follow the scroll from here
        cancelAnimationFrame(introRaf);
      }
      const n = segments.length;
      const k = Math.min(n - 1, Math.floor(p * n));
      const local = Math.min(1, p * n - k);
      const seg = segments[k];
      const [from, settle, to] = seg.length === 3 ? seg : [seg[0], (seg[0] + seg[1]) / 2, seg[1]];
      target = Math.round(local < 0.5 ? from + local * 2 * (settle - from) : settle + (local - 0.5) * 2 * (to - settle));
      draw();
    };
    scene.addEventListener("scene-progress", onProgress);

    // Load the frames a few at a time; the intro starts once its frames are in (or after 1.5 s).
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const order = loadOrder(count, introFrames, saveData);
    let cancelled = false;
    let next = 0;
    let introLoaded = 0;
    const startIntro = () => {
      if (introPlaying && !introRaf) introRaf = requestAnimationFrame(playIntro);
    };
    const introTimer = window.setTimeout(startIntro, 1500);
    const loadNext = () => {
      if (cancelled || next >= order.length) return;
      const i = order[next++];
      const img = new Image();
      img.decoding = "async";
      const done = () => {
        if (cancelled) return;
        if (i <= introFrames && ++introLoaded > introFrames) startIntro();
        loadNext();
      };
      img.onload = () => {
        if (cancelled) return;
        frames[i] = img;
        if (Math.abs(i - target) <= 2 || drawn === -1) draw();
        done();
      };
      img.onerror = done;
      img.src = frameUrl(folder, i);
    };
    for (let c = 0; c < 6; c++) loadNext();

    return () => {
      cancelled = true;
      clearTimeout(introTimer);
      cancelAnimationFrame(introRaf);
      resize.disconnect();
      scene.removeEventListener("scene-progress", onProgress);
    };
  }, [large, small, count, frameWidth, frameHeight, segments, introFrames, fps, focusX]);

  return (
    <div aria-hidden className={className}>
      {/* First frame as a plain image: shows instantly and stays under the canvas. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- must be the exact frame the canvas draws over */}
      <img
        src={frameUrl(large, 0)}
        srcSet={small ? `${frameUrl(small, 0)} 800w, ${frameUrl(large, 0)} 1200w` : undefined}
        sizes={small ? "100vw" : undefined}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: `${focusX * 100}% 50%` }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
