import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { notFound } from "next/navigation";
import { CategoryFilter } from "@/components/insights/category-filter";
import { PostCard } from "@/components/insights/post-card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { getActiveCategories, getPublishedPosts } from "@/lib/insights";

// These pages read `params` before any <Suspense>. Without this, regenerating them
// after a cache tag is expired (e.g. the dashboard saving site settings, which the
// header and footer use) fails with a 500. Known slugs are still prerendered at build.
export const instant = false;

export async function generateStaticParams() {
  const categories = await getActiveCategories();
  // Cache Components needs at least one param; unknown slugs 404 below.
  return categories.length ? categories.map((c) => ({ slug: c.slug })) : [{ slug: "tax-and-compliance" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = (await getActiveCategories()).find((c) => c.slug === slug);
  if (!category) return { title: "Page not found", robots: { index: false } };
  return withSocial({
    title: category.name,
    description: `Articles from Ilkerin Consulting on ${category.name.toLowerCase()} in Kenya's financial sector.`,
    alternates: { canonical: `/blog/category/${slug}` },
  });
}

export default async function CategoryPage({ params }: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const [categories, posts] = await Promise.all([getActiveCategories(), getPublishedPosts()]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const filtered = posts.filter((p) => p.categories.some((c) => c.slug === slug));

  return (
    <>
      <PageHeader
        path={`/blog/category/${slug}`}
        title={category.name}
        breadcrumbs={[{ href: "/blog", label: "Blog" }]}
        image="/images/hero-blog.webp"
      />
      <Section>
        <CategoryFilter categories={categories} active={slug} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
