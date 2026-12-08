import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Container } from "@/components/ui/container";
import { company } from "@/content/site";

export const metadata: Metadata = withSocial({
  title: "About Us",
  description:
    "Ilkerin Consulting helps financial-sector businesses in Kenya achieve growth, compliance and sustainability. Learn about our mission and values.",
  alternates: { canonical: "/about-us" },
});

// Same copy and photos as the original About Us page.
export default function AboutPage() {
  return (
    <>
      <PageHeader path="/about-us" title="About Us" image="/images/hero-about.webp" />

      <section className="bg-surface">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <Image
              src="/images/about-mission.webp"
              alt="Figurines of a team meeting in a modern office, seen from above"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">Our mission is clear</h2>
            <p className="mt-5 text-lg text-muted">{company.approach}</p>
            <p className="mt-5 text-lg font-medium text-ink">{company.mission}</p>

            <h3 className="mt-10 text-lg font-semibold">Our Values</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {company.values.map((v) => (
                <li key={v} className="flex items-center gap-3 rounded-lg border border-line p-4 font-medium text-ink">
                  <CheckCircle2 aria-hidden className="size-5 shrink-0 text-brand" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
