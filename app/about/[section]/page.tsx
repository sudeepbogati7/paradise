import { redirect } from "next/navigation";

/**
 * The About sub-pages have been consolidated into the single /about page, which
 * carries an anchored section for each. Old /about/<section> links now redirect
 * to the matching anchor on /about so nothing 404s.
 */
const SECTION_ANCHORS: Record<string, string> = {
  "our-story": "our-story",
  "our-team": "our-team",
  certifications: "certifications",
  "why-us": "why-us",
  testimonials: "testimonials",
};

export default async function AboutSectionRedirect({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const anchor = SECTION_ANCHORS[section];
  redirect(anchor ? `/about#${anchor}` : "/about");
}
