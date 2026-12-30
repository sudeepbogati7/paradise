import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Guests book without an account, so a booking is unlocked by a signed token
 * carried in its links (`?b=<id>&t=<token>`) instead of a session. The token is
 * an HMAC of the booking id, so it can't be guessed from the id alone.
 */
function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value) throw new Error("AUTH_SECRET is not set");
  return value;
}

export function bookingToken(bookingId: string): string {
  return createHmac("sha256", secret()).update(`booking:${bookingId}`).digest("base64url");
}

export function verifyBookingToken(bookingId: unknown, token: unknown): boolean {
  if (typeof bookingId !== "string" || typeof token !== "string" || !bookingId || !token) return false;
  const expected = Buffer.from(bookingToken(bookingId));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Query string that unlocks a booking's payment / success pages. */
export function bookingQuery(bookingId: string): string {
  return `b=${encodeURIComponent(bookingId)}&t=${bookingToken(bookingId)}`;
}
