"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { serviceIcons } from "@/components/site/service-icons";
import { Container } from "@/components/ui/container";
import { services } from "@/content/site";
import { markerTrack, popTrack, stepSnapPoints, stepTrack } from "./scene-tracks";
import { ScrollScene, type SceneTrack } from "./scroll-scene";

/*
 * The four capabilities on /our-capabilities as a pinned scene: the page holds still and each
 * scroll brings in the next capability, its service items zooming in one by one. Tabs show where
 * you are and jump to a capability. Links to /our-capabilities#<slug> land on that capability.
 *
 * Every word stays readable: if one capability (title, text and items) is taller than the screen,
 * as on small landscape phones, the scene lays itself out as a normal page instead. Reduced
 * motion and no-JavaScript get the normal page too.
 */
const N = services.length;
/** Scroll per capability, in vh. */
const STEP_VH = 100;

const tracks: SceneTrack[] = [
  ...services.map((_, k) => stepTrack(`.cap-step-${k}`, k, N)),
  ...services.map((_, k) => markerTrack(`.cap-tab-${k}`, k, N)),
  // Items come in one by one over the first part of their step, all in by its middle.
  ...services.flatMap((s, k) => {
    const from = (k + (k === 0 ? 0.02 : 0.12)) / N;
    const to = (k + 0.42) / N;
    return s.items.map((_, j) => popTrack(`.cap-item-${k}-${j}`, from + ((to - from) * j) / Math.max(1, s.items.length - 1)));
  }),
];
const snapPoints = stepSnapPoints(N, false);
const anchors = services.map((s, k) => ({ id: s.slug, at: (k + 0.5) / N }));

export function CapabilitiesScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [tooTall, setTooTall] = useState(false);

  // Does the tallest capability fit the screen under the header and tabs? If not, go static.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const sticky = el.querySelector<HTMLElement>(".scroll-scene-sticky");
      const area = el.querySelector<HTMLElement>(".cap-area");
      if (!sticky || !area) return;
      const tallest = Math.max(...[...el.querySelectorAll<HTMLElement>(".cap-step")].map((s) => s.offsetHeight));
      const pad = getComputedStyle(area);
      const above = area.getBoundingClientRect().top - sticky.getBoundingClientRect().top;
      const need = above + parseFloat(pad.paddingTop) + tallest + parseFloat(pad.paddingBottom);
      // The pinned panel is 100svh tall (the screen with the browser's bars showing).
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;height:100svh;width:0;visibility:hidden;pointer-events:none";
      document.body.append(probe);
      const screen = probe.offsetHeight;
      probe.remove();
      setTooTall(need > screen);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    document.fonts?.ready.then(queue);
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrap}>
      <ScrollScene
        height={`calc(${N * STEP_VH}vh + 100vh)`}
        tracks={tracks}
        snapPoints={snapPoints}
        anchors={anchors}
        staticMode={tooTall}
        stickyClassName="bg-surface"
      >
        <div className="flex h-full flex-col pt-[4.5rem]">
          {/* Tabs: where you are, and a way to jump. */}
          <Container className="pt-2 sm:pt-6">
            <nav aria-label="Capabilities">
              <ol className="flex border-b border-line">
                {services.map((s, k) => (
                  <li key={s.slug} className="flex-1 lg:flex-none">
                    <a
                      href={`#${s.slug}`}
                      className="relative flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold sm:py-3 text-ink hover:text-brand-dark lg:justify-start lg:px-4"
                    >
                      <span className="text-brand [&_svg]:size-5">{serviceIcons[s.slug]}</span>
                      <span className="sr-only lg:not-sr-only">{s.title}</span>
                      <span
                        aria-hidden
                        className={`cap-tab-${k} ${k > 0 ? "sc-hide-start" : ""} scene-motion-only absolute inset-x-0 -bottom-px h-0.5 bg-brand`}
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Container>

          {/* The capabilities, stacked in one place; one shows at a time. */}
          <Container className="cap-area flex min-h-0 flex-1 items-center pb-5 pt-4 sm:pb-8 sm:pt-6">
            <div className="scene-stack w-full">
              {services.map((s, k) => (
                <div
                  key={s.slug}
                  id={s.slug}
                  className={`cap-step cap-step-${k} ${k > 0 ? "sc-in" : ""} grid gap-4 self-center sm:gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}
                >
                  <div>
                    <span className="hidden text-brand sm:block [&_svg]:size-9">{serviceIcons[s.slug]}</span>
                    <h2 className="text-xl font-semibold leading-tight sm:mt-4 sm:text-3xl short:text-xl">{s.title}</h2>
                    <p className="mt-2 text-sm leading-snug text-muted sm:mt-5 sm:text-lg sm:leading-normal short:text-sm">{s.description}</p>
                  </div>
                  <ul className="grid content-start gap-1.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-1">
                    {s.items.map((item, j) => (
                      <li
                        key={item}
                        className={`cap-item-${k}-${j} sc-pop flex gap-2.5 rounded-lg sm:gap-3 sm:border sm:border-line sm:bg-surface sm:p-4`}
                      >
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand sm:size-5" />
                        <span className="text-sm font-medium text-ink sm:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </ScrollScene>
    </div>
  );
}
