import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <p className="font-heading text-6xl font-semibold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The page may have moved when we updated our website. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/contacts" variant="outline">
          Contact us
        </ButtonLink>
      </div>
      <h2 className="mt-14 text-lg font-semibold">Our Capabilities</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/our-capabilities#${s.slug}`} className="font-medium text-brand-dark hover:underline">
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
