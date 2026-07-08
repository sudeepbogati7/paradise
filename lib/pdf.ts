import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import type { Trek } from "@/lib/data";

// Brand palette (approx, matching the site tokens).
const NAVY = rgb(0.102, 0.102, 0.094); // #1a1a18 (near-black ink)
const GLACIER = rgb(0.42, 0.557, 0.122); // #c5621a (green accent-ink)
const SLATE = rgb(0.29, 0.29, 0.27);
const LINE = rgb(0.886, 0.886, 0.847);

const MARGIN = 56;
const PAGE_W = 595.28; // A4
const PAGE_H = 841.89;
const CONTENT_W = PAGE_W - MARGIN * 2;

/** Wrap `text` to fit `maxWidth` at `size` using `font`. */
function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(test, size) > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Build a full-detail PDF for a trek/peak from the live data. Pure Node (no
 * headless browser) — safe on Vercel. Returns the PDF bytes.
 */
export async function buildExpeditionPdf(
  data: Trek,
  extras?: { notIncluded?: string[]; availableDates?: string[] },
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    y = PAGE_H - MARGIN;
  };
  const ensure = (needed: number) => {
    if (y - needed < MARGIN) newPage();
  };

  const text = (
    str: string,
    opts: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; gap?: number; indent?: number } = {},
  ) => {
    const size = opts.size ?? 10.5;
    const f = opts.font ?? font;
    const color = opts.color ?? SLATE;
    const indent = opts.indent ?? 0;
    const lines = wrap(str, f, size, CONTENT_W - indent);
    for (const ln of lines) {
      ensure(size + 4);
      page.drawText(ln, { x: MARGIN + indent, y: y - size, size, font: f, color });
      y -= size + 4;
    }
    y -= opts.gap ?? 0;
  };

  const heading = (str: string) => {
    ensure(30);
    y -= 12;
    page.drawText(str, { x: MARGIN, y: y - 14, size: 14, font: bold, color: NAVY });
    y -= 20;
    page.drawLine({ start: { x: MARGIN, y }, end: { x: MARGIN + 40, y }, thickness: 2, color: GLACIER });
    y -= 12;
  };

  const bullets = (items: string[], indent = 12) => {
    for (const it of items) {
      ensure(14);
      page.drawCircle({ x: MARGIN + 3, y: y - 7, size: 1.6, color: GLACIER });
      const lines = wrap(it, font, 10.5, CONTENT_W - indent - 6);
      lines.forEach((ln, i) => {
        ensure(15);
        page.drawText(ln, { x: MARGIN + indent, y: y - 10.5, size: 10.5, font, color: SLATE });
        y -= 14;
        void i;
      });
      y -= 2;
    }
  };

  // ---- Header band ----
  page.drawRectangle({ x: 0, y: PAGE_H - 120, width: PAGE_W, height: 120, color: NAVY });
  page.drawText("Paradise Adventure", { x: MARGIN, y: PAGE_H - 52, size: 12, font: bold, color: rgb(1, 1, 1) });
  page.drawText((data.kind === "peak" ? "Mountaineering" : "Trek").toUpperCase(), {
    x: MARGIN,
    y: PAGE_H - 70,
    size: 8,
    font,
    color: rgb(0.6, 0.72, 0.82),
  });
  const titleLines = wrap(data.name, bold, 22, CONTENT_W);
  page.drawText(titleLines[0], { x: MARGIN, y: PAGE_H - 100, size: 22, font: bold, color: rgb(1, 1, 1) });
  y = PAGE_H - 150;

  // ---- Facts row ----
  const facts: [string, string][] = [
    ["Region", data.region],
    ["Duration", data.days],
    ["Max altitude", data.altitude],
    ["Grade", data.grade],
    ["Season", data.season],
    ["From", data.price],
  ];
  for (const [label, value] of facts) {
    ensure(28);
    page.drawText(label.toUpperCase(), { x: MARGIN, y: y - 9, size: 7.5, font: bold, color: GLACIER });
    const vLines = wrap(value, font, 10.5, CONTENT_W - 120);
    page.drawText(vLines[0] ?? "", { x: MARGIN + 120, y: y - 9, size: 10.5, font, color: NAVY });
    y -= 18;
  }
  y -= 4;
  page.drawLine({ start: { x: MARGIN, y }, end: { x: PAGE_W - MARGIN, y }, thickness: 0.75, color: LINE });

  // ---- Overview ----
  heading("Overview");
  if (data.tagline) text(data.tagline, { font: bold, color: NAVY, size: 11.5, gap: 4 });
  if (data.blurb) text(data.blurb, { gap: 4 });
  for (const p of data.overview) text(p, { gap: 4 });

  // ---- Highlights ----
  if (data.highlights?.length) {
    heading("Highlights");
    bullets(data.highlights);
  }

  // ---- Itinerary ----
  if (data.itinerary?.length) {
    heading("Itinerary");
    for (const d of data.itinerary) {
      ensure(20);
      page.drawText(`${d.day} — ${d.title}`, { x: MARGIN, y: y - 11, size: 11, font: bold, color: NAVY });
      y -= 16;
      if (d.detail) text(d.detail, { indent: 12, gap: 2 });
      if (d.points?.length) bullets(d.points, 20);
      y -= 4;
    }
  }

  // ---- Includes / excludes ----
  if (data.included?.length) {
    heading("What's included");
    bullets(data.included);
  }
  if (extras?.notIncluded?.length) {
    heading("Not included");
    bullets(extras.notIncluded);
  }

  // ---- Departures ----
  if (extras?.availableDates?.length) {
    heading("Available departures");
    bullets(extras.availableDates);
  }

  // ---- Footer on every page ----
  const pages = doc.getPages();
  pages.forEach((p, i) => {
    p.drawText(`Paradise Adventure · paradiseadventurenepal.com · ${data.name}`, {
      x: MARGIN,
      y: 28,
      size: 7.5,
      font,
      color: rgb(0.55, 0.6, 0.64),
    });
    p.drawText(`Page ${i + 1} of ${pages.length}`, {
      x: PAGE_W - MARGIN - 60,
      y: 28,
      size: 7.5,
      font,
      color: rgb(0.55, 0.6, 0.64),
    });
  });

  return doc.save();
}
