/* ------------------------------------------------------------------ *
 *  Legal / policy documents for Paradise Adventure.
 *
 *  These are written to read like the real thing for a Nepal-based
 *  small-group trekking & mountaineering operator, but they are a
 *  demo/starter draft — Paradise Adventure should have them reviewed by a
 *  qualified lawyer in its operating jurisdiction (Nepal) and any
 *  jurisdiction where it markets (EU/UK/US) before relying on them.
 * ------------------------------------------------------------------ */

import { cookieRows, privacy } from "./privacyPolicy";

/** Text may use **double asterisks** for bold. */
export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalSection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  eyebrow: string;
  /** One-line summary shown under the title and used as the meta description. */
  summary: string;
  /** ISO date the document was last revised. */
  updated: string;
  sections: LegalSection[];
};

const COMPANY = "Paradise Adventure Pvt. Ltd.";
const EMAIL = "info@paradiseadventurenepal.com";
const ADDRESS = "Tokha-2, Kathmandu, Nepal";

/* ------------------------------------------------------------------ */
/*  Terms & Conditions                                                */
/* ------------------------------------------------------------------ */
const terms: LegalDoc = {
  slug: "terms",
  title: "Terms & Conditions",
  eyebrow: "Legal",
  summary:
    "The agreement between you and Paradise Adventure when you book a trek, climb or expedition with us.",
  updated: "2026-12-30",
  sections: [
    {
      id: "about",
      heading: "1. Who we are",
      blocks: [
        {
          type: "p",
          text: `These Terms & Conditions ("Terms") govern the relationship between ${COMPANY} ("Paradise Adventure", "we", "us" or "our"), a trekking and mountaineering operator registered in Nepal with its office at ${ADDRESS}, and you (the "Client") when you book, or make an enquiry to book, any trek, peak climb, expedition or related service (a "Trip") through this website or with our team directly.`,
        },
        {
          type: "p",
          text: `By placing a booking, paying a deposit or clicking to accept these Terms, you confirm that you have read, understood and agreed to them on behalf of yourself and every member of your party. If you do not agree, please do not book a Trip.`,
        },
      ],
    },
    {
      id: "booking",
      heading: "2. Booking and contract",
      blocks: [
        {
          type: "p",
          text: "A booking is a request to join a Trip. It becomes a binding contract only once we have confirmed your place in writing (by email) and received the required deposit or full payment.",
        },
        {
          type: "list",
          items: [
            "You must be at least 18 years old to make a booking. Under-18s may join only when accompanied by a responsible adult who accepts these Terms on their behalf.",
            "You are responsible for the accuracy of the details you provide — names as they appear on passports, dates, dietary and medical information.",
            "We reserve the right to decline any booking at our discretion, in which case any payment made will be refunded in full.",
          ],
        },
      ],
    },
    {
      id: "pricing",
      heading: "3. Prices and what is included",
      blocks: [
        {
          type: "p",
          text: "Trip prices are shown per person in US Dollars (USD) unless stated otherwise, and are confirmed at the point of booking. Each Trip page lists exactly what is included and excluded; where there is any conflict, the confirmation email prevails.",
        },
        {
          type: "list",
          items: [
            "Typical inclusions: licensed guides, porters where applicable, permits, in-country ground transport, and accommodation as described on the Trip page.",
            "Typical exclusions: international flights, Nepal visa fees, travel and rescue insurance, personal equipment, tips, and expenses of a personal nature.",
            "Prices may change before booking due to fluctuations in permit fees, government taxes, fuel or exchange rates. Once your booking is confirmed and deposit received, the price is guaranteed except for increases directly imposed by government action.",
          ],
        },
      ],
    },
    {
      id: "fitness",
      heading: "4. Fitness, experience and acknowledgement of risk",
      blocks: [
        {
          type: "p",
          text: "Trekking and mountaineering in the Himalaya take place in remote, high-altitude environments. You acknowledge that these activities carry inherent and unavoidable risks, including but not limited to altitude sickness, extreme weather, rockfall, avalanche, difficult terrain, illness and delays, and that medical help and rescue may be hours or days away.",
        },
        {
          type: "list",
          items: [
            "You confirm that you are in good health and have a level of fitness and experience appropriate to the Trip you have booked, as described on its Trip page.",
            "You must disclose any pre-existing medical condition, allergy or dietary requirement before departure. We may require a doctor's clearance for certain Trips.",
            "Our guides have absolute authority on the mountain. For reasons of safety they may alter the route, turn a group back, or require an individual to descend or withdraw. Such decisions are final and no refund is due for the unused portion of a Trip.",
          ],
        },
      ],
    },
    {
      id: "insurance",
      heading: "5. Insurance",
      blocks: [
        {
          type: "p",
          text: "Comprehensive travel insurance is a mandatory condition of joining any Paradise Adventure Trip. Your policy must cover trip cancellation, medical treatment, and emergency evacuation (including helicopter rescue) up to the maximum altitude of your Trip. You must provide your policy details before departure. We are not liable for any cost you incur because you were uninsured or under-insured.",
        },
      ],
    },
    {
      id: "changes",
      heading: "6. Changes and cancellation by you",
      blocks: [
        {
          type: "p",
          text: "Requests to change or cancel a booking must be made in writing to us. Cancellation charges and refund tiers are set out in our Booking & Cancellation Policy, which forms part of these Terms.",
        },
      ],
    },
    {
      id: "our-changes",
      heading: "7. Changes and cancellation by us",
      blocks: [
        {
          type: "p",
          text: "We plan every Trip carefully, but mountains are unpredictable. We may need to change an itinerary, guide, accommodation or date, and in rare cases cancel a Trip — for example due to insufficient group numbers, extreme weather, natural disaster, political instability or other events beyond our control (Force Majeure).",
        },
        {
          type: "list",
          items: [
            "For minor changes we will let you know as soon as reasonably possible; no compensation is due.",
            "If we cancel a Trip for reasons other than Force Majeure, you may choose an alternative Trip of equivalent value or a full refund of monies paid to us.",
            "Where cancellation or curtailment results from Force Majeure, we will refund what we can recover from our suppliers but cannot guarantee a full refund. This is why insurance is mandatory.",
          ],
        },
      ],
    },
    {
      id: "liability",
      heading: "8. Our liability",
      blocks: [
        {
          type: "p",
          text: "We accept responsibility for arranging your Trip with reasonable skill and care. We are not liable for injury, illness, death, loss, damage, expense or delay arising from circumstances beyond our reasonable control, from the inherent risks of the activity, or from your own act or omission or failure to follow a guide's instructions.",
        },
        {
          type: "p",
          text: "To the extent permitted by law, our total liability to you in connection with a Trip is limited to the total price you paid us for that Trip. Nothing in these Terms limits liability that cannot be limited by law.",
        },
      ],
    },
    {
      id: "conduct",
      heading: "9. Your conduct",
      blocks: [
        {
          type: "p",
          text: "We run small, close-knit groups in fragile mountain communities. You agree to behave respectfully towards fellow travellers, our crew and local people, to respect the environment and local customs, and to follow the leave-no-trace principles we brief you on. If your behaviour endangers others or seriously disrupts a Trip, we may require you to leave it with no refund and no liability on our part.",
        },
      ],
    },
    {
      id: "law",
      heading: "10. Governing law and disputes",
      blocks: [
        {
          type: "p",
          text: "These Terms are governed by the laws of Nepal, and the courts of Kathmandu have jurisdiction over any dispute, without prejudice to any mandatory consumer-protection rights you may have in your country of residence. We would always rather resolve any concern directly and amicably first.",
        },
      ],
    },
    {
      id: "contact",
      heading: "11. Contact us",
      blocks: [
        {
          type: "p",
          text: `Questions about these Terms? Write to us at ${EMAIL} or ${COMPANY}, ${ADDRESS}.`,
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Booking & Cancellation Policy                                     */
/* ------------------------------------------------------------------ */
const booking: LegalDoc = {
  slug: "booking-cancellation",
  title: "Booking & Cancellation Policy",
  eyebrow: "Legal",
  summary:
    "Deposits, payment methods, our refund tiers, and what happens if plans change — yours or ours.",
  updated: "2026-07-01",
  sections: [
    {
      id: "deposit",
      heading: "1. Deposit and balance",
      blocks: [
        {
          type: "p",
          text: "To confirm a place we ask for a non-refundable deposit of 20% of the Trip price. The balance is due 45 days before departure. For bookings made within 45 days of departure, full payment is required at the time of booking.",
        },
      ],
    },
    {
      id: "payment",
      heading: "2. How to pay",
      blocks: [
        {
          type: "p",
          text: "We offer two ways to pay for your Trip:",
        },
        {
          type: "list",
          items: [
            "Card (Stripe): pay securely by card at checkout. Your booking is confirmed automatically once payment succeeds.",
            "Bank transfer: transfer to the account details shown at checkout and upload your proof of payment. Your booking moves to \"awaiting verification\" and is confirmed by our team once we have matched the transfer, usually within 1–2 business days.",
          ],
        },
      ],
    },
    {
      id: "cancel-you",
      heading: "3. If you cancel",
      blocks: [
        {
          type: "p",
          text: "Cancellations must be made in writing. The cancellation charge depends on how many days before departure we receive your notice, calculated as a percentage of the total Trip price:",
        },
        {
          type: "list",
          items: [
            "More than 60 days before departure: deposit (20%) is forfeited; the rest is refunded.",
            "60–45 days before departure: 30% of the Trip price.",
            "44–30 days before departure: 50% of the Trip price.",
            "29–15 days before departure: 75% of the Trip price.",
            "14 days or fewer, or no-show: 100% of the Trip price.",
          ],
        },
        {
          type: "p",
          text: "Where we can recover costs from suppliers we will pass any recoverable amount back to you. This is why comprehensive travel insurance with cancellation cover is mandatory.",
        },
      ],
    },
    {
      id: "cancel-us",
      heading: "4. If we cancel or change",
      blocks: [
        {
          type: "p",
          text: "If we cancel a Trip for reasons within our control (for example insufficient numbers), you may choose a full refund or transfer to another Trip or date. If a Trip is cancelled or cut short due to Force Majeure — weather, natural disaster, political events or similar circumstances beyond our control — we will refund amounts we can recover from suppliers, but a full refund cannot be guaranteed.",
        },
      ],
    },
    {
      id: "transfer",
      heading: "5. Transfers and amendments",
      blocks: [
        {
          type: "p",
          text: "You may transfer your booking to another person or to a different departure date, subject to availability and any supplier charges, if you tell us at least 30 days before departure. An administration fee may apply.",
        },
      ],
    },
    {
      id: "onmountain",
      heading: "6. Unused services and early departure",
      blocks: [
        {
          type: "p",
          text: "No refund is due for any part of a Trip you do not use — for instance if you leave early, turn back, or a guide requires you to descend for safety reasons. Any extra costs arising from an early departure (such as additional transport or accommodation) are your responsibility.",
        },
      ],
    },
    {
      id: "contact",
      heading: "7. Contact us",
      blocks: [
        {
          type: "p",
          text: `To change or cancel a booking, or to ask about this policy, email ${EMAIL}. Please quote your booking reference.`,
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Cookie Policy                                                     */
/* ------------------------------------------------------------------ */
const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie Policy",
  eyebrow: "Legal",
  summary:
    "The few essential cookies this website uses, and how to manage them.",
  updated: "2026-12-30",
  sections: [
    {
      id: "what",
      heading: "1. What cookies are",
      blocks: [
        {
          type: "p",
          text: "Cookies are small text files stored on your device by your browser. We use only the essential ones needed to run this website securely. You do not need an account, or to accept optional cookies, to browse, enquire or book.",
        },
      ],
    },
    {
      id: "types",
      heading: "2. The cookies we use",
      blocks: [
        {
          type: "table",
          head: ["Name", "Purpose", "Duration"],
          rows: cookieRows,
        },
        {
          type: "p",
          text: "Names may start with a security prefix such as __Host- or __Secure-. These cookies are strictly necessary, so they do not require consent.",
        },
        {
          type: "p",
          text: "We do not use advertising, analytics or social media tracking cookies. If we introduce them, we will ask for your consent where the law requires it and update this policy first.",
        },
      ],
    },
    {
      id: "third-party",
      heading: "3. Third-party cookies",
      blocks: [
        {
          type: "p",
          text: "When you pay by card you are taken to Stripe's own checkout page, where Stripe may set cookies to process the payment securely and prevent fraud. Our contact page shows a map from OpenStreetMap, which receives your IP address when it loads. These services are governed by their own privacy and cookie policies.",
        },
      ],
    },
    {
      id: "control",
      heading: "4. Managing cookies",
      blocks: [
        {
          type: "p",
          text: "You can control and delete cookies through your browser settings, and set your browser to warn you or refuse cookies. You can still browse, enquire and book with our cookies blocked, but Stripe's card checkout may need its own cookies to work.",
        },
      ],
    },
    {
      id: "contact",
      heading: "5. Contact us",
      blocks: [
        {
          type: "p",
          text: `Any questions about how we use cookies? Email us at ${EMAIL}.`,
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Refund Policy                                                     */
/* ------------------------------------------------------------------ */
const refund: LegalDoc = {
  slug: "refund",
  title: "Refund Policy",
  eyebrow: "Legal",
  summary:
    "Fair refunds, no surprises. Exactly what you get back when plans change — with no hidden conditions.",
  updated: "2026-07-01",
  sections: [
    {
      id: "principle",
      heading: "1. Fair refunds, no surprises",
      blocks: [
        {
          type: "p",
          text: "We believe in transparent, honest pricing. This policy sets out exactly what happens when plans change — with no hidden conditions. It works alongside our Booking & Cancellation Policy; where the two overlap, the terms are the same.",
        },
        {
          type: "list",
          items: [
            "14-day processing — approved refunds are returned within 14 business days.",
            "Secure refunds — always to your original payment method.",
            "Email to cancel — a written request is all it takes to start the process.",
          ],
        },
      ],
    },
    {
      id: "schedule",
      heading: "2. How much you get back",
      blocks: [
        {
          type: "p",
          text: "Your refund depends on how far ahead of departure you cancel. The further out, the more you get back — calculated as a percentage of the total Trip price:",
        },
        {
          type: "list",
          items: [
            "60+ days before departure — plenty of time: 100% refunded. The cancellation fee is your deposit only, and the full balance is returned.",
            "30–60 days before departure — some notice: 50% refunded. A cancellation fee of 50% of the total applies; half the price is returned.",
            "Under 30 days before departure, or no-show: 0% refunded. The cancellation fee is 100% of the total; no amount is refunded.",
            "Special cases — exceptional circumstances (serious illness, bereavement, force majeure): handled case by case. Talk to us and we'll do what we can.",
          ],
        },
        {
          type: "p",
          text: "Where we can recover costs from our suppliers, we pass any recoverable amount back to you regardless of the tier above. This is why comprehensive travel insurance with cancellation cover is a mandatory condition of every Trip.",
        },
      ],
    },
    {
      id: "non-refundable",
      heading: "3. Non-refundable items",
      blocks: [
        {
          type: "p",
          text: "Some costs are committed on your behalf as soon as you book and cannot be recovered, so they are non-refundable at any tier:",
        },
        {
          type: "list",
          items: [
            "The 20% booking deposit — always non-refundable.",
            "Issued trekking permits and TIMS cards.",
            "National-park entry fees once obtained.",
            "Third-party flights and external services booked on your behalf.",
          ],
        },
      ],
    },
    {
      id: "if-we-cancel",
      heading: "4. If we cancel",
      blocks: [
        {
          type: "p",
          text: "If we cancel a Trip, your refund is more generous than the schedule above:",
        },
        {
          type: "list",
          items: [
            "Full refund for cancellations due to force majeure events, to the extent we can recover supplier costs.",
            "An alternative departure or Trip at no extra cost, if you'd rather travel than take a refund.",
            "Pro-rata refund if a Trip is curtailed mid-route for reasons within our control.",
            "We will only run a departure with the minimum group size; you'll have at least 21 days' notice if a departure can't go ahead.",
          ],
        },
      ],
    },
    {
      id: "insurance",
      heading: "5. Travel insurance",
      blocks: [
        {
          type: "list",
          items: [
            "Mandatory for all Trips — no exceptions.",
            "Your policy must include emergency evacuation cover to the maximum altitude of your Trip.",
            "Purchase it at the time of booking for maximum protection, so cancellation before departure is covered too.",
            "We are not liable for costs you incur without valid insurance.",
          ],
        },
      ],
    },
    {
      id: "how-to-request",
      heading: "6. How to request a refund",
      blocks: [
        {
          type: "list",
          items: [
            "Email us — send your cancellation request to info@paradiseadventurenepal.com with your name, booking reference and reason.",
            "We acknowledge — we confirm receipt and begin processing within 2 business days.",
            "Calculated — we calculate your refund per the schedule above and send you a breakdown.",
            "Funds returned — the refund is processed within 14 business days via your original payment method.",
          ],
        },
      ],
    },
    {
      id: "faq",
      heading: "7. Common questions",
      blocks: [
        {
          type: "p",
          text: "How do I request a refund? Email us with your booking reference — that's all it takes to start.",
        },
        {
          type: "p",
          text: "When will I receive my money? Approved refunds are processed within 14 business days, back to your original payment method.",
        },
        {
          type: "p",
          text: "Is the deposit ever refundable? The 20% deposit is non-refundable, as it covers permits and logistics we commit to as soon as you book.",
        },
        {
          type: "p",
          text: "Are permits refundable? Once trekking permits, TIMS cards or park fees are issued they cannot be recovered, so they are non-refundable.",
        },
      ],
    },
    {
      id: "contact",
      heading: "8. Contact us",
      blocks: [
        {
          type: "p",
          text: `Need to cancel or have a question? Contact us early — the sooner we know, the more we can help. Email ${EMAIL} or ${COMPANY}, ${ADDRESS}, quoting your booking reference.`,
        },
      ],
    },
  ],
};

export const legalDocs: LegalDoc[] = [terms, privacy, booking, refund, cookies];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return legalDocs.find((d) => d.slug === slug);
}

/** Footer link set for the legal pages. */
export const legalLinks = legalDocs.map((d) => ({ label: d.title, href: `/legal/${d.slug}` }));
