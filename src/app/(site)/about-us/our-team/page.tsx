import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { TeamCard } from "@/components/site/team-card";
import { Section } from "@/components/ui/section";
import { getTeamMembers } from "@/lib/team";

export const metadata: Metadata = withSocial({
  title: "Our Team",
  description:
    "Meet the Ilkerin Consulting team: specialists in tax and compliance, corporate finance, technology and data, and people development.",
  alternates: { canonical: "/about-us/our-team" },
});

export default async function TeamPage() {
  const team = await getTeamMembers();

  return (
    <>
      <PageHeader
        path="/about-us/our-team"
        title="Our Team"
        breadcrumbs={[{ href: "/about-us", label: "About Us" }]}
        image="/images/hero-about.webp"
      />

      <Section>
        <h2 className="sr-only">Team members</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.id}>
              <TeamCard member={m} />
            </li>
          ))}
        </ul>
      </Section>

    </>
  );
}
