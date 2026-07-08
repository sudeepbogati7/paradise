import { requireAdmin } from "@/lib/auth";
import { getAllGalleryImages } from "@/lib/gallery";
import GalleryAddForm from "@/components/admin/GalleryAddForm";
import GalleryRow from "@/components/admin/GalleryRow";

export const metadata = { title: "Gallery — Admin — Paradise Adventure" };

export default async function AdminGallery() {
  await requireAdmin();
  const images = await getAllGalleryImages();

  return (
    <div>
      <p className="eyebrow text-[#c5621a]">Media</p>
      <h1 className="display mt-2 text-3xl text-ink sm:text-4xl">Gallery</h1>
      <p className="mt-2 text-ink-soft">Add, caption, reorder, hide or delete the photos shown on the home page and the gallery page.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <GalleryAddForm />
        </div>

        <div>
          {images.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-cream p-10 text-center text-ink-soft">
              No photos yet. Add your first on the left.
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted">{images.length} photos</p>
              {images.map((img, i) => (
                <GalleryRow
                  key={img.id}
                  item={{ id: img.id, src: img.src, alt: img.alt, tall: img.tall, published: img.published }}
                  isFirst={i === 0}
                  isLast={i === images.length - 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
