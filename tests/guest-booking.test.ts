import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { bookingQuery, bookingToken, verifyBookingToken } from "../lib/bookingAccess";
import { bookingSchema } from "../lib/validation";
import { paradiseNav } from "../lib/paradise";

process.env.AUTH_SECRET = "test-secret";
const read = (path: string) => readFileSync(path, "utf8");

test("a booking token only unlocks the booking it was made for", () => {
  const token = bookingToken("booking-a");
  assert.equal(verifyBookingToken("booking-a", token), true);
  assert.equal(verifyBookingToken("booking-b", token), false);
  assert.equal(verifyBookingToken("booking-a", token.slice(0, -1)), false);
  assert.equal(verifyBookingToken("booking-a", undefined), false);
  assert.equal(verifyBookingToken("booking-a", ""), false);
});

test("the booking query round-trips through URL parsing", () => {
  const q = new URLSearchParams(bookingQuery("abc123"));
  assert.equal(verifyBookingToken(q.get("b"), q.get("t")), true);
});

test("guests must give contact details to book", () => {
  const trip = { slug: "everest", travellers: "2", departureDate: "1 Mar" };
  assert.equal(bookingSchema.safeParse(trip).success, false);
  const guest = { name: "Jane Doe", email: "jane@example.com", phone: "+1 555 0100", country: "Canada" };
  assert.equal(bookingSchema.safeParse({ ...trip, ...guest }).success, true);
});

test("only admins can sign in", () => {
  assert.match(read("auth.ts"), /user\.role !== "ADMIN"\) return null/);
  assert.doesNotMatch(read("auth.ts"), /providers\/google/);
  assert.doesNotMatch(read("proxy.ts"), /"\/book"/);
});

test("destination menus only list the requested sections", () => {
  const labels = (name: string) => {
    const item = paradiseNav.find((n) => n.label === name)!;
    return (item.mega ?? item.children ?? []).map((c) => c.label);
  };
  assert.deepEqual(labels("Nepal"), ["Luxury Treks", "Luxury Tours", "Day Trips"]);
  assert.deepEqual(labels("Bhutan"), ["Cultural Tour & Sightseeing"]);
  assert.deepEqual(labels("Tibet"), ["Tibet Everest Base Camp Tour"]);
});
