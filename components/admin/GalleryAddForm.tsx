"use client";

import { useActionState, useRef } from "react";
import ImageUpload from "@/components/admin/ImageUpload";
import { createGalleryImage, type GalleryState } from "@/app/actions/gallery";

const field = "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-ink";

export default function GalleryAddForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<GalleryState, FormData>(async (s, fd) => {
    const res = await createGalleryImage(s, fd);
    if (res?.ok) formRef.current?.reset();
    return res;
  }, undefined);

  return (
    <form ref={formRef} action={action} className="rounded-2xl border border-line bg-cream p-6">
      <h2 className="display text-xl text-ink">Add a photo</h2>
      <div className="mt-4 space-y-4">
        <ImageUpload name="src" label="Image" />
        <label className="block">
          <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Caption / alt text</span>
          <input name="alt" className={field} placeholder="First light in the Nepal Himalaya" />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-ink">
          <input type="checkbox" name="tall" className="h-4 w-4 accent-coral" /> Tall (portrait tile)
        </label>
        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
        {state?.ok && <p className="text-sm font-medium text-alpine">Added to the gallery.</p>}
        <button type="submit" disabled={pending} className="rounded-full bg-ink px-7 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-cream hover:bg-coral hover:text-ink disabled:opacity-60">
          {pending ? "Adding…" : "Add photo"}
        </button>
      </div>
    </form>
  );
}
