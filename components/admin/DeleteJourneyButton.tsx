"use client";

import { deleteJourneyPackage } from "@/app/actions/admin";

export default function DeleteJourneyButton({ id, name }: { id: string; name: string }) {
  async function handleDelete() {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    await deleteJourneyPackage(id);
    // Server action triggers revalidatePath, page re-renders automatically.
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-red-600"
    >
      Delete
    </button>
  );
}
