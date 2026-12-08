import { Container } from "@/components/ui/container";
import { FrameSequence } from "./frame-sequence";
import { HERO_STEPS, HeroStepDots, HeroSteps, heroSnapPoints, heroStepTracks } from "./hero-steps";
import { ScrollScene, type SceneTrack } from "./scroll-scene";

/*
 * Hero scene built on the coin video (public/video/coin: every 2nd frame of the original 10 s
 * clip, 154 WebP frames). Each step (see hero-steps.tsx) pairs one part of the coin's run with one
 * piece of the home page's copy:
 *
 *   step  frames    the coin…
 *   0     0–6       waits at the start
 *   1     6–22      rolls past the spikes
 *   2     22–42     clears the pendulums
 *   3     42–64     dodges the blade
 *   4     64–102    passes the orange gates
 *   5     102–135   runs along the glass panels
 *   6     135–153   lands by the big coin
 */
const SEGMENTS: [number, number][] = [
  [0, 6],
  [6, 22],
  [22, 42],
  [42, 64],
  [64, 102],
  [102, 135],
  [135, 153],
];
/** Scroll per step, in vh. */
const STEP_VH = 90;

const tracks: SceneTrack[] = [
  ...heroStepTracks("cs"),
  { selector: ".cs-hint", keyframes: [{ offset: 0, opacity: 1 }, { offset: 0.04, opacity: 0 }] },
];

export function CoinScene() {
  return (
    <ScrollScene
      height={`calc(${HERO_STEPS * STEP_VH}vh + 100vh)`}
      tracks={tracks}
      snapPoints={heroSnapPoints}
      headerOverlay
      stickyClassName="bg-ink text-white"
    >
      {/* Background: the coin video, scrubbed by scroll (a still frame with reduced motion). */}
      {/* eslint-disable-next-line @next/next/no-img-element -- plain frame, same file as the sequence */}
      <img
        src="/video/coin/l/082.webp"
        alt=""
        width={1200}
        height={900}
        className="scene-static-only absolute inset-0 size-full object-cover"
      />
      <FrameSequence
        large="/video/coin/l"
        small="/video/coin/s"
        count={154}
        frameWidth={1200}
        frameHeight={900}
        segments={SEGMENTS}
        focusX={0.6}
        className="scene-motion-only absolute inset-0"
      />

      {/* Ilkerin charcoal over the video, a little deeper behind the text. */}
      <div aria-hidden className="absolute inset-0 bg-ink/55 lg:bg-ink/25" />
      <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-ink/85 via-ink/50 to-transparent lg:block" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/70 to-transparent" />

      <Container className="relative flex h-full items-center pb-16 pt-[5rem]">
        <HeroSteps prefix="cs" className="w-full max-w-xl" />
      </Container>

      <HeroStepDots
        prefix="cs"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 lg:bottom-auto lg:left-auto lg:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:flex-col"
      />

      <div aria-hidden className="cs-hint scene-motion-only absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-sm text-white/70 lg:block">
        Scroll to follow the coin
      </div>
    </ScrollScene>
  );
}
