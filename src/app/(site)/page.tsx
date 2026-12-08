import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Image from "next/image";
import { ClientLogos } from "@/components/site/client-logos";
import { CtaBand } from "@/components/site/cta-band";
import { MorphScene } from "@/components/motion/morph-scene";
import { TestimonialCard } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { industries } from "@/content/site";
import { getTestimonials } from "@/lib/showcase";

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

// Same copy and order as the original home page; the hero, navigator and services sections are
// told by the scroll-driven morph hero (components/motion/morph-scene.tsx).
export default async function Home() {
  const testimonials = await getTestimonials();

  return (
    <>
      {/* Hero: "One Object, Six Forms". Each scroll morphs the object into its next form and shows the
             matching part of the original home page: the heading and buttons, "Your trusted
             navigator…", the four capabilities, then the free consultation. */}
      <MorphScene />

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
