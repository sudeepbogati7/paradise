"use client";

import { useActionState, useState, useTransition } from "react";
import Image from "next/image";
import { ArrowUp, ArrowDown } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";
import {
  updateGalleryImage,
  deleteGalleryImage,
  toggleGalleryPublished,
  moveGalleryImage,
  type GalleryState,
} from "@/app/actions/gallery";

type Item = { id: string; src: string; alt: string; tall: boolean; published: boolean };

export default function GalleryRow({ item, isFirst, isLast }: { item: Item; isFirst: boolean; isLast: boolean }) {
  const [pending, start] = useTransition();
  const [editing, setEditing] = useState(false);
  const update = updateGalleryImage.bind(null, item.id);
  const [state, action, saving] = useActionState<GalleryState, FormData>(async (s, fd) => {
    const res = await update(s, fd);
    if (res?.ok) setEditing(false);
    return res;
  }, undefined);

  const field = "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-ink";

  const remove = () => {
    if (confirm("Delete this image?")) start(() => void deleteGalleryImage(item.id));
  };

  return (
    <div className="rounded-2xl border border-line bg-cream p-4">
      {editing ? (
        <form action={action} className="space-y-4">
          <ImageUpload name="src" label="Image" initialUrl={item.src} />
          <label className="block">
            <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Caption / alt text</span>
            <input name="alt" defaultValue={item.alt} className={field} placeholder="On the trail, Nepal" />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-ink">
            <input type="checkbox" name="tall" defaultChecked={item.tall} className="h-4 w-4 accent-coral" /> Tall (portrait tile)
          </label>
          {state?.error && <p className="text-sm text-danger">{state.error}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="rounded-full bg-ink px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-cream hover:bg-coral hover:text-ink disabled:opacity-60">Save</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-full border border-line px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft hover:text-ink">Cancel</button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <div className={`relative w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
            {item.src && <Image src={item.src} alt={item.alt} fill sizes="96px" className="object-cover" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{item.alt || <span className="text-muted">No caption</span>}</p>
            <p className="mt-0.5 flex items-center gap-2 text-[0.72rem] text-muted">
              {item.tall ? "Tall tile" : "Standard tile"}
              {!item.published && <span className="rounded-full bg-ink/5 px-2 py-0.5 font-semibold uppercase tracking-[0.1em] ring-1 ring-line">Hidden</span>}
            </p>
          </div>

          {/* reorder */}
          <div className="flex flex-col">
            <button onClick={() => start(() => void moveGalleryImage(item.id, "up"))} disabled={pending || isFirst} className="grid h-7 w-7 place-items-center rounded-md text-ink-soft hover:bg-cream-deep hover:text-ink disabled:opacity-30" aria-label="Move up">
              <ArrowUp className="h-4 w-4" />
            </button>
            <button onClick={() => start(() => void moveGalleryImage(item.id, "down"))} disabled={pending || isLast} className="grid h-7 w-7 place-items-center rounded-md text-ink-soft hover:bg-cream-deep hover:text-ink disabled:opacity-30" aria-label="Move down">
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={() => setEditing(true)} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink">Edit</button>
            <button onClick={() => start(() => void toggleGalleryPublished(item.id, !item.published))} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
              {item.published ? "Hide" : "Show"}
            </button>
            <button onClick={remove} disabled={pending} className="rounded-full border border-danger/30 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-danger hover:bg-danger/5 disabled:opacity-60">Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}
