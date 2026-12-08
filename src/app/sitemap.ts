import type { MetadataRoute } from "next";
import { getActiveCategories, getPublishedPosts } from "@/lib/insights";
import { absoluteUrl } from "@/lib/site-url";

// Public pages only: no admin, styleguide, demo or shop URLs.
const staticPages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/our-capabilities", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about-us/our-team", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contacts", priority: 0.7, changeFrequency: "yearly" },
  { path: "/book-consultation", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getPublishedPosts(), getActiveCategories()]);

  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), priority: p.priority, changeFrequency: p.changeFrequency })),
    ...categories.map((c) => ({ url: absoluteUrl(`/blog/category/${c.slug}`), priority: 0.5, changeFrequency: "weekly" as const })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.publishedAt,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
  ];
}
