import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Public files in Supabase Storage (team photos, blog images).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  partialPrefetching: true,
  poweredByHeader: false,
  // Baseline security headers for every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          // No includeSubDomains: email, webmail and cPanel subdomains stay on the old host, and a
          // two-year HSTS rule would break any of them that ever lacks a valid certificate.
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
    ];
  },
  // Old URLs -> current pages (permanent, so search engines move rankings over). The main pages keep
  // their original WordPress addresses (/our-capabilities, /about-us, /blog, /contacts); these cover
  // the WordPress extras and the addresses used by earlier previews of this site.
  async redirects() {
    const toHome = ["/home", "/sample-page", "/corporate-3-news", "/corporate-3-landing", "/shop", "/cart", "/checkout", "/my-account"];
    const capability = (slug: string) => `/our-capabilities#${slug}`;
    return [
      // WordPress
      { source: "/contact-us", destination: "/contacts", permanent: true },
      { source: "/category/:slug", destination: "/blog/category/:slug", permanent: true },
      // Slug typo fixed in the new site
      {
        source: "/2024/06/23/pricing-for-digital-financila-products",
        destination: "/blog/pricing-for-digital-financial-products",
        permanent: true,
      },
      // WordPress date-based post URLs: /2024/08/02/slug
      {
        source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      { source: "/portfolio/:slug*", destination: capability("corporate-finance"), permanent: true },
      { source: "/wpt-testimonial/:id*", destination: "/", permanent: true },
      { source: "/author/:slug*", destination: "/about-us", permanent: true },
      { source: "/feed", destination: "/feed.xml", permanent: true },
      { source: "/comments/feed", destination: "/feed.xml", permanent: true },
      { source: "/category/:slug/feed", destination: "/feed.xml", permanent: true },
      ...toHome.map((source) => ({ source, destination: "/", permanent: true })),
      // Earlier addresses of this site (previews, M3–M9)
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/team", destination: "/about-us/our-team", permanent: true },
      { source: "/services", destination: "/our-capabilities", permanent: true },
      { source: "/services/:slug", destination: capability(":slug"), permanent: true },
      { source: "/industries", destination: "/", permanent: true },
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/insights/category/:slug", destination: "/blog/category/:slug", permanent: true },
      { source: "/insights/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/contact", destination: "/contacts", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
