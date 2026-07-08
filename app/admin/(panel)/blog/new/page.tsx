import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createPost } from "@/app/actions/blog";
import BlogForm from "@/components/admin/BlogForm";

export const metadata = { title: "New post — Admin — Paradise Adventure" };

export default async function NewBlogPost() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <Link href="/admin/blog" className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">← All posts</Link>
      <h1 className="display mt-3 text-3xl text-ink sm:text-4xl">New post</h1>
      <p className="mt-2 text-ink-soft">Publishes to the journal immediately.</p>
      <div className="mt-8">
        <BlogForm action={createPost} submitLabel="Publish post" />
      </div>
    </div>
  );
}
