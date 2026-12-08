import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { company, mainNav } from "@/content/site";
import { getPublishedPosts } from "@/lib/insights";
import { getSiteSettings, telHref } from "@/lib/site-settings";

// Quick Links in the same order as the original footer, plus the team page and booking form.
const quickLinks = [
  ...["/", "/about-us", "/our-capabilities", "/blog", "/contacts"].map((href) => mainNav.find((n) => n.href === href)!),
  { href: "/about-us/our-team", label: "Our Team" },
  { href: "/book-consultation", label: "Book a free consultation" },
];

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function Footer() {
  const [{ settings }, posts] = await Promise.all([getSiteSettings(), getPublishedPosts()]);

  return (
    <footer className="bg-ink text-white/75">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-16">
        <div>
          <Image
            src="/brand/logo-white.png"
            alt={settings.companyName}
            width={133}
            height={56}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{company.about}</p>
        </div>

        <FooterColumn title="Quick Links">
          {quickLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Recent Posts">
          {posts.slice(0, 3).map((p) => (
            <FooterLink key={p.id} href={`/blog/${p.slug}`}>
              {p.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-light" />
              <span>{settings.address}</span>
            </li>
            <li>
              <a href={telHref(settings.primaryPhone)} className="flex gap-3 hover:text-white">
                <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-light" />
                {settings.primaryPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.primaryEmail}`} className="flex gap-3 break-all hover:text-white">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-light" />
                {settings.primaryEmail}
              </a>
            </li>
          </ul>
          {settings.socialLinks.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold" aria-label="Follow us">
              {settings.socialLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-brand-light">
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {settings.companyName}. All rights reserved.
          </p>
          <Link href="/privacy" className="hover:text-white">
            Privacy policy
          </Link>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="hover:text-white">
        {children}
      </Link>
    </li>
  );
}
