import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("contact page leads with an embedded Kathmandu map hero", () => {
  const source = read("app/contact/page.tsx");
  assert.match(source, /openstreetmap\.org\/export\/embed/);
  assert.match(source, /<iframe/);
  assert.ok(source.indexOf("<iframe") < source.indexOf("<ContactSection"));
});

test("contact enquiry section uses a clean content-and-form split", () => {
  const source = read("components/paradise/ContactSection.tsx");
  assert.match(source, /lg:grid-cols-\[0\.85fr_1\.15fr\]/);
  assert.doesNotMatch(source, /Location map/);
  assert.doesNotMatch(source, /photos\./);
});
