import type { Trek } from "@/lib/data";

/* ------------------------------------------------------------------ *
 *  Rich detail-page sections (Approach, Permits, Safety, Seasons).
 *  Each is admin-editable on the Expedition record; when the stored
 *  value is empty we render a sensible default derived from the trek's
 *  own facts (region, altitude, season, kind). One source of truth so
 *  the detail page and the admin form agree.
 * ------------------------------------------------------------------ */

export type PermitItem = { name: string; note: string; included: boolean };
export type SafetyItem = { title: string; body: string };
export type SeasonItem = {
  name: string;
  months: string;
  note: string;
  wind: string;
  temp: string;
  window: string;
  crowd: string;
  recommended?: boolean;
};

const num = (s: string) => parseInt((s ?? "").replace(/[^\d]/g, ""), 10) || 0;

/** Which season a trek's free-text `season` field points at, for the "recommended" badge. */
function recommendedSeason(season: string): "Spring" | "Autumn" | "Summer" | "Winter" {
  const s = (season ?? "").toLowerCase();
  if (/(jun|jul|aug|monsoon|summer)/.test(s) && !/(sep|oct|nov|mar|apr|may)/.test(s)) return "Summer";
  if (/(dec|jan|feb|winter)/.test(s)) return "Winter";
  if (/(sep|oct|nov|autumn|fall)/.test(s)) return "Autumn";
  return "Spring";
}

/* ---------------- Approach & Timeline ----------------
 * Each step is stored/edited as a single line in the format "Title — body".
 * The detail page splits on the first " — " and renders the title in bold
 * above the explanatory paragraph. Keeping it as string[] means the admin
 * textarea stays one-step-per-line and the DB column is unchanged.            */
export function approachSteps(data: Trek): string[] {
  const isPeak = data.kind === "peak";
  const approach = data.region.split("·")[0].trim() || "the region";
  const high = num(data.altitude) >= 6000 || isPeak;
  const restricted = /(dolpo|mustang|kanchenjunga|manaslu|nar|tsum)/i.test(`${data.slug} ${data.region} ${data.name}`);

  return [
    `Arrive in Kathmandu (1,400 m) — You're met at Tribhuvan International Airport and driven to your hotel in Thamel. The rest of the day is yours to recover from the flight, and we hold a relaxed welcome meeting over dinner to put faces to names before the ${isPeak ? "expedition" : "trek"} begins.`,

    `Permits, paperwork & the official start — ${restricted ? "Because this route enters a restricted region, the permits take real time and are processed while you settle in — all handled end to end by our office." : `We finalise your ${isPeak ? "climbing permit and peak fees" : "TIMS card and park permits"} in Kathmandu.`} You'll also have time for any last purchases or hire in the city's gear shops.`,

    `Full briefing & kit check — Your lead guide walks the whole team through the route day by day, the acclimatisation plan, the weather strategy and the emergency procedures. We lay out and check your personal kit against the list${isPeak ? ", fit any hired boots, crampons and harness, and rehearse how the technical days will run" : " so nothing is missing before you leave the road"}.`,

    `Travel to the trailhead in ${approach} — ${high ? "A scenic mountain flight or a long, spectacular drive" : "A drive or short flight"} takes you from the city to the start of the walking. This is where the roads run out and the mountains take over the schedule.`,

    `Trek in through the valleys — You walk in gradually with full porter and crew support, staying in teahouses or tented camps as the route dictates. The lower days are deliberately gentle: they build your rhythm, let your body adjust to the effort, and carry you through some of the most beautiful, lived-in country on the route.`,

    `Acclimatise the safe way toward ${data.altitude} — The plan is built around 'climb high, sleep low': we gain height slowly, take deliberate rest and acclimatisation days, and walk to a high point before dropping back down to sleep. Extra contingency nights are built in so a bad-weather day never forces a rushed, dangerous push.`,

    isPeak
      ? `Move up to high camp & rehearse — Above base camp the rhythm changes to shorter days, load carries to stock the high camps, and a hands-on skills session on the glacier: crampon work, fixed-rope technique with jumar and belay device, and self-arrest. You reach high camp acclimatised and rehearsed rather than simply hoping.`
      : `Reach the high point of the route — The scenic climax — a high pass, a summit viewpoint or a lakeside camp beneath the giants. Your guide picks the day and the start time around the forecast, so you stand up there with the clearest possible view.`,

    isPeak
      ? `Summit day — An early, cold start from high camp on the first clear weather window, often around midnight, so you climb the steep ground on firm snow and top out as the whole Himalaya turns gold below you. Your guide makes the turnaround call and it is final: the summit is optional, getting everyone down safely is not.`
      : `Cross the high point, weather permitting — The single biggest day of the trek. We watch the weather closely and stay flexible, because a good window is worth more than a fixed date on a calendar.`,

    `Descend & trek out — With the ${isPeak ? "climb" : "high point"} behind you the going gets easier and quicker. We strip the camps, leave the mountain as we found it, and walk out through the valleys to the road or airstrip, retracing the approach with far lighter legs and a real ${isPeak ? "summit" : "crossing"} to show for it.`,

    `Return to Kathmandu & celebrate — Back in the city there's a proper hot shower, a rest day as a buffer against flight delays, and a celebration dinner with the team before we transfer you to the airport for your onward flight.`,
  ];
}

