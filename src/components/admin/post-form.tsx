"use client";

import { useState } from "react";
import { ActionForm, FormMessage, SelectField, SubmitButton, TextField, useActionForm } from "@/components/admin/form-bits";
import { ImageUpload } from "@/components/admin/image-upload";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Field, Input, describedBy } from "@/components/ui/form";
import { savePost } from "@/app/admin/(dashboard)/posts/actions";
import { idleState, slugify, type ActionState } from "@/lib/admin/form-state";

export type PostFormData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body_html: string;
  cover_image_url: string;
  cover_image_alt: string;
  author_id: string;
  status: "draft" | "published";
  published_at: string; // "YYYY-MM-DDTHH:mm" in Nairobi time, or ""
  seo_title: string;
  seo_description: string;
  categoryIds: string[];
};

function Counter({ value, max }: { value: string; max: number }) {
  const over = value.length > max;
  return (
    <span className={`text-xs ${over ? "font-semibold text-red-700" : "text-muted"}`}>
      {value.length}/{max}
    </span>
  );
}

function CountedField({
  name,
  label,
  max,
  hint,
  state,
  defaultValue,
  multiline,
}: {
  name: string;
  label: string;
  max: number;
  hint: string;
  state: ActionState;
  defaultValue: string;
  multiline?: boolean;
}) {
  const [value, setValue] = useState(defaultValue);
  const error = state.errors?.[name];
  const props = {
    id: name,
    name,
    value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy(name, { hint, error }),
    className: "",
  } as const;
  return (
    <Field id={name} label={label} hint={hint} error={error}>
      {multiline ? (
        <textarea
          {...props}
          rows={3}
          onChange={(e) => setValue(e.target.value)}
          className="block w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-base text-ink focus:border-brand focus:ring-2 focus:ring-brand/25 focus:outline-none aria-[invalid=true]:border-red-600"
        />
      ) : (
        <Input {...props} onChange={(e) => setValue(e.target.value)} />
      )}
      <div className="text-right">
        <Counter value={value} max={max} />
      </div>
    </Field>
  );
}

export function PostForm({
  post,
  categories,
  authors,
}: {
  post: PostFormData;
  categories: { id: string; name: string }[];
  authors: { id: string; name: string }[];
}) {
  const { state, pending, onSubmit } = useActionForm(savePost, idleState);
  const isNew = !post.id;
  const [slug, setSlug] = useState(post.slug);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const isPublished = post.status === "published";
  const slugError = state.errors?.slug;
  const slugHint = isPublished
    ? "Changing this breaks links people have already shared."
    : "The end of the article's web address. Filled in from the title.";

  return (
    <ActionForm pending={pending} onSubmit={onSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <input type="hidden" name="id" value={post.id} />

      <div className="min-w-0 space-y-5">
        <FormMessage state={state} />
        <TextField
          name="title"
          label="Title"
          required
          state={state}
          defaultValue={post.title}
          maxLength={200}
          onChange={(e) => {
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
        />
        <Field id="slug" label="Web address" required hint={slugHint} error={slugError}>
          <div className="flex items-stretch overflow-hidden rounded-md border border-line focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25">
            <span className="hidden items-center bg-surface-alt px-3 text-sm text-muted sm:flex">/blog/</span>
            <input
              id="slug"
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"));
              }}
              required
              aria-invalid={slugError ? true : undefined}
              aria-describedby={describedBy("slug", { hint: slugHint, error: slugError })}
              className="min-w-0 flex-1 bg-surface px-3 py-2.5 text-base text-ink focus:outline-none"
            />
          </div>
        </Field>
        <CountedField
          name="excerpt"
          label="Summary"
          max={400}
          multiline
          hint="One or two sentences shown on article cards and in search results."
          state={state}
          defaultValue={post.excerpt}
        />
        <RichTextEditor name="body_html" label="Article" defaultValue={post.body_html} error={state.errors?.body_html} />
      </div>

      <div className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        <div className="space-y-4 rounded-xl border border-line bg-surface p-5">
          <p className="text-sm">
            Status:{" "}
            <strong className={isPublished ? "text-green-800" : "text-ink"}>{isPublished ? "Published" : "Draft"}</strong>
          </p>
          <TextField
            name="published_at"
            label="Publish date"
            type="datetime-local"
            state={state}
            defaultValue={post.published_at}
            hint="Nairobi time. Leave empty to use the moment you publish. A future date schedules it."
          />
          <div className="flex flex-col gap-2">
            {isPublished ? (
              <>
                <SubmitButton name="intent" value="save">
                  Update live article
                </SubmitButton>
                <SubmitButton name="intent" value="unpublish" variant="outline" pendingLabel="Working…">
                  Unpublish
                </SubmitButton>
              </>
            ) : (
              <>
                <SubmitButton name="intent" value="publish" pendingLabel="Publishing…">
                  Publish
                </SubmitButton>
                <SubmitButton name="intent" value="save" variant="outline">
                  Save draft
                </SubmitButton>
              </>
            )}
          </div>
        </div>

        <fieldset className="space-y-2 rounded-xl border border-line bg-surface p-5">
          <legend className="float-left mb-2 text-sm font-semibold text-ink">Categories</legend>
          <div className="clear-left space-y-2">
            {categories.map((c) => (
              <label key={c.id} className="flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  name="categories"
                  value={c.id}
                  defaultChecked={post.categoryIds.includes(c.id)}
                  className="size-4.5 accent-brand-dark"
                />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-5 rounded-xl border border-line bg-surface p-5">
          <SelectField
            name="author_id"
            label="Author"
            state={state}
            defaultValue={post.author_id}
            hint="Team members marked as placeholders are never shown as authors."
            options={[{ value: "", label: "Ilkerin Consulting (no named author)" }, ...authors.map((a) => ({ value: a.id, label: a.name }))]}
          />
          <ImageUpload
            name="cover_image_url"
            label="Cover image"
            folder="insights"
            defaultValue={post.cover_image_url}
            error={state.errors?.cover_image_url}
          />
          <TextField
            name="cover_image_alt"
            label="Cover image description"
            state={state}
            defaultValue={post.cover_image_alt}
            hint="What the image shows, for screen readers. Required when there's a cover image."
            maxLength={300}
          />
        </div>

        <details className="rounded-xl border border-line bg-surface p-5" open={Boolean(state.errors?.seo_title || state.errors?.seo_description)}>
          <summary className="cursor-pointer text-sm font-semibold text-ink">Search engine settings</summary>
          <div className="mt-4 space-y-4">
            <CountedField
              name="seo_title"
              label="Search title"
              max={70}
              hint="Shown in Google results. Leave empty to use the article title."
              state={state}
              defaultValue={post.seo_title}
            />
            <CountedField
              name="seo_description"
              label="Search description"
              max={170}
              multiline
              hint="Leave empty to use the summary."
              state={state}
              defaultValue={post.seo_description}
            />
          </div>
        </details>
      </div>
    </ActionForm>
  );
}
