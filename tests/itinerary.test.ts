import assert from "node:assert/strict";
import test from "node:test";
import { parseItineraryForm } from "../lib/itinerary";

test("parseItineraryForm trims rows, splits points, and preserves optional notes", () => {
  const form = new FormData();
  form.append("itin_day", " Day 01 ");
  form.append("itin_title", " Arrival ");
  form.append("itin_detail", " Meet the guide. ");
  form.append("itin_points", "Airport pickup\n Hotel check-in \n");
  form.append("itin_note", " Bring your passport. ");
  form.append("itin_dayImage", " /arrival.jpg ");

  const rows = parseItineraryForm(form);

  assert.deepEqual(rows, [
    {
      order: 0,
      day: "Day 01",
      title: "Arrival",
      detail: "Meet the guide.",
      points: ["Airport pickup", "Hotel check-in"],
      note: "Bring your passport.",
      dayImage: "/arrival.jpg",
    },
  ]);
});

test("parseItineraryForm ignores empty rows and stores blank notes as null", () => {
  const form = new FormData();
  form.append("itin_day", "");
  form.append("itin_title", "");
  form.append("itin_detail", "ignored");
  form.append("itin_points", "");
  form.append("itin_note", "");
  form.append("itin_dayImage", "");
  form.append("itin_day", "Day 02");
  form.append("itin_title", "On trail");
  form.append("itin_detail", "");
  form.append("itin_points", "");
  form.append("itin_note", " ");
  form.append("itin_dayImage", "");

  assert.deepEqual(parseItineraryForm(form), [
    {
      order: 0,
      day: "Day 02",
      title: "On trail",
      detail: "",
      points: [],
      note: null,
      dayImage: null,
    },
  ]);
});

