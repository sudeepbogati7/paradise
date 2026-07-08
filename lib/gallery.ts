import { prisma } from "@/lib/prisma";
import { galleryPhotos, type GalleryItem } from "@/lib/data";

export type GalleryRecord = GalleryItem & { id?: string };

/**
 * Published gallery images for the public site. Falls back to the static
 * `galleryPhotos` set if the DB is empty or unreachable (so the gallery still
 * renders before seeding / if the DB is down).
 */
export async function getGalleryImages(): Promise<GalleryRecord[]> {
  try {
    const rows = await prisma.galleryImage.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      select: { id: true, src: true, alt: true, tall: true },
    });
    if (rows.length === 0) return galleryPhotos;
    return rows.map((r) => ({ id: r.id, src: r.src, alt: r.alt, tall: r.tall }));
  } catch (e) {
    console.error("[gallery] getGalleryImages failed — using static fallback:", e instanceof Error ? e.message : e);
    return galleryPhotos;
  }
}

/** All gallery images (admin) including unpublished. */
export async function getAllGalleryImages() {
  try {
    return await prisma.galleryImage.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}
