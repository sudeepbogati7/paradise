"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/**
 * Hero search — a single, clean search field that queries every trek in the
 * catalogue. Submitting navigates to the treks explorer with the term applied
 * via `?q=`.
 */
export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = q.trim();
    router.push(t ? `/treks?q=${encodeURIComponent(t)}` : "/treks");
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full max-w-2xl items-center gap-2 rounded-full bg-cream/97 p-2 pl-6 shadow-[0_32px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/40 backdrop-blur"
    >
      <Search className="h-5 w-5 shrink-0 text-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search treks, regions, tours…"
        aria-label="Search treks"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-[0.95rem] text-ink outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-coral px-6 py-3.5 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_12px_30px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark sm:px-8"
      >
        <Search className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 sm:hidden" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}
