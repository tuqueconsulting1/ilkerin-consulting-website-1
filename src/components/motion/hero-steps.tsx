import { Fragment, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { serviceIcons } from "@/components/site/service-icons";
import { ButtonLink } from "@/components/ui/button";
import { company, consultationCta, services } from "@/content/site";
import { cn } from "@/lib/cn";
import { getSiteSettings } from "@/lib/site-settings";
import { markerTrack, stepSnapPoints, stepTrack } from "./scene-tracks";
import type { SceneTrack } from "./scroll-scene";

/*
 * The seven steps of the scroll-driven hero mocks, each one piece of the home page's own copy:
 *
 *   0  hero heading and buttons
 *   1  "Your trusted navigator…"
 *   2  Tax and Compliance
 *   3  Technology & Data
 *   4  Corporate Finance Advisory
 *   5  People Development
 *   6  free consultation
 *
 * Each scene gives the steps a class prefix (e.g. "cs" → .cs-step-0, .cs-dot-0) so its tracks only
 * reach its own elements.
 */
export const HERO_STEPS = 7;

/** Tracks for the step text and the progress dots. */
export function heroStepTracks(prefix: string): SceneTrack[] {
  return [
    ...Array.from({ length: HERO_STEPS }, (_, k) => stepTrack(`.${prefix}-step-${k}`, k, HERO_STEPS)),
    ...Array.from({ length: HERO_STEPS }, (_, k) => markerTrack(`.${prefix}-dot-${k}`, k, HERO_STEPS)),
  ];
}

/** Steps settle at the start, then the middle of every later step. */
export const heroSnapPoints = stepSnapPoints(HERO_STEPS, true);

const h2 = "text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl short:text-xl";
const lead = "mt-4 text-base text-white/80 sm:text-lg short:mt-2 short:text-sm";

/** The step texts, stacked in one grid cell (in normal flow with reduced motion). */
export async function HeroSteps({ prefix, className }: { prefix: string; className?: string }) {
  const { settings } = await getSiteSettings();
  const capability = (slug: string) => services.find((s) => s.slug === slug)!;
  const caps = ["tax-compliance", "technology-data", "corporate-finance", "people-development"].map(capability);

  const steps: ReactNode[] = [
    <>
      {/* The page heading is the permanent h1 below; this is its display copy, which hides once
             the visitor scrolls on. */}
      <p aria-hidden className="font-heading text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-5xl short:text-2xl">
        {settings.heroTitle}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap short:mt-4">
        <ButtonLink href="/our-capabilities" size="lg">
          Explore our Solutions
        </ButtonLink>
        <ButtonLink href={consultationCta.href} variant="outline-light" size="lg">
          {consultationCta.label}
        </ButtonLink>
      </div>
    </>,
    <>
      <h2 className={h2}>
        {settings.companyName}, {settings.heroSubtitle}
      </h2>
      <p className={lead}>{company.intro}</p>
    </>,
    ...caps.map((s) => (
      <Fragment key={s.slug}>
        <p className="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-brand-light">
          <span className="[&_svg]:size-5">{serviceIcons[s.slug]}</span>
          Our Capabilities
        </p>
        <h2 className={cn(h2, "mt-3 short:mt-1")}>{s.title}</h2>
        <p className={lead}>{s.description}</p>
        <a
          href={`/our-capabilities#${s.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-light hover:underline short:mt-2"
        >
          Learn more <ArrowRight aria-hidden className="size-4" />
        </a>
      </Fragment>
    )),
    <>
      <h2 className={h2}>Get Started with a Free Consultation Today</h2>
      <ButtonLink href={consultationCta.href} size="lg" className="mt-8 short:mt-4">
        {consultationCta.label}
      </ButtonLink>
    </>,
  ];

  return (
    <div className={cn("scene-stack", className)}>
      {/* Always in the page, for screen readers and search engines, whichever step is showing. */}
      <h1 className="sr-only">{settings.heroTitle}</h1>
      {steps.map((content, k) => (
        <div key={k} className={`${prefix}-step-${k} ${k > 0 ? "sc-in" : ""} self-center`}>
          {content}
        </div>
      ))}
    </div>
  );
}

/** One dot per step; the current one is lit. Decorative (the text says where you are). */
export function HeroStepDots({ prefix, className }: { prefix: string; className?: string }) {
  return (
    <ol aria-hidden className={cn("scene-motion-only flex gap-2", className)}>
      {Array.from({ length: HERO_STEPS }, (_, k) => (
        <li key={k} className="relative size-2 rounded-full bg-white/25">
          <span className={`${prefix}-dot-${k} ${k > 0 ? "sc-hide-start" : ""} absolute inset-0 rounded-full bg-brand-light`} />
        </li>
      ))}
    </ol>
  );
}
