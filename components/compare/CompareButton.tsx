"use client";

import { Check, GitCompareArrows } from "lucide-react";
import { useCompare } from "@/components/compare/CompareProvider";
import type { CompareItem } from "@/lib/compare";

export default function CompareButton({
  item,
  className = "",
}: {
  item: CompareItem;
  className?: string;
}) {
  const compare = useCompare();
  if (!compare) return null;

  const selected = compare.isSelected(item.id);
  const disabled = compare.isFull && !selected;

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => compare.toggle(item)}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] shadow-sm backdrop-blur transition-all ${
        selected
          ? "border-coral bg-coral text-ink"
          : "border-white/45 bg-dark/65 text-white hover:border-coral hover:bg-dark/85"
      } disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
    >
      {selected ? <Check className="h-3.5 w-3.5" /> : <GitCompareArrows className="h-3.5 w-3.5" />}
      {selected ? "Selected" : "Compare"}
    </button>
  );
}
