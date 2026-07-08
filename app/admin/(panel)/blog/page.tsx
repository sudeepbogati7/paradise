import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import BlogRowActions from "@/components/admin/BlogRowActions";

export const metadata = { title: "Blog — Admin — Paradise Adventure" };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function AdminBlog() {
  await requireAdmin();
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, slug: true, title: true, category: true, image: true, published: true, createdAt: true },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-[#c5621a]">Journal</p>
          <h1 className="display mt-2 text-3xl text-ink sm:text-4xl">Blog posts</h1>
          <p className="mt-2 text-ink-soft">Write, edit and publish stories for the journal.</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="rounded-full bg-coral px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
        >
          + New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-cream p-10 text-center text-ink-soft">
          No posts yet. Create your first story.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {posts.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-cream p-4">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                {p.image && <Image src={p.image} alt="" fill sizes="96px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="display text-lg leading-tight text-ink">{p.title}</span>
                  {!p.published && (
                    <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-muted ring-1 ring-line">Draft</span>
                  )}
                </div>
                <p className="text-[0.72rem] text-muted">{p.category} · {dateFmt.format(p.createdAt)}</p>
              </div>
              <BlogRowActions id={p.id} published={p.published} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
