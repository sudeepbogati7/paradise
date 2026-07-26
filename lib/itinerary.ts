export type ParsedItineraryDay = {
  order: number;
  day: string;
  title: string;
  detail: string;
  points: string[];
  note: string | null;
  dayImage: string | null;
};

/** Parse the admin itinerary's parallel form arrays into ordered database rows. */
export function parseItineraryForm(formData: FormData): ParsedItineraryDay[] {
  const days = formData.getAll("itin_day").map(String);
  const titles = formData.getAll("itin_title").map(String);
  const details = formData.getAll("itin_detail").map(String);
  const points = formData.getAll("itin_points").map(String);
  const notes = formData.getAll("itin_note").map(String);
  const images = formData.getAll("itin_dayImage").map(String);
  const rows: ParsedItineraryDay[] = [];

  for (let i = 0; i < days.length; i += 1) {
    const day = days[i]?.trim() ?? "";
    const title = titles[i]?.trim() ?? "";
    if (!day && !title) continue;

    const note = notes[i]?.trim() ?? "";
    const dayImage = images[i]?.trim() ?? "";
    rows.push({
      order: rows.length,
      day,
      title,
      detail: details[i]?.trim() ?? "",
      points: (points[i] ?? "")
        .split("\n")
        .map((point) => point.trim())
        .filter(Boolean),
      note: note || null,
      dayImage: dayImage || null,
    });
  }

  return rows;
}

