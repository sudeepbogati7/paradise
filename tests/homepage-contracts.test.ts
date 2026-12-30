import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { ebcOptions } from "../lib/paradise";

const read = (path: string) => readFileSync(path, "utf8");

test("Hero keeps a larger title-to-search gap", () => {
  const source = read("components/paradise/HeroSlider.tsx");
  assert.match(source, /data-hero-line className="mt-12 flex w-full justify-center"/);
});

test("Luxury options render three fixed detail-driven cards without a carousel", () => {
  const source = read("components/paradise/EBCOptions.tsx");
  assert.equal(ebcOptions.length, 3);
  assert.ok(ebcOptions.every((option) => option.points.length >= 6));
  assert.match(source, /ebcOptions\.map/);
  assert.doesNotMatch(source, /EdgeCarousel/);
});
