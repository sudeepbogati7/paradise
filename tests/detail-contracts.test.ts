import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("trek details show at-a-glance facts before the about copy", () => {
  const source = read("components/sections/ExpeditionDetail.tsx");
  assert.ok(
    source.indexOf("<TripOverview items={overview}") <
      source.indexOf("About this {isPeak"),
  );
});

test("Bhutan and Tibet journey details show at-a-glance facts before about", () => {
  const source = read("app/journeys/trip/[slug]/page.tsx");
  assert.ok(
    source.indexOf("<TripOverview items={overview}") <
      source.indexOf("About this <span"),
  );
});

test("country child pages do not append a promotional CTA band", () => {
  const source = read("components/paradise/CountryHub.tsx");
  assert.doesNotMatch(source, /Plan your .* journey/);
  assert.doesNotMatch(source, /Start planning/);
});

test("itinerary notes flow through schema, admin, loader, and public detail UI", () => {
  assert.match(read("prisma/schema.prisma"), /note\s+String\?/);
  assert.match(read("components/admin/ExpeditionForm.tsx"), /name="itin_note"/);
  assert.match(read("app/actions/admin.ts"), /parseItineraryForm/);
  assert.match(read("lib/expeditions.ts"), /note: d\.note/);
  assert.match(read("components/sections/ExpeditionDetail.tsx"), /\{d\.note\}/);
});
