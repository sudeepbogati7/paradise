import { prisma } from "@/lib/prisma";
import { blogPosts as staticPosts, type BlogPost } from "@/lib/data";

export type BlogSection = { heading: string; paragraphs: string[] };

/** A post shaped for the UI (compatible with the static BlogPost type). */
export type PostRecord = BlogPost & { id?: string };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

type DbRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: unknown;
  createdAt: Date;
};

function toPost(r: DbRow): PostRecord {
  const content = Array.isArray(r.content) ? (r.content as BlogSection[]) : [];
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    category: r.category,
    readTime: r.readTime,
    image: r.image,
    excerpt: r.excerpt,
    date: dateFmt.format(r.createdAt),
    content,
  };
}

const selectPublic = {
  id: true,
  slug: true,
  title: true,
  category: true,
  readTime: true,
  image: true,
  excerpt: true,
  content: true,
  createdAt: true,
} as const;

/** Published posts for the public journal. Falls back to the static set if the
 *  DB is empty or unreachable (so content still shows before seeding). */
export async function getPublishedPosts(): Promise<PostRecord[]> {
  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: selectPublic,
    });
    if (rows.length === 0) return staticPosts;
    return rows.map(toPost);
  } catch (e) {
    console.error("[blog] getPublishedPosts failed — using static fallback:", e instanceof Error ? e.message : e);
    return staticPosts;
  }
}

/** A single published post by slug (DB, else static fallback). */
export async function getPostBySlug(slug: string): Promise<PostRecord | null> {
  try {
    const row = await prisma.blogPost.findFirst({ where: { slug, published: true }, select: selectPublic });
    if (row) return toPost(row);
  } catch (e) {
    console.error("[blog] getPostBySlug failed:", e instanceof Error ? e.message : e);
  }
  return staticPosts.find((p) => p.slug === slug) ?? null;
}

/** All posts (admin) including unpublished. */
export async function getAllPosts() {
  try {
    return await prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
      select: { ...selectPublic, published: true, updatedAt: true },
    });
  } catch {
    return [];
  }
}
