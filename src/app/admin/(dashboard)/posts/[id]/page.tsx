import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Eye, Trash2 } from "lucide-react";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { PageTitle } from "@/components/admin/page-title";
import { PostForm } from "@/components/admin/post-form";
import { buttonClasses } from "@/components/ui/button";
import { requireStaff } from "@/lib/admin/auth";
import { formatDateTime, isFuture } from "@/lib/admin/labels";
import { getPostEditorOptions, toNairobiInput } from "@/lib/admin/posts";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { deletePost } from "../actions";

export const metadata: Metadata = { title: "Edit article" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createSupabaseServerClient();
  const [{ data: post }, options] = await Promise.all([
    supabase.from("posts").select("*, post_categories(category_id)").eq("id", id).maybeSingle(),
    getPostEditorOptions(),
  ]);
  if (!post) notFound();

  const isLive = post.status === "published" && Boolean(post.published_at) && !isFuture(post.published_at);
  const created =
    query.created === "published"
      ? "Published. It's live on the website now."
      : query.created === "draft"
        ? "Draft saved. Publish it when it's ready."
        : null;

  return (
    <>
      {created && (
        <p role="status" className="mb-6 rounded-lg border border-green-700/25 bg-green-50 p-3.5 text-sm text-green-900">
          {created}
        </p>
      )}
      <PageTitle
        title="Edit article"
        back={{ href: "/admin/posts", label: "All articles" }}
        description={`Last saved ${formatDateTime(post.updated_at)}`}
        actions={
          <>
            <a href={`/admin/posts/${post.id}/preview`} target="_blank" rel="noopener" className={buttonClasses("outline", "sm")}>
              <Eye aria-hidden className="size-4" /> Preview<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {isLive && (
              <a href={`/blog/${post.slug}`} target="_blank" rel="noopener" className={buttonClasses("outline", "sm")}>
                <ExternalLink aria-hidden className="size-4" /> View live<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </>
        }
      />

      <PostForm
        categories={options.categories}
        authors={options.authors}
        post={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? "",
          body_html: post.body_html,
          cover_image_url: post.cover_image_url ?? "",
          cover_image_alt: post.cover_image_alt ?? "",
          author_id: post.author_id ?? "",
          status: post.status,
          published_at: toNairobiInput(post.published_at),
          seo_title: post.seo_title ?? "",
          seo_description: post.seo_description ?? "",
          categoryIds: post.post_categories.map((pc) => pc.category_id),
        }}
      />

      <form action={deletePost} className="mt-10 border-t border-line pt-6">
        <input type="hidden" name="id" value={post.id} />
        <ConfirmSubmit message={`Delete "${post.title}" permanently? This can't be undone.`}>
          <Trash2 aria-hidden className="size-4" /> Delete article
        </ConfirmSubmit>
      </form>
    </>
  );
}
