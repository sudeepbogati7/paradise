"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { GitCompareArrows, X } from "lucide-react";
import CompareModal from "@/components/compare/CompareModal";
import { toggleCompared, type CompareItem } from "@/lib/compare";

type CompareContextValue = {
  selected: CompareItem[];
  toggle: (item: CompareItem) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  isFull: boolean;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function useCompare() {
  return useContext(CompareContext);
}

export default function CompareProvider({
  children,
  label = "journeys",
}: {
  children: React.ReactNode;
  label?: string;
}) {
  const [selected, setSelected] = useState<CompareItem[]>([]);
  const [open, setOpen] = useState(false);
  const toggle = useCallback((item: CompareItem) => {
    setSelected((current) => toggleCompared(current, item));
  }, []);
  const clear = useCallback(() => setSelected([]), []);
  const isSelected = useCallback(
    (id: string) => selected.some((item) => item.id === id),
    [selected],
  );
  const value = useMemo(
    () => ({ selected, toggle, clear, isSelected, isFull: selected.length >= 2 }),
    [selected, toggle, clear, isSelected],
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <CompareContext.Provider value={value}>
      {children}

      {selected.length > 0 && (
        <aside
          aria-label={`Compare selected ${label}`}
          className="fixed inset-x-3 bottom-4 z-[90] mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-white/15 bg-dark/95 p-3 text-cream shadow-2xl backdrop-blur sm:bottom-6 sm:p-4"
        >
          <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-ink sm:grid">
            <GitCompareArrows className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-coral-bright">
              {selected.length} of 2 selected
            </p>
            <p className="truncate text-sm font-bold">
              {selected.map((item) => item.name).join(" · ")}
            </p>
          </div>
          <button
            type="button"
            onClick={clear}
            className="hidden text-[0.65rem] font-bold uppercase tracking-[0.12em] text-cream/65 transition-colors hover:text-white sm:block"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={selected.length !== 2}
            onClick={() => setOpen(true)}
            className="shrink-0 rounded-full bg-coral px-4 py-3 text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-coral-bright disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
          >
            Compare now
          </button>
          <button
            type="button"
            onClick={clear}
            aria-label="Clear comparison"
            className="grid h-9 w-9 shrink-0 place-items-center text-cream/65 hover:text-white sm:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </aside>
      )}

      {open && selected.length === 2 && (
        <CompareModal
          items={selected as [CompareItem, CompareItem]}
          onClose={() => setOpen(false)}
        />
      )}
    </CompareContext.Provider>
  );
}
