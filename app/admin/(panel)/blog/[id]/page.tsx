import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updatePost } from "@/app/actions/blog";
import BlogForm from "@/components/admin/BlogForm";

export default async function EditBlogPost({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  const content = Array.isArray(post.content)
    ? (post.content as { heading: string; paragraphs: string[] }[])
    : [];

  const action = updatePost.bind(null, post.id);

  return (
    <div className="max-w-3xl">
      <Link href="/admin/blog" className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">← All posts</Link>
      <h1 className="display mt-3 text-3xl text-ink sm:text-4xl">Edit · {post.title}</h1>
      <p className="mt-2 text-ink-soft">Changes publish immediately to the journal.</p>
      <div className="mt-8">
        <BlogForm
          action={action}
          submitLabel="Save changes"
          initial={{
            title: post.title,
            slug: post.slug,
            category: post.category,
            readTime: post.readTime,
            image: post.image,
            excerpt: post.excerpt,
            content,
            published: post.published,
          }}
        />
      </div>
    </div>
  );
}
