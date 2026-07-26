import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("trek listings provide comparison controls", () => {
  assert.match(
    read("components/sections/TreksExplorer.tsx"),
    /CompareProvider/,
  );
  assert.match(
    read("components/ui/ExpeditionCard.tsx"),
    /CompareButton/,
  );
});

test("country hubs and journey collections provide comparison controls", () => {
  const hub = read("components/paradise/CountryHub.tsx");
  const collection = read("app/journeys/[slug]/page.tsx");
  assert.match(hub, /CompareProvider/);
  assert.match(hub, /CompareButton/);
  assert.match(collection, /CompareProvider/);
  assert.match(collection, /CompareButton/);
});

