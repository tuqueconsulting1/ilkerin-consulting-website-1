import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Image from "next/image";
import { ClientLogos } from "@/components/site/client-logos";
import { CtaBand } from "@/components/site/cta-band";
import { serviceIcons } from "@/components/site/service-icons";
import { ButtonLink } from "@/components/ui/button";
import { ServiceCard, TestimonialCard } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { company, consultationCta, homeServiceOrder, industries, services } from "@/content/site";
import { getTestimonials } from "@/lib/showcase";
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

// Same sections, order, copy and photos as the original home page.
export default async function Home() {
  const [{ settings }, testimonials] = await Promise.all([getSiteSettings(), getTestimonials()]);
  const homeServices = homeServiceOrder.map((slug) => services.find((s) => s.slug === slug)!);

  return (
    <>
      {/* Hero */}
      <section data-header-overlay className="relative isolate overflow-hidden bg-ink">
        <Image src="/images/hero-home.webp" alt="" fill sizes="100vw" preload className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
        <Container className="pb-24 pt-40 sm:pb-32 sm:pt-48 lg:pb-40 lg:pt-56">
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.5rem]">
            {settings.heroTitle}
          </h1>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#about" size="lg">
              Explore our Solutions
            </ButtonLink>
            <ButtonLink href={consultationCta.href} variant="outline-light" size="lg">
              {consultationCta.label}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Your trusted navigator */}
      <section id="about" className="bg-surface">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-[4/5]">
            <Image
              src="/images/navigator.webp"
              alt="A hand using a calculator over a printed business summary"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
              {settings.companyName}, {settings.heroSubtitle}
            </h2>
            <p className="mt-5 text-lg text-muted">{company.intro}</p>
            <ButtonLink href="#services" variant="outline" className="mt-8">
              View Services
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Services */}
      <Section id="services" tone="alt" title="Driving Excellence in the Digital Financial Services sector.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map((s) => (
            <ServiceCard
              key={s.slug}
              href={`/our-capabilities#${s.slug}`}
              title={s.title}
              description={s.description}
              icon={serviceIcons[s.slug]}
            />
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section title="Industries We Serve">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i) => (
            <li key={i.slug} className="relative isolate flex aspect-[16/10] items-end overflow-hidden rounded-xl bg-ink sm:aspect-[4/5]">
              <Image src={i.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
              <h3 className="p-6 text-xl font-semibold leading-snug text-white">{i.name}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />

      {/* Clients */}
      <Section title="Discover the clients who trust Ilkerin Consulting for their professional consulting needs.">
        <ClientLogos />
      </Section>

      {/* Testimonials */}
      <Section tone="alt" title="What our clients say">
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.id}
              quote={t.quote}
              name={t.name}
              role={t.role ?? undefined}
              company={t.company ?? undefined}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
