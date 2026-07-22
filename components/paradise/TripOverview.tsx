import { overviewIcons, type OverviewIconKey } from "./overview-icons";

export type OverviewItem = { icon: OverviewIconKey; label: string; value: string };

/**
 * Trip overview — the "at a glance" fact grid shown on trek / Bhutan / Tibet
 * detail pages. A soft panel with icon + label + value rows, three across on
 * desktop. Icons are the custom hand-styled SVG set (overview-icons).
 */
export default function TripOverview({ items }: { items: OverviewItem[] }) {
  return (
    <div className="rounded-3xl bg-ice-light/40 p-6 sm:p-8">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const Icon = overviewIcons[it.icon];
          return (
            <div key={it.label} className="flex items-start gap-3.5">
              <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-ink shadow-sm ring-1 ring-line">
                <Icon className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {it.label}
                </span>
                <span className="mt-0.5 block text-[0.98rem] font-bold text-ink">{it.value}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
