import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostCard } from "@/components/insights/post-card";
import { ShareLinks } from "@/components/insights/share-links";
import { CtaBand } from "@/components/site/cta-band";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { sanitizeArticleHtml } from "@/lib/html";
import { formatPostDate, getPost, getPublishedPosts, getRelatedPosts } from "@/lib/insights";
import { absoluteUrl } from "@/lib/site-url";

// These pages read `params` before any <Suspense>. Without this, regenerating them
// after a cache tag is expired (e.g. the dashboard saving site settings, which the
// header and footer use) fails with a 500. Known slugs are still prerendered at build.
export const instant = false;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  // Cache Components needs at least one param; unknown slugs 404 below.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Page not found", robots: { index: false } };
  const description = post.seoDescription ?? post.excerpt ?? undefined;
  return withSocial({
    title: post.seoTitle ?? post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      ...(post.coverImageUrl ? { images: [{ url: post.coverImageUrl, alt: post.coverImageAlt ?? post.title }] } : {}),
    },
    ...(post.coverImageUrl ? { twitter: { images: [post.coverImageUrl] } } : {}),
  });
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const authorName = post.author?.name ?? "Ilkerin Consulting";
  // Imported WordPress excerpts are just the first paragraph; don't repeat it above the article.
  const plainStart = post.bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  const showExcerpt = post.excerpt && !plainStart.startsWith(post.excerpt.replace(/\s+/g, " ").slice(0, 60));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    image: post.coverImageUrl ? [post.coverImageUrl] : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: url,
    author: post.author
      ? { "@type": "Person", name: post.author.name, jobTitle: post.author.role ?? undefined }
      : { "@type": "Organization", name: "Ilkerin Consulting", url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      name: "Ilkerin Consulting",
      logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo-color.png") },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped so it can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article>
        <header className="border-b border-line bg-surface-alt">
          <Container className="max-w-4xl py-12 sm:py-16">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand-dark"
            >
              <ArrowLeft aria-hidden className="size-4" /> Back to Blog
            </Link>
            {post.categories.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {post.categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/blog/category/${c.slug}`}
                      className="text-xs font-semibold uppercase tracking-wider text-brand-dark hover:underline"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
            {showExcerpt && <p className="mt-5 text-lg text-muted sm:text-xl">{post.excerpt}</p>}
            <p className="mt-6 text-sm text-muted">
              By <span className="font-semibold text-ink">{authorName}</span>
              <span aria-hidden> · </span>
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              <span aria-hidden> · </span>
              {post.readingMinutes} min read
            </p>
          </Container>
        </header>

        {post.coverImageUrl && (
          <Container className="max-w-5xl">
            <div className="relative -mb-4 mt-10 aspect-[16/8] overflow-hidden rounded-xl bg-surface-alt">
              <Image
                src={post.coverImageUrl}
                alt={post.coverImageAlt ?? ""}
                fill
                loading="eager"
                fetchPriority="high" // the cover is the largest element on the page (LCP)
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        )}

        <Container className="max-w-3xl py-14 sm:py-16">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(post.bodyHtml) }} />
          <div className="mt-14 border-t border-line pt-8">
            <ShareLinks url={url} title={post.title} />
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Section tone="alt" title="Recent Posts">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
