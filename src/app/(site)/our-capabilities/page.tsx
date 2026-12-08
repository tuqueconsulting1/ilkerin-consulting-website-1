import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { CapabilitiesScene } from "@/components/motion/capabilities-scene";
import { PageHeader } from "@/components/site/page-header";

export const metadata: Metadata = withSocial({
  title: "Our Capabilities",
  description:
    "Tax and compliance, people development, corporate finance advisory, and technology and data services for banks, digital lenders, pension funds and regulators.",
  alternates: { canonical: "/our-capabilities" },
});

// Same four capabilities, copy and order as the original page, shown one per scroll in a pinned
// scene (components/motion/capabilities-scene.tsx). Each has an anchor (#slug) so links from the
// home page land on the right capability.
export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader path="/our-capabilities" title="Our Capabilities" image="/images/hero-capabilities.webp" />
      <CapabilitiesScene />
    </>
  );
}
