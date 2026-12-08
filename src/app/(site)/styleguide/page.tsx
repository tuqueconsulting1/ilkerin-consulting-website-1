import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { serviceIcons } from "@/components/site/service-icons";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, ServiceCard, TestimonialCard } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { Section } from "@/components/ui/section";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "brand", hex: "#F15A29", use: "Accents, icons, borders", className: "bg-brand" },
  { name: "brand-light", hex: "#FF6716", use: "Orange text on dark", className: "bg-brand-light" },
  { name: "brand-dark", hex: "#C9431A", use: "Buttons, orange text on white", className: "bg-brand-dark" },
  { name: "ink", hex: "#23282B", use: "Headings, dark sections", className: "bg-ink" },
  { name: "text", hex: "#333333", use: "Body text", className: "bg-text" },
  { name: "muted", hex: "#6B6B6B", use: "Secondary text", className: "bg-muted" },
  { name: "line", hex: "#E2E2E2", use: "Borders", className: "bg-line" },
  { name: "surface-alt", hex: "#F7F7F7", use: "Alternate sections", className: "bg-surface-alt" },
];

/** Internal page for reviewing M2 components (noindex, not linked). */
export default function StyleguidePage() {
  return (
    <>
      <Section title="Style guide" intro="Brand tokens and components for the Ilkerin Consulting website.">
        <h3 className="text-lg font-semibold">Colours</h3>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-lg border border-line">
              <div className={`h-16 ${c.className}`} />
              <div className="p-3 text-sm">
                <div className="font-semibold text-ink">{c.name}</div>
                <div className="font-mono text-xs text-muted">{c.hex}</div>
                <div className="mt-1 text-xs text-muted">{c.use}</div>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-lg font-semibold">Typography</h3>
        <div className="mt-4 space-y-3">
          <p className="font-heading text-5xl font-semibold text-ink">Heading 1, Poppins</p>
          <p className="font-heading text-3xl font-semibold text-ink">Heading 2, Poppins</p>
          <p className="font-heading text-xl font-semibold text-ink">Heading 3, Poppins</p>
          <p className="max-w-2xl">
            Body text in Open Sans. We help financial institutions stay compliant, raise capital and build the
            systems and teams they need to grow.
          </p>
          <p className="text-sm text-muted">Small muted text for captions and hints.</p>
        </div>

        <h3 className="mt-12 text-lg font-semibold">Buttons</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <ButtonLink href="#">Primary</ButtonLink>
          <ButtonLink href="#" variant="secondary">
            Secondary
          </ButtonLink>
          <ButtonLink href="#" variant="outline">
            Outline
          </ButtonLink>
          <ButtonLink href="#" variant="link">
            Text link
          </ButtonLink>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section tone="alt" title="Cards">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            href={`/our-capabilities#${services[0].slug}`}
            title={services[0].title}
            description={services[0].description}
            items={services[0].items}
            icon={serviceIcons[services[0].slug]}
          />
          <TestimonialCard
            quote="Placeholder testimonial. Real client quotes will be managed from the admin dashboard."
            name="Client Name"
            role="Chief Executive Officer"
            company="Client Company"
          />
          <Card>
            <h3 className="text-xl font-semibold">Plain card</h3>
            <p className="mt-3 text-muted">A simple bordered container for any content.</p>
          </Card>
        </div>
      </Section>

      <Section title="Form fields">
        <form className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <Field id="sg-name" label="Full name" required>
            <Input id="sg-name" name="name" autoComplete="name" required />
          </Field>
          <Field id="sg-email" label="Email" required hint="We'll reply within one working day.">
            <Input id="sg-email" name="email" type="email" autoComplete="email" aria-describedby="sg-email-hint" required />
          </Field>
          <Field id="sg-service" label="Service of interest">
            <Select id="sg-service" name="service" defaultValue="">
              <option value="" disabled>
                Choose a service
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field id="sg-phone" label="Phone" error="Enter a valid phone number.">
            <Input id="sg-phone" name="phone" type="tel" aria-invalid="true" aria-describedby="sg-phone-error" defaultValue="0722" />
          </Field>
          <div className="sm:col-span-2">
            <Field id="sg-message" label="Message" required>
              <Textarea id="sg-message" name="message" required />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Button type="button">Send message</Button>
          </div>
        </form>
      </Section>

      <CtaBand />
    </>
  );
}
