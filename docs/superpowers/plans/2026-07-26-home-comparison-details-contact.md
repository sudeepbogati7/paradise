# Homepage, Comparison, Detail, and Contact Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the requested homepage interaction changes, reusable two-trip comparison, reordered detail content, itinerary notes, country-hub cleanup, and contact redesign.

**Architecture:** Keep server-rendered data and page composition in existing App Router components. Add focused client components for manual scrolling and comparison state, and extract pure itinerary/compare helpers for deterministic tests. Extend the existing Prisma `ItineraryDay` relation with one nullable field and preserve all current rows.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Prisma 6, PostgreSQL/Neon, Node test runner through `tsx --test`.

## Global Constraints

- Keep Inter as the global font and existing Paradise colour tokens.
- Comparison supports exactly two items and is page-scoped.
- Existing booking flows remain intact.
- The itinerary migration must be additive and backward compatible.
- Use `next/image` for site images and `loading="eager"` for above-fold LCP images.
- Preserve the existing uncommitted CountryHub LCP fix.

---

### Task 1: Pure Comparison and Itinerary Helpers

**Files:**
- Create: `lib/compare.ts`
- Create: `lib/itinerary.ts`
- Create: `tests/compare.test.ts`
- Create: `tests/itinerary.test.ts`
- Modify: `package.json`

**Interfaces:**
- Produces: `CompareItem`, `toggleCompared(items, item, max)`, and `parseItineraryForm(formData)`.

- [ ] Write tests asserting selection adds/removes items, rejects a third item, and does not duplicate IDs.
- [ ] Run `npx tsx --test tests/compare.test.ts` and confirm failure because `lib/compare.ts` does not exist.
- [ ] Implement `CompareItem` and `toggleCompared`.
- [ ] Run the comparison test and confirm it passes.
- [ ] Write a test creating `FormData` with `itin_day`, `itin_title`, `itin_detail`, `itin_points`, `itin_note`, and `itin_dayImage`, asserting trimmed rows and nullable notes.
- [ ] Run `npx tsx --test tests/itinerary.test.ts` and confirm failure because `lib/itinerary.ts` does not exist.
- [ ] Implement `parseItineraryForm`.
- [ ] Add `"test": "tsx --test tests/*.test.ts"` to `package.json`.
- [ ] Run `npm test`.

### Task 2: Manual Activities Carousel and Hero Spacing

**Files:**
- Create: `components/paradise/ManualCarousel.tsx`
- Modify: `components/paradise/Activities.tsx`
- Modify: `components/paradise/HeroSlider.tsx`

**Interfaces:**
- `ManualCarousel` consumes `children`, `itemClass`, `ariaLabel`, `fade`, and `fullWidth`.

- [ ] Add a source assertion that Activities imports `ManualCarousel` and HeroSlider uses the increased spacing class; run it and confirm failure.
- [ ] Implement a snap-scrolling track with one measured card step per arrow press.
- [ ] Replace Activities’ `EdgeCarousel` with `ManualCarousel`.
- [ ] Increase the heading-to-search margin without moving the stats.
- [ ] Re-run the source assertion and TypeScript.

### Task 3: Static Three-Card Luxury Options

**Files:**
- Modify: `lib/paradise.ts`
- Rewrite: `components/paradise/EBCOptions.tsx`

**Interfaces:**
- `EbcOption` supplies badge, image, duration, price, title, href, and feature points.

- [ ] Add a source/data assertion that exactly three options render without `EdgeCarousel`; confirm failure.
- [ ] Add option images and ensure each option has six concise detail-derived points.
- [ ] Render a responsive three-column card section matching the supplied reference.
- [ ] Make each card accessible via a detail link and include a non-nested comparison control when the comparison provider is introduced.
- [ ] Re-run the assertion and TypeScript.

### Task 4: Reusable Two-Item Comparison

**Files:**
- Create: `components/compare/CompareProvider.tsx`
- Create: `components/compare/CompareButton.tsx`
- Create: `components/compare/CompareModal.tsx`
- Modify: `components/sections/TreksExplorer.tsx`
- Modify: `components/ui/ExpeditionCard.tsx`
- Modify: `components/paradise/CountryHub.tsx`
- Modify: `app/journeys/[slug]/page.tsx`

