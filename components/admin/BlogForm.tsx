"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";
import type { BlogAdminState } from "@/app/actions/blog";

export type BlogFormValues = {
  title: string;
  slug: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: { heading: string; paragraphs: string[] }[];
  published: boolean;
};

const field =
  "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink";
const label = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted";

export default function BlogForm({
  action,
  initial,
  submitLabel,
}: {
  action: (state: BlogAdminState, formData: FormData) => Promise<BlogAdminState>;
  initial?: Partial<BlogFormValues>;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState<BlogAdminState, FormData>(action, undefined);
  const emptySection = { heading: "", paragraphs: [] as string[] };
  const [sections, setSections] = useState(
    initial?.content?.length ? initial.content : [emptySection],
  );

  return (
    <form action={formAction} className="space-y-8">
      {state?.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.error}</div>
      )}

      {/* basics */}
      <section className="rounded-2xl border border-line bg-cream p-6">
        <h2 className="display text-xl text-ink">Post basics</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label><span className={label}>Title</span><input name="title" defaultValue={initial?.title} required className={field} placeholder="Upper Dolpo: inside the forbidden kingdom" /></label>
          <label><span className={label}>Slug (URL — auto from title if blank)</span><input name="slug" defaultValue={initial?.slug} className={field} placeholder="upper-dolpo-forbidden-kingdom" /></label>
          <label><span className={label}>Category</span><input name="category" defaultValue={initial?.category} className={field} placeholder="Destinations" /></label>
          <label><span className={label}>Read time</span><input name="readTime" defaultValue={initial?.readTime} className={field} placeholder="7 min read" /></label>
        </div>
        <label className="mt-4 block"><span className={label}>Excerpt (shown on cards & at the top)</span><textarea name="excerpt" defaultValue={initial?.excerpt} rows={3} required className={`${field} resize-none`} /></label>
        <label className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink">
          <input type="checkbox" name="published" defaultChecked={initial?.published ?? true} className="h-4 w-4 accent-coral" /> Published
        </label>
      </section>

      {/* cover image */}
      <section className="rounded-2xl border border-line bg-cream p-6">
        <h2 className="display text-xl text-ink">Cover image</h2>
        <div className="mt-4">
          <ImageUpload name="image" label="Cover image" initialUrl={initial?.image} />
        </div>
      </section>

      {/* content sections */}
      <section className="rounded-2xl border border-line bg-cream p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="display text-xl text-ink">Body</h2>
            <p className="mt-1 text-sm text-ink-soft">Each section has a heading and paragraphs (one per line).</p>
          </div>
          <button type="button" onClick={() => setSections((s) => [...s, emptySection])} className="shrink-0 rounded-full border border-line px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-coral">
            + Add section
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {sections.map((sec, i) => (
            <div key={i} className="rounded-xl border border-line p-4">
              <div className="flex items-start gap-3">
                <input name="sec_heading" defaultValue={sec.heading} className={field} placeholder="Section heading" />
                <button type="button" onClick={() => setSections((s) => s.filter((_, j) => j !== i))} className="shrink-0 rounded-lg px-3 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-danger">
                  Remove
                </button>
              </div>
              <textarea
                name="sec_body"
                defaultValue={(sec.paragraphs ?? []).join("\n")}
                rows={5}
                className={`${field} mt-3 resize-none`}
                placeholder={"One paragraph per line.\n\nBlank lines are ignored."}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="rounded-full bg-ink px-8 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-ink disabled:opacity-60">
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link href="/admin/blog" className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">Cancel</Link>
      </div>
    </form>
  );
}
