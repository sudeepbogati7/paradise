"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type GalleryState = { ok?: boolean; error?: string } | undefined;

async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Not authorized");
  return session.user;
}

function revalidateGallery() {
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/"); // home marquee
}

/** Add a gallery image. `src` comes from the uploader; appended to the end. */
export async function createGalleryImage(_state: GalleryState, formData: FormData): Promise<GalleryState> {
  await assertAdmin();
  const src = String(formData.get("src") ?? "").trim();
  const alt = String(formData.get("alt") ?? "").trim();
  const tall = formData.get("tall") === "on";
  if (!src) return { error: "Upload an image first." };

  const last = await prisma.galleryImage.findFirst({ orderBy: { order: "desc" }, select: { order: true } });
  const order = (last?.order ?? -1) + 1;

  await prisma.galleryImage.create({ data: { src, alt, tall, order, published: true } });
  revalidateGallery();
  return { ok: true };
}

/** Update an existing image's caption / tall / src. */
export async function updateGalleryImage(id: string, _state: GalleryState, formData: FormData): Promise<GalleryState> {
  await assertAdmin();
  const src = String(formData.get("src") ?? "").trim();
  const alt = String(formData.get("alt") ?? "").trim();
  const tall = formData.get("tall") === "on";
  if (!src) return { error: "Image is required." };

  await prisma.galleryImage.update({ where: { id }, data: { src, alt, tall } });
  revalidateGallery();
  return { ok: true };
}

export async function deleteGalleryImage(id: string): Promise<void> {
  await assertAdmin();
  await prisma.galleryImage.delete({ where: { id } });
  revalidateGallery();
}

export async function toggleGalleryPublished(id: string, published: boolean): Promise<void> {
  await assertAdmin();
  await prisma.galleryImage.update({ where: { id }, data: { published } });
  revalidateGallery();
}

/** Move an image up or down in display order by swapping with its neighbour. */
export async function moveGalleryImage(id: string, direction: "up" | "down"): Promise<void> {
  await assertAdmin();
  const all = await prisma.galleryImage.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    select: { id: true, order: true },
  });
  const idx = all.findIndex((g) => g.id === id);
  if (idx === -1) return;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= all.length) return;

  const a = all[idx];
  const b = all[swapIdx];
  // swap their order values (handle equal/legacy zero orders by normalising)
  await prisma.$transaction([
    prisma.galleryImage.update({ where: { id: a.id }, data: { order: b.order } }),
    prisma.galleryImage.update({ where: { id: b.id }, data: { order: a.order } }),
  ]);
  revalidateGallery();
}
