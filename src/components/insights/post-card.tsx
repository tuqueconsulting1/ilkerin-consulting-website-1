import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type PostSummary } from "@/lib/insights";
import { cn } from "@/lib/cn";

export function PostCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface hover:border-brand motion-safe:transition-colors",
        featured && "lg:grid lg:grid-cols-2",
      )}
    >
      <div className={cn("relative aspect-[16/9] bg-surface-alt", featured && "lg:aspect-auto lg:min-h-80")}>
        {post.coverImageUrl && (
          <Image
            src={post.coverImageUrl}
            alt={post.coverImageAlt ?? ""}
            fill
            sizes={featured ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
            className="object-cover"
            loading={featured ? "eager" : undefined}
            fetchPriority={featured ? "high" : undefined}
          />
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-10")}>
        {post.categories.length > 0 && (
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
            {post.categories.map((c) => c.name).join(" · ")}
          </p>
        )}
        <h2 className={cn("mt-3 font-semibold leading-snug group-hover:text-brand-dark", featured ? "text-2xl sm:text-3xl" : "text-lg")}>
          {/* Stretched link: the whole card is clickable, one link in the a11y tree. */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        {post.excerpt && (
          <p className={cn("mt-3 text-muted", featured ? "line-clamp-4" : "line-clamp-3 text-sm")}>{post.excerpt}</p>
        )}
        <p className="mt-auto pt-6 text-sm text-muted">
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          <span aria-hidden> · </span>
          {post.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}
