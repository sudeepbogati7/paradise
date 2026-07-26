import assert from "node:assert/strict";
import test from "node:test";
import {
  toggleCompared,
  trekToCompareItem,
  type CompareItem,
} from "../lib/compare";

const trek = (id: string): CompareItem => ({
  id,
  name: `Trek ${id}`,
  href: `/treks/${id}`,
  image: `/${id}.jpg`,
  category: "Trek",
  region: "Nepal",
  duration: "12 days",
  price: "USD 2,500",
  features: [`Feature ${id}`],
});

test("toggleCompared adds an item once and removes it when selected again", () => {
  const one = toggleCompared([], trek("one"));
  assert.deepEqual(one.map((item) => item.id), ["one"]);

  const duplicate = toggleCompared(one, trek("one"));
  assert.deepEqual(duplicate, []);
});

test("toggleCompared keeps the first two selections when a third is requested", () => {
  const selected = toggleCompared(
    toggleCompared([], trek("one")),
    trek("two"),
  );

  const unchanged = toggleCompared(selected, trek("three"));
  assert.deepEqual(unchanged.map((item) => item.id), ["one", "two"]);
});

test("trekToCompareItem maps trek facts and detail bullets into comparison data", () => {
  const item = trekToCompareItem({
    slug: "sample",
    name: "Sample Trek",
    region: "Everest",
    meta: "Private trek",
    days: "12 days",
    altitude: "5,364 m",
    grade: "Moderate",
    price: "from $2,500",
    season: "Spring",
    tagline: "A classic route",
    blurb: "Walk beneath Everest.",
    overview: [],
    image: "/sample.jpg",
    hero: "/sample-hero.jpg",
    gallery: [],
    highlights: ["Kala Patthar sunrise"],
    included: ["Private guide"],
    itinerary: [],
  });

  assert.equal(item.href, "/treks/sample");
  assert.equal(item.altitude, "5,364 m");
  assert.deepEqual(item.features, ["Kala Patthar sunrise", "Private guide"]);
});