**Interfaces:**
- `CompareProvider` accepts `children`.
- `CompareButton` accepts `item: CompareItem`.
- `CompareModal` consumes selected items and provider actions.

- [ ] Use the passing pure comparison tests as the state-contract baseline.
- [ ] Implement provider state, fixed selection tray, two-column modal, Escape/backdrop close, and body scroll locking.
- [ ] Add compare controls to trek cards and the featured trek.
- [ ] Add compare controls to country-hub cards using country/card metadata.
- [ ] Add compare controls to journey collection cards.
- [ ] Verify no link contains another interactive button.
- [ ] Run `npm test` and TypeScript.

### Task 5: Detail Order, Notes UI, and Country CTA Removal

**Files:**
- Modify: `components/sections/ExpeditionDetail.tsx`
- Modify: `app/journeys/trip/[slug]/page.tsx`
- Modify: `components/paradise/CountryHub.tsx`

**Interfaces:**
- Trek itinerary notes are read from `ItineraryDay.note`.

- [ ] Add source assertions that TripOverview precedes About copy and CountryHub no longer contains the CTA band; confirm failure.
- [ ] Move trek/peak at-a-glance above About and Highlights.
- [ ] Move journey at-a-glance above About and Highlights.
- [ ] Render a compact note/advisory block inside expanded database-backed itinerary days.
- [ ] Remove the country-hub promotional CTA band and unused imports.
- [ ] Re-run assertions and TypeScript.

### Task 6: Prisma and Admin Itinerary Notes

**Files:**
- Modify: `prisma/schema.prisma`
- Create: `prisma/migrations/20260726153000_itinerary_day_notes/migration.sql`
- Modify: `lib/data.ts`
- Modify: `lib/expeditions.ts`
- Modify: `components/admin/ExpeditionForm.tsx`
- Modify: `app/actions/admin.ts`
- Modify: `app/admin/(panel)/expeditions/[id]/page.tsx`
- Modify: `prisma/diagnose.sql`
- Modify: `prisma/prod-fix.sql`
- Modify: `prisma/prod-catchup.sql`

**Interfaces:**
- `ItineraryDay.note?: string`
- Database `ItineraryDay.note String?`
- Admin field name `itin_note`

- [ ] Add `note String?` to the Prisma model and create an `ALTER TABLE ... ADD COLUMN "note" TEXT` migration.
- [ ] Replace the action-local parser with `parseItineraryForm`.
- [ ] Carry note through Prisma selects, UI mapping, and admin initial values.
- [ ] Add a note textarea for every admin itinerary row.
- [ ] Update diagnostic/catch-up SQL to include the additive column.
- [ ] Run `npm test`, `npx prisma format`, `npx prisma validate`, and `npx prisma generate`.
- [ ] Run `npx prisma migrate status`; if the configured database is reachable and only the additive migration is pending, run `npx prisma migrate deploy`.

### Task 7: Contact Page Redesign

**Files:**
- Modify: `app/contact/page.tsx`
- Rewrite: `components/paradise/ContactSection.tsx`

**Interfaces:**
- Reuse `submitContact`, `paradise` contact configuration, and live expedition options.

- [ ] Add source assertions for the embedded map and the light two-column enquiry section; confirm failure.
- [ ] Replace the image hero with a real Kathmandu map embed and overlaid location/title.
- [ ] Move contact details and response expectations into the left content column.
- [ ] Restyle the existing form as a dark right-side panel without changing field names or server action.
- [ ] Re-run assertions and TypeScript.

### Task 8: Full Verification

**Files:**
- Verify all modified files.

**Interfaces:**
- No new interface.

- [ ] Run `npm test`.
- [ ] Run `npx tsc --noEmit`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Start `npm run dev` on port 3000.
- [ ] Browser-check homepage hero spacing, Activities single-step arrows, three luxury cards, comparison selection/modal, trek and journey detail order, itinerary note rendering, country hubs without CTA, and Contact map/form.
- [ ] Confirm no broken images, horizontal overflow, console errors, or new Next.js warnings.