/* ---------------- Permits & Fees ---------------- */
export function permitItems(data: Trek): PermitItem[] {
  const isPeak = data.kind === "peak";
  const restricted = /(dolpo|mustang|kanchenjunga|manaslu|nar|tsum)/i.test(`${data.slug} ${data.region} ${data.name}`);
  const items: PermitItem[] = [
    isPeak
      ? { name: "Climbing / peak permit", note: "Issued by the Nepal Mountaineering Association or Dept. of Tourism. Included in your price.", included: true }
      : { name: "TIMS card", note: "Trekkers' Information Management System card for all trekking zones. Included.", included: true },
    { name: "National park / conservation entry", note: `Entry fees for the parks and conservation areas your route passes through. Included.`, included: true },
  ];
  if (restricted) {
    items.push({ name: "Restricted-area permit", note: "Special permit required for this restricted region — arranged end-to-end by us. Included.", included: true });
  }
  if (isPeak) {
    items.push({ name: "Liaison officer & garbage deposit", note: "Government liaison and refundable environmental deposit on expedition peaks. Included.", included: true });
  }
  items.push(
    { name: "Nepal visa", note: "Visa on arrival at Kathmandu airport — cost depends on duration. Not included.", included: false },
    { name: "Travel insurance", note: "Mandatory cover for altitude & helicopter evacuation. Arranged by you. Not included.", included: false },
  );
  return items;
}

/* ---------------- Emergency & Rescue ---------------- */
export function safetyItems(data: Trek): SafetyItem[] {
  const isPeak = data.kind === "peak";
  const base: SafetyItem[] = [
    { title: "Helicopter evacuation", body: "24/7 rescue coordination with Kathmandu-based operators. We confirm your insurance and evacuation plan before departure." },
    { title: "Medical support", body: "Wilderness first-aid trained guides, a comprehensive group medical kit, a pulse oximeter and altitude medication carried throughout." },
    { title: "Acclimatisation protocol", body: `A deliberate 'climb high, sleep low' profile with extra rest nights above 3,500 m and contingency days built in toward ${data.altitude}.` },
    isPeak
      ? { title: "Fixed lines & rope teams", body: "Experienced climbing sherpas set and inspect fixed ropes on the technical ground before you climb it." }
      : { title: "Daily condition checks", body: "Guides monitor weather, trail conditions and each trekker's health every day, adjusting the plan when the mountain says so." },
  ];
  return base;
}

