import { FrameSequence } from "./frame-sequence";
import { HERO_STEPS, HeroStepDots, HeroSteps, heroSnapPoints, heroStepTracks } from "./hero-steps";
import { ScrollScene } from "./scroll-scene";

/*
 * Hero scene built on "One Object, Six Forms" (public/video/morph: every frame of the 16 s video at
 * its original 1280×720 and 30 fps, 480 WebP frames at quality 90, which measures as practically
 * identical to the source: SSIM 0.998). One object changes form for each capability and the forms
 * come together as the business.
 *
 * Frames 0–36 (0–1.2 s, a point of light drawing the ring) play once when the page opens. After
 * that each step (see hero-steps.tsx) plays [from, settle, to]: the form is complete at the middle
 * of the step, where scrolling settles.
 *
 *   step  video time        form                                   text
 *   0     1.2–1.6 s         orange ring                            hero heading and buttons
 *   1     1.6–3.0–3.5 s     compass, needle settles                "Your trusted navigator…"
 *   2     3.5–5.7–6.2 s     seal pressed on a document, ticks      Tax and Compliance
 *   3     6.2–7.5–8.6 s     text lines become a data dashboard     Technology & Data
 *   4     8.6–10.6–11.2 s   rows stand up as bars, trend line      Corporate Finance Advisory
 *   5     11.2–12.8–13.7 s  bars become people, linked             People Development
 *   6     13.7–15.5–16 s    everything forms the headquarters      free consultation
 */
const FPS = 30;
const INTRO = 36;
const SEGMENTS: ([number, number] | [number, number, number])[] = [
  [36, 48],
  [48, 90, 105],
  [105, 171, 186],
  [186, 225, 258],
  [258, 318, 336],
  [336, 384, 411],
  [411, 465, 479],
];
/** Scroll per step, in vh. */
const STEP_VH = 90;

const tracks = heroStepTracks("ms");

/**
 * Layout keeps the text clear of the video on every screen: on computers the text has the left
 * column and the video the right ("wide": 1024 px and landscape); on phones and tablets the video
 * sits above the text and only takes the height the text leaves free; on short landscape phones
 * ("cramped") it is left out so the text keeps the whole screen.
 */
export function MorphScene() {
  return (
    <ScrollScene
      height={`calc(${HERO_STEPS * STEP_VH}vh + 100vh)`}
      tracks={tracks}
      snapPoints={heroSnapPoints}
      headerOverlay
      stickyClassName="bg-ink text-white"
    >
      <div className="flex h-full flex-col wide:flex-row-reverse">
        {/* The video, scrubbed by scroll (the finished building as a still with reduced motion). */}
        <div
          aria-hidden
          className="ms-visual relative mt-[4.5rem] min-h-0 flex-1 cramped:hidden wide:mt-0 wide:w-1/2 wide:flex-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- plain frame, same file as the sequence */}
          <img
            src="/video/morph/465.webp"
            alt=""
            width={1280}
            height={720}
            className="scene-static-only aspect-video w-full object-cover"
          />
          <FrameSequence
            large="/video/morph"
            count={480}
            frameWidth={1280}
            frameHeight={720}
            segments={SEGMENTS}
            introFrames={INTRO}
            fps={FPS}
            focusX={0.8}
            className="scene-motion-only absolute inset-0"
          />
          {/* Ilkerin charcoal: a light tint, and soft edges where the video meets the page. */}
          <div className="absolute inset-0 bg-ink/15" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent wide:h-32 wide:from-ink/80" />
          <div className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-ink to-transparent wide:hidden" />
          <div className="absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-ink to-transparent wide:block" />
        </div>

        {/* The text: its own column, never over the video. */}
        <div className="relative flex shrink-0 items-center wide:min-w-0 wide:flex-1">
          <div className="w-full px-4 pb-14 pt-4 sm:px-6 cramped:pb-10 cramped:pt-[5rem] wide:pb-12 wide:pl-[max(2rem,calc((100vw_-_75rem)/2_+_2rem))] wide:pr-10 wide:pt-[5.5rem]">
            <HeroSteps prefix="ms" className="max-w-xl" />
          </div>
        </div>
      </div>

      <HeroStepDots
        prefix="ms"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 wide:bottom-auto wide:left-auto wide:right-6 wide:top-1/2 wide:-translate-y-1/2 wide:translate-x-0 wide:flex-col"
      />
    </ScrollScene>
  );
}
