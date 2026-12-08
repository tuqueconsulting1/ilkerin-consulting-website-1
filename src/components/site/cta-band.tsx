import { Phone } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { consultationCta } from "@/content/site";
import { getSiteSettings, telHref } from "@/lib/site-settings";

type CtaBandProps = { title?: string; text?: string };

/** Closing call to action used at the bottom of most pages. */
export async function CtaBand({ title = "Get Started with a Free Consultation Today", text }: CtaBandProps) {
  const { settings } = await getSiteSettings();

  return (
    <section className="bg-surface-alt">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-8 rounded-xl bg-ink px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
            {text && <p className="mt-3 text-white/75">{text}</p>}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={consultationCta.href} size="lg">
              {consultationCta.label}
            </ButtonLink>
            <a href={telHref(settings.primaryPhone)} className={buttonClasses("outline-light", "lg")}>
              <Phone aria-hidden className="size-4" />
              {settings.primaryPhone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
