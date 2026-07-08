"use client";

import { useTransition } from "react";
import Link from "next/link";
import { togglePostPublished, deletePost } from "@/app/actions/blog";

export default function BlogRowActions({ id, published }: { id: string; published: boolean }) {
  const [pending, start] = useTransition();
  const remove = () => {
    if (confirm("Delete this post permanently?")) start(() => void deletePost(id));
  };
  return (
    <div className="flex items-center gap-2">
      <Link href={`/admin/blog/${id}`} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink">
        Edit
      </Link>
      <button
        onClick={() => start(() => void togglePostPublished(id, !published))}
        disabled={pending}
        className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60"
      >
        {published ? "Unpublish" : "Publish"}
      </button>
      <button
        onClick={remove}
        disabled={pending}
        className="rounded-full border border-danger/30 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-danger hover:bg-danger/5 disabled:opacity-60"
      >
        Delete
      </button>
    </div>
  );
}
