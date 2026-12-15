import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { withSocial } from "@/lib/seo";
import { CardRow } from "@/components/site/card-row";
import { CtaBand } from "@/components/site/cta-band";
import { serviceIcons } from "@/components/site/service-icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company, consultationCta, homeServiceOrder, industries, services } from "@/content/site";
import { cn } from "@/lib/cn";
import { getClients, getTestimonials } from "@/lib/showcase";
import { getSiteSettings } from "@/lib/site-settings";

const homeTitle = "Ilkerin Consulting | Excellence in Digital Financial Services";
const homeDescription =
  "Unlock growth and ensure regulatory compliance with Ilkerin Consulting. Trusted corporate finance, technology, and tax advisors for Africa's financial sector.";

export const metadata: Metadata = withSocial({
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle },
  twitter: { title: homeTitle },
});

/** One photo per capability for the full-screen panels. */
const capabilityPhotos: Record<string, string> = {
  "corporate-finance": "/images/hero-capabilities.webp",
  "technology-data": "/video/morph/225.webp",
  "tax-compliance": "/images/hero-blog.webp",
  "people-development": "/images/about-mission.webp",
};

// Layout after apeiro.digital (full-screen photo hero, card grid "about", full-screen capability
// panels, card rows with a ruled heading), in Ilkerin's colours, fonts, copy and photos. Readability
// first: heavier type than the reference, 18px body text, and dark overlays strong enough that white
// text stays above 7:1 on every photo.
export default async function Home() {
  const [{ settings }, testimonials, clients] = await Promise.all([getSiteSettings(), getTestimonials(), getClients()]);
  const homeServices = homeServiceOrder.map((slug) => services.find((s) => s.slug === slug)!);

  return (
    <>
      {/* 1. Hero: full screen, the original photo and copy. */}
      <section data-header-overlay className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <Image src="/images/hero-home.webp" alt="" fill sizes="100vw" preload className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/45" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
        <Container className="pb-20 pt-32">
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
            {settings.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{company.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#capabilities" size="lg">
              Explore our Solutions
            </ButtonLink>
            <ButtonLink href={consultationCta.href} variant="outline-light" size="lg">
              {consultationCta.label}
            </ButtonLink>
          </div>
          <a
            href="#about"
            className="mt-14 inline-flex h-14 w-9 items-start justify-center rounded-full border-2 border-white/80 pt-2.5 text-white hover:border-white"
          >
            <span aria-hidden className="h-3 w-1 rounded-full bg-white motion-safe:animate-bounce" />
            <span className="sr-only">Scroll to about us</span>
          </a>
        </Container>
      </section>

      {/* 2. About: cards around a tall photo. */}
      <section id="about" className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr] lg:grid-rows-[auto_auto]">
          <div className="rounded-2xl bg-surface-alt p-8 sm:p-10 lg:col-span-2">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              {settings.companyName}, {settings.heroSubtitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-text">{company.about}</p>
            <ButtonLink href="/about-us" variant="outline" className="mt-8">
              About Us
            </ButtonLink>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-2xl lg:row-span-2">
            <Image
              src="/images/navigator.webp"
              alt="A hand using a calculator over a printed business summary"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="rounded-2xl bg-surface-alt p-8 sm:p-10">
            <h3 className="text-2xl font-semibold sm:text-3xl">Mission</h3>
            <p className="mt-4 text-lg leading-relaxed text-text">{company.mission}.</p>
          </div>
          <div className="rounded-2xl bg-surface-alt p-8 sm:p-10">
            <h3 className="text-2xl font-semibold sm:text-3xl">Values</h3>
            <ul className="mt-4 space-y-3 text-lg text-text">
              {company.values.map((v) => (
                <li key={v} className="flex items-center gap-3">
                  <Check aria-hidden className="size-5 shrink-0 text-brand-dark" strokeWidth={3} />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 3. Capabilities: a heading, then one full-screen panel each. From lg the panels stick and
             stack as the page scrolls; on phones they follow one another. */}
      <section id="capabilities" aria-labelledby="capabilities-title">
        <div className="bg-ink py-16 sm:py-20">
          <Container>
            <div className="flex items-center gap-6">
              <h2 id="capabilities-title" className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Driving Excellence in the Digital Financial Services sector.
              </h2>
              <span aria-hidden className="hidden h-px flex-1 bg-white/30 sm:block" />
            </div>
          </Container>
        </div>
        {homeServices.map((s, i) => (
          <article
            key={s.slug}
            id={s.slug}
            className="relative isolate flex min-h-[calc(100svh-4.5rem)] scroll-mt-[4.5rem] items-center overflow-hidden bg-ink stack:sticky stack:top-[4.5rem] stack:h-[calc(100vh-4.5rem)] stack:min-h-0"
          >
            {/* Own positioned layer: next/image `fill` needs a relative/absolute parent, not sticky. */}
            <div aria-hidden className="absolute inset-0 -z-10">
              <Image src={capabilityPhotos[s.slug]} alt="" fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/55" />
            </div>
            <Container className="relative py-20 stack:py-10">
              {/* Where you are: one dot per capability, the current one long and orange. */}
              <ol aria-hidden className="absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 sm:left-6 lg:flex xl:-left-4">
                {homeServices.map((d, k) => (
                  <li key={d.slug} className={cn("w-1.5 rounded-full", k === i ? "h-7 bg-brand-light" : "h-1.5 bg-white/50")} />
                ))}
              </ol>
              <div className="max-w-2xl lg:pl-10">
                <p className="flex items-center gap-2 text-base font-semibold text-brand-light [&_svg]:size-6">
                  {serviceIcons[s.slug]}
                  {String(i + 1).padStart(2, "0")} / {String(homeServices.length).padStart(2, "0")}
                </p>
                <div className="mt-4 flex items-center gap-6">
                  <h3 className="text-3xl font-semibold leading-tight text-white sm:shrink-0 sm:text-5xl">{s.title}</h3>
                  <span aria-hidden className="hidden h-0.5 max-w-48 flex-1 bg-white/70 sm:block" />
                </div>
                <p className="mt-6 text-lg leading-relaxed text-white sm:text-xl">{s.description}</p>
                <ul className="mt-7 grid gap-x-8 gap-y-3 text-base text-white sm:grid-cols-2 sm:text-lg">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-light" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/our-capabilities#${s.slug}`}
                  className="mt-9 inline-flex items-center gap-2 text-lg font-semibold text-white underline decoration-brand-light decoration-2 underline-offset-8 hover:text-brand-light"
                >
                  Learn more<span className="sr-only"> about {s.title}</span>
                  <ArrowRight aria-hidden className="size-5" />
                </Link>
              </div>
            </Container>
          </article>
        ))}
      </section>

      {/* 4. Industries: a ruled heading over photo cards. */}
      <section className="relative z-10 bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <CardRow title="Industries We Serve">
            {industries.map((ind) => (
              <li key={ind.slug} className="overflow-hidden rounded-2xl bg-surface-alt">
                <div className="relative aspect-[4/3]">
                  <Image src={ind.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 78vw" className="object-cover" />
                </div>
                <h3 className="px-6 py-5 text-lg font-semibold leading-snug">{ind.name}</h3>
              </li>
            ))}
          </CardRow>
        </Container>
      </section>

      <CtaBand />

      {/* 5. Clients. */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex items-center gap-6">
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
              Discover the clients who trust Ilkerin Consulting for their professional consulting needs.
            </h2>
            <span aria-hidden className="hidden h-px flex-1 bg-ink/25 lg:block" />
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((c) => (
              <li key={c.id} className="flex h-28 items-center justify-center rounded-2xl bg-white p-5 ring-1 ring-line">
                <Image src={c.logoUrl} alt={c.name} width={240} height={120} sizes="(min-width: 1024px) 200px, 45vw" className="max-h-full w-auto object-contain" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 6. Testimonials: the same ruled heading over cards. */}
      <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
        <Container>
          <CardRow title="What our clients say" desktopCols={3}>
            {testimonials.map((t) => (
              <li key={t.id}>
                <figure className="flex h-full flex-col rounded-2xl bg-white p-8 ring-1 ring-line">
                  <blockquote className="flex-1 text-lg leading-relaxed text-text">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <div className="text-lg font-semibold text-ink">{t.name}</div>
                    {(t.role || t.company) && (
                      <div className="text-base text-muted">{[t.role, t.company].filter(Boolean).join(", ")}</div>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </CardRow>
        </Container>
      </section>
    </>
  );
}