/* ---------------- When to Climb / Best Seasons ---------------- */
export function seasonItems(data: Trek): SeasonItem[] {
  const isPeak = data.kind === "peak";
  const high = num(data.altitude) >= 6000 || isPeak;
  const rec = recommendedSeason(data.season);
  const rainShadow = /(dolpo|mustang)/i.test(`${data.slug} ${data.region}`);

  const seasons: SeasonItem[] = [
    {
      name: "Spring",
      months: "March — May",
      note: high
        ? "The prime pre-monsoon window and the main season for high objectives. As winter's jet stream lifts off the summits, long spells of stable high pressure open up, days warm steadily, and the snowpack settles into good climbing condition. It's when most successful summit bids happen — you trade slightly hazier afternoon skies for the year's most reliable weather windows and warmest nights up high."
        : "Nepal's most colourful trekking season. The rhododendron forests erupt in red and pink between 2,500 and 3,500 m, the days lengthen, and the weather is settled and warm before the monsoon builds. Mornings are usually clear for the big mountain views, with cloud and the occasional afternoon shower rolling in later — a small price for the blooms and the long, comfortable days on the trail.",
      wind: high ? "Low — moderate up high" : "Light on the trail",
      temp: high ? "−20 °C to −5 °C at altitude; mild in the valleys" : "Warm days (10–20 °C), cold clear nights",
      window: high ? "8–14 day summit window" : "Long, dependable trekking window",
      crowd: "Moderate — high",
    },
    {
      name: "Summer",
      months: "June — August",
      note: rainShadow
        ? "While the monsoon drenches the rest of Nepal, this rain-shadow region sits behind the main Himalayan wall and stays comparatively dry — making it one of the very few genuinely good green-season options in the country. Trails are quiet, the high-desert landscape is at its most striking, and you can travel comfortably when everywhere else is washed out. Expect the odd shower and keep the itinerary flexible, but this is prime time here."
        : "The full monsoon. Warm, humid air pushes up from the Bay of Bengal and dumps heavy, often afternoon rain across the country — bringing low cloud that hides the peaks, slippery trails, leeches in the forest below 3,000 m, and a real risk of flight delays and landslides. Lush and green, but high objectives are largely off the table and most trekkers wait for autumn.",
      wind: rainShadow ? "Light — moderate" : "Variable, often calm under cloud",
      temp: rainShadow ? "Warm days, cool nights up high" : "Warm and humid low down, cool at altitude",
      window: rainShadow ? "Workable window for this region" : "Limited / none for high routes",
      crowd: "Low",
    },
    {
      name: "Autumn",
      months: "September — November",
      note: high
        ? "The second great climbing season and, for many, the most beautiful. Once the monsoon flushes the haze out of the air in late September, you get the crispest, clearest skies of the entire year and rock-solid, settled high pressure. Nights turn colder than spring and the summit windows are a touch shorter as winter approaches, but the visibility and the stability are unmatched — which is exactly why it's the busiest season on the popular peaks."
        : "For most people the finest trekking season in Nepal. The post-monsoon air is washed clean, delivering the clearest mountain views of the year against deep-blue skies, with cool, stable, dependable weather. Trails are dry and in good shape and the temperatures are comfortable. The trade-off is company — the classic routes are at their busiest, so we time our departures and overnights to stay a step off the crowd.",
      wind: high ? "Low — moderate, building late season" : "Light and settled",
      temp: high ? "−25 °C to −8 °C at altitude; cool, clear valleys" : "Crisp days (8–18 °C), cold nights",
      window: high ? "5–10 day summit windows" : "Excellent, very stable window",
      crowd: "High",
    },
    {
      name: "Winter",
      months: "December — February",
      note: high
        ? "The jet stream drops back onto the high summits, bringing extreme cold and sustained, ferocious winds that make most 6,000 m and 7,000 m objectives genuinely dangerous. Snowfall closes the high passes and short days leave little margin. It's reserved for experienced, superbly equipped teams specifically chasing a true winter challenge — not a season for a first summit, and we'll steer you to spring or autumn instead."
        : "Cold, clear and beautifully quiet. Lower and mid-altitude routes stay very much trekkable for anyone who doesn't mind sharp, sub-zero nights, and the stable, crowd-free conditions and crystal views are a real draw. Higher passes and the tops, though, may be blocked by snow and are best avoided, so we keep winter itineraries to the lower valleys where the walking is safe and the lodges stay open.",
      wind: high ? "Extreme, sustained" : "Light — moderate",
      temp: high ? "−45 °C to −20 °C at altitude" : "Cold, often well below freezing at night",
      window: high ? "Rare — expert winter teams only" : "Short but doable on lower routes",
      crowd: "Very low",
    },
  ];

  return seasons.map((s) => ({ ...s, recommended: s.name === rec }));
}

/* ---------------- Resolvers: stored value else fallback ---------------- */
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export function resolveApproach(data: Trek): string[] {
  return data.approach && data.approach.length ? data.approach : approachSteps(data);
}
export function resolvePermits(data: Trek): PermitItem[] {
  const stored = arr<PermitItem>(data.permits);
  return stored.length ? stored : permitItems(data);
}
export function resolveSafety(data: Trek): SafetyItem[] {
  const stored = arr<SafetyItem>(data.safety);
  return stored.length ? stored : safetyItems(data);
}
export function resolveSeasons(data: Trek): SeasonItem[] {
  const stored = arr<SeasonItem>(data.seasons);
  return stored.length ? stored : seasonItems(data);
}
