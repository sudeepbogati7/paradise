"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";
import GalleryUpload from "@/components/admin/GalleryUpload";
import type { AdminState } from "@/app/actions/admin";

export type JourneyFormValues = {
  slug: string;
  name: string;
  country: "Bhutan" | "Tibet";
  kicker: string;
  region: string;
  days: string;
  price: string;
  hero: string;
  gallery: string[];
  lead: string;
  overview: string[];
  facts: string; // "Label | Value" per line
  highlights: string[];
  included: string[];
  bestTime: string;
  mapImage: string;
  mapNote: string;
  approach: string;
  permits: string;
  safety: string;
  featured: boolean;
  published: boolean;
  itinerary: { day: string; title: string; text: string; note: string | null }[];
};

const field =
  "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink";
const lbl = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted";

const TABS = ["Basics", "Description", "Media", "Detail Sections", "Itinerary"] as const;
type TabKey = (typeof TABS)[number];

export default function JourneyForm({
  action,
  initial,
  submitLabel,
  cancelHref = "/admin/journeys",
}: {
  action: (state: AdminState, formData: FormData) => Promise<AdminState>;
  initial?: Partial<JourneyFormValues>;
  submitLabel: string;
  cancelHref?: string;
}) {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(action, undefined);
  const emptyDay = { day: "", title: "", text: "", note: "" };
  const [itin, setItin] = useState(initial?.itinerary?.length ? initial.itinerary : [emptyDay]);
  const [activeTab, setActiveTab] = useState<TabKey>("Basics");

  const join = (a?: string[]) => (a ?? []).join("\n");

  const tabBtn = (tab: TabKey) =>
    `shrink-0 rounded-lg px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
      activeTab === tab
        ? "bg-ink text-cream"
        : "text-muted hover:bg-cream-deep hover:text-ink"
    }`;

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.error}</div>
      )}

      {/* Tab bar */}
      <div className="flex flex-wrap gap-1 rounded-2xl border border-line bg-cream p-2">
        {TABS.map((t) => (
          <button key={t} type="button" onClick={() => setActiveTab(t)} className={tabBtn(t)}>
            {t}
          </button>
        ))}
      </div>

      {/* ── BASICS ─────────────────────────────────────────────── */}
      {activeTab === "Basics" && (
        <section className="rounded-2xl border border-line bg-cream p-6">
          <h2 className="display text-xl text-ink">Basics</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label><span className={lbl}>Name</span><input name="name" defaultValue={initial?.name} required className={field} /></label>
            <label><span className={lbl}>Slug (URL)</span><input name="slug" defaultValue={initial?.slug} required className={field} placeholder="druk-path-trek" /></label>
            <label>
              <span className={lbl}>Country</span>
              <select name="country" defaultValue={initial?.country ?? "Bhutan"} className={field}>
                <option value="Bhutan">Bhutan</option>
                <option value="Tibet">Tibet</option>
              </select>
            </label>
            <label><span className={lbl}>Kicker (sub-heading)</span><input name="kicker" defaultValue={initial?.kicker} className={field} placeholder="Paro → Thimphu · High lakes" /></label>
            <label><span className={lbl}>Region</span><input name="region" defaultValue={initial?.region} className={field} placeholder="Western Bhutan" /></label>
            <label><span className={lbl}>Duration</span><input name="days" defaultValue={initial?.days} className={field} placeholder="8 Days" /></label>
            <label><span className={lbl}>Price (free text)</span><input name="price" defaultValue={initial?.price} className={field} placeholder="from USD 2,760" /></label>
            <label><span className={lbl}>Best time</span><input name="bestTime" defaultValue={initial?.bestTime} className={field} placeholder="Mar–May & Sep–Nov" /></label>
            <label className="sm:col-span-2"><span className={lbl}>Lead (one-line subtitle)</span><input name="lead" defaultValue={initial?.lead} className={field} placeholder="The classic ridge walk…" /></label>
          </div>
          <div className="mt-4 flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-ink">
              <input type="checkbox" name="featured" defaultChecked={initial?.featured} className="h-4 w-4 accent-coral" /> Featured on country page
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-ink">
              <input type="checkbox" name="published" defaultChecked={initial?.published ?? true} className="h-4 w-4 accent-coral" /> Published
            </label>
          </div>
        </section>
      )}

      {/* ── DESCRIPTION ────────────────────────────────────────── */}
      {activeTab === "Description" && (
        <section className="rounded-2xl border border-line bg-cream p-6">
          <h2 className="display text-xl text-ink">Description</h2>
          <div className="mt-4 space-y-4">
            <label className="block"><span className={lbl}>Overview (one paragraph per line)</span><textarea name="overview" defaultValue={join(initial?.overview)} rows={5} className={`${field} resize-none`} /></label>
            <label className="block"><span className={lbl}>Highlights (one per line)</span><textarea name="highlights" defaultValue={join(initial?.highlights)} rows={4} className={`${field} resize-none`} /></label>
            <label className="block"><span className={lbl}>What&apos;s included (one per line)</span><textarea name="included" defaultValue={join(initial?.included)} rows={4} className={`${field} resize-none`} /></label>
            <label className="block">
              <span className={lbl}>Quick facts (one per line — Label | Value)</span>
              <textarea name="facts" defaultValue={initial?.facts} rows={4} className={`${field} resize-none`} placeholder={"Duration | 8 days\nMax altitude | 4,235 m\nDifficulty | Moderate\nStyle | Full-service camp"} />
            </label>
          </div>
        </section>
      )}

      {/* ── MEDIA ──────────────────────────────────────────────── */}
      {activeTab === "Media" && (
        <section className="rounded-2xl border border-line bg-cream p-6">
          <h2 className="display text-xl text-ink">Media</h2>
          <p className="mt-1 text-sm text-ink-soft">Upload images directly — no file paths needed.</p>
          <div className="mt-5 space-y-6">
            <ImageUpload name="hero" label="Hero / card image" initialUrl={initial?.hero} />
            <GalleryUpload name="gallery" label="Gallery images" initialUrls={initial?.gallery} />
            <div className="border-t border-line pt-6">
              <ImageUpload name="mapImage" label="Route map image (shown on the Map tab)" initialUrl={initial?.mapImage} />
              <label className="mt-4 block">
                <span className={lbl}>Map note</span>
                <textarea name="mapNote" defaultValue={initial?.mapNote} rows={3} className={`${field} resize-none`} placeholder="A sentence or two about the route…" />
              </label>
            </div>
          </div>
        </section>
      )}

      {/* ── DETAIL SECTIONS ────────────────────────────────────── */}
      {activeTab === "Detail Sections" && (
        <section className="rounded-2xl border border-line bg-cream p-6">
          <h2 className="display text-xl text-ink">Detail sections</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Optional. Leave blank for smart defaults. These appear in the tabbed detail page.
          </p>
          <div className="mt-4 space-y-4">
            <label className="block">
              <span className={lbl}>Approach &amp; timeline (one step per line)</span>
              <textarea name="approach" defaultValue={initial?.approach} rows={5} className={`${field} resize-none`} placeholder={"Arrive in Paro — welcome dinner.\nAcclimatisation hike to Tiger's Nest.\nBegin the trail…"} />
            </label>
            <label className="block">
              <span className={lbl}>Permits &amp; requirements (one per line — Name | note | yes/no included)</span>
              <textarea name="permits" defaultValue={initial?.permits} rows={5} className={`${field} resize-none`} placeholder={"Bhutan visa | Arranged end-to-end | yes\nSustainable Development Fee | USD 100/day | yes"} />
            </label>
            <label className="block">
              <span className={lbl}>Safety &amp; support (one per line — Title | description)</span>
              <textarea name="safety" defaultValue={initial?.safety} rows={5} className={`${field} resize-none`} placeholder={"Licensed guide | Certified Bhutanese guide throughout\nEmergency evacuation | Available via helicopter"} />
            </label>
          </div>
        </section>
      )}

      {/* ── ITINERARY ──────────────────────────────────────────── */}
      {activeTab === "Itinerary" && (
        <section className="rounded-2xl border border-line bg-cream p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="display text-xl text-ink">Itinerary</h2>
              <p className="mt-1 text-sm text-ink-soft">Day-by-day schedule shown on the detail page.</p>
            </div>
            <button type="button" onClick={() => setItin((r) => [...r, emptyDay])} className="shrink-0 rounded-full border border-line px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-coral">
              + Add day
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {itin.map((row, i) => (
              <div key={i} className="rounded-xl border border-line p-4">
                <div className="flex items-start gap-3">
                  <input name="jday" defaultValue={row.day} className={`${field} !w-28 shrink-0`} placeholder="Day 1" />
                  <input name="jtitle" defaultValue={row.title} className={`${field} min-w-0`} placeholder="Day title" />
                  <button type="button" onClick={() => setItin((r) => r.filter((_, j) => j !== i))} className="shrink-0 rounded-lg px-3 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-red-600">
                    Remove
                  </button>
                </div>
                <textarea name="jtext" defaultValue={row.text} rows={2} className={`${field} mt-3 resize-none`} placeholder="What happens this day…" />
                <label className="mt-3 block">
                  <span className={lbl}>Note (optional advisory shown on this day)</span>
                  <textarea
                    name="jnote"
                    defaultValue={row.note ?? ""}
                    rows={2}
                    className={`${field} resize-none`}
                    placeholder="For example: Weather may change this day's route."
                  />
                </label>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Always-visible save bar */}
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-4">
        <button type="submit" disabled={pending} className="rounded-full bg-ink px-8 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-ink disabled:opacity-60">
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link href={cancelHref} className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">Cancel</Link>
        <span className="ml-auto text-[0.7rem] text-muted">Tab: <strong className="text-ink">{activeTab}</strong> — all tabs saved together</span>
      </div>
    </form>
  );
}
