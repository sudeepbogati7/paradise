"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type BlogAdminState = { error?: string } | undefined;

async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Not authorized");
  return session.user;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);

/**
 * Content sections arrive as parallel arrays: sec_heading[] and sec_body[]
 * (body is a textarea, one paragraph per line). Empty rows are dropped.
 */
function parseSections(formData: FormData) {
  const headings = formData.getAll("sec_heading").map(String);
  const bodies = formData.getAll("sec_body").map(String);
  const sections: { heading: string; paragraphs: string[] }[] = [];
  for (let i = 0; i < headings.length; i++) {
    const heading = headings[i]?.trim();
    const paragraphs = String(bodies[i] ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!heading && paragraphs.length === 0) continue;
    sections.push({ heading: heading ?? "", paragraphs });
  }
  return sections;
}

function parseForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim() || slugify(title);
  return {
    title,
    slug: slugify(slug),
    category: String(formData.get("category") ?? "").trim() || "Field notes",
    readTime: String(formData.get("readTime") ?? "").trim() || "5 min read",
    image: String(formData.get("image") ?? "").trim(),
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    content: parseSections(formData),
    published: formData.get("published") === "on",
  };
}

export async function createPost(_state: BlogAdminState, formData: FormData): Promise<BlogAdminState> {
  await assertAdmin();
  const data = parseForm(formData);
  if (!data.title || !data.slug) return { error: "Title is required." };
  if (!data.excerpt) return { error: "An excerpt is required." };

  const exists = await prisma.blogPost.findUnique({ where: { slug: data.slug } });
  if (exists) return { error: "A post with that slug already exists." };

  await prisma.blogPost.create({ data });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/");
  redirect("/admin/blog");
}

export async function updatePost(id: string, _state: BlogAdminState, formData: FormData): Promise<BlogAdminState> {
  await assertAdmin();
  const data = parseForm(formData);
  if (!data.title || !data.slug) return { error: "Title is required." };

  const clash = await prisma.blogPost.findFirst({ where: { slug: data.slug, NOT: { id } } });
  if (clash) return { error: "Another post already uses that slug." };

  await prisma.blogPost.update({ where: { id }, data });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${data.slug}`);
  revalidatePath("/");
  redirect("/admin/blog");
}

export async function deletePost(id: string): Promise<void> {
  await assertAdmin();
  await prisma.blogPost.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/");
}

export async function togglePostPublished(id: string, published: boolean): Promise<void> {
  await assertAdmin();
  const post = await prisma.blogPost.update({ where: { id }, data: { published }, select: { slug: true } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/");
}
