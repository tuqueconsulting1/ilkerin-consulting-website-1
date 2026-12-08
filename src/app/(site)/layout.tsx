import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScrollZoom } from "@/components/motion/scroll-zoom";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { OrganizationJsonLd } from "@/components/site/organization-json-ld";

/** Public website chrome. The admin dashboard (M6) gets its own layout. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <OrganizationJsonLd />
      {/* Content blocks zoom in as they scroll into view (every public page). */}
      <ScrollZoom />
      {/* Cookieless page views and Core Web Vitals (public site only, not the dashboard). */}
      <Suspense>
        <Analytics />
        <SpeedInsights />
      </Suspense>
    </>
  );
}
