import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { CategoryFilter } from "@/components/insights/category-filter";
import { PostCard } from "@/components/insights/post-card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { getActiveCategories, getPublishedPosts } from "@/lib/insights";

export const metadata: Metadata = withSocial({
  title: "Blog",
  description:
    "Articles from Ilkerin Consulting on tax, compliance, data governance and pricing in Kenya's digital financial services sector.",
  alternates: { canonical: "/blog" },
});

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPublishedPosts(), getActiveCategories()]);
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader path="/blog" title="Blog" image="/images/hero-blog.webp" />

      <Section>
        {posts.length === 0 ? (
          <p className="text-lg text-muted">New articles are on their way. Check back soon.</p>
        ) : (
          <>
            <CategoryFilter categories={categories} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <PostCard post={featured} featured />
              </div>
              {rest.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </>
        )}
      </Section>

    </>
  );
}
