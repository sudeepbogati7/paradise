import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { verifyBookingToken } from "@/lib/bookingAccess";
import { prisma } from "@/lib/prisma";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "application/pdf"]);
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

/**
 * Payment-proof upload for bank transfers. Requires a booking's signed link
 * (`?b=&t=`) with payment outstanding; files land in public/uploads/proofs/.
 * (Read-only serverless hosts won't persist this — swap for cloud storage.)
 */
export async function POST(req: Request) {
  const params = new URL(req.url).searchParams;
  const bookingId = params.get("b");
  if (!bookingId || !verifyBookingToken(bookingId, params.get("t"))) {
    return NextResponse.json({ error: "Booking not found." }, { status: 401 });
  }
  const booking = await prisma.booking.findUnique({ where: { id: bookingId }, select: { status: true } });
  if (!booking || booking.status === "CONFIRMED" || booking.status === "CANCELLED") {
    return NextResponse.json({ error: "This booking isn't awaiting payment." }, { status: 400 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Use an image (JPG, PNG, WEBP) or PDF." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large (max 8 MB)." }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  // Proofs sit in a public folder, so the name must not be guessable.
  const filename = `${randomUUID()}.${EXT[file.type]}`;

  const dir = path.join(process.cwd(), "public", "uploads", "proofs");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), bytes);

  return NextResponse.json({ url: `/uploads/proofs/${filename}` });
}
