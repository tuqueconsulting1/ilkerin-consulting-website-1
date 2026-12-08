import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { getSiteSettings, telHref } from "@/lib/site-settings";

export const metadata: Metadata = withSocial({
  title: "Contact Us",
  description:
    "Contact Ilkerin Consulting in Nairobi. Call, email or visit us at Regent Court, Argwings Kodhek Road, or book a free consultation.",
  alternates: { canonical: "/contacts" },
});

export default async function ContactPage() {
  const { settings } = await getSiteSettings();
  // I & A Centre, Regent Court (same place as the "Get Directions" link on the old site).
  const officeCoords = "-1.2944008,36.7963857";
  const directionsUrl = settings.mapUrl;

  return (
    <>
      <PageHeader path="/contacts" title="Contact Us" image="/images/hero-contact.webp" />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-xl border border-line p-6 sm:p-8">
            <h2 className="text-xl font-semibold leading-snug sm:text-2xl">
              Thank you for your interest. Please fill out the form below to inquire about our work at Ilkerin
              Consulting.
            </h2>
            <p className="mt-2 text-muted">Fields marked * are required.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-8">
            <ContactBlock icon={<Phone aria-hidden />} title="Call Us">
              <ul className="space-y-1.5">
                {settings.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className="font-medium text-ink hover:text-brand-dark">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </ContactBlock>

            <ContactBlock icon={<Mail aria-hidden />} title="Email Us">
              <ul className="space-y-1.5">
                {settings.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} className="break-all font-medium text-ink hover:text-brand-dark">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </ContactBlock>

            <ContactBlock icon={<MapPin aria-hidden />} title="Visit Us">
              <address className="not-italic text-text">{settings.address}</address>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-semibold text-brand-dark hover:underline"
              >
                Get Directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </ContactBlock>

          </div>
        </div>
      </Section>

      <section aria-label="Office location" className="h-[26rem] border-t border-line">
        <iframe
          title="Map showing the Ilkerin Consulting office at Regent Court, Argwings Kodhek Road, Nairobi"
          src={`https://www.google.com/maps?q=${officeCoords}&z=16&output=embed`}
          className="size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}

function ContactBlock({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-dark [&_svg]:size-5">
        {icon}
      </span>
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}
