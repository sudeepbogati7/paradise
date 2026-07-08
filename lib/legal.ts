/* ------------------------------------------------------------------ *
 *  Legal / policy documents for Paradise Adventure.
 *
 *  These are written to read like the real thing for a Nepal-based
 *  small-group trekking & mountaineering operator, but they are a
 *  demo/starter draft — Paradise Adventure should have them reviewed by a
 *  qualified lawyer in its operating jurisdiction (Nepal) and any
 *  jurisdiction where it markets (EU/UK/US) before relying on them.
 * ------------------------------------------------------------------ */

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] };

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
  updated: "2026-07-01",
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
          text: "A booking is a request to join a Trip. It becomes a binding contract only once we have confirmed your place in writing (by email or through your account dashboard) and received the required deposit or full payment.",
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
/*  Privacy Policy                                                    */
/* ------------------------------------------------------------------ */
const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  eyebrow: "Legal",
  summary:
    "What personal data Paradise Adventure collects when you browse, register or book, and how we use, store and protect it.",
  updated: "2026-07-01",
  sections: [
    {
      id: "intro",
      heading: "1. Introduction",
      blocks: [
        {
          type: "p",
          text: `${COMPANY} ("we", "us") respects your privacy. This policy explains what personal data we collect through this website and our booking process, why we collect it, how long we keep it and the choices you have. We are the data controller for the information described here.`,
        },
      ],
    },
    {
      id: "collect",
      heading: "2. Information we collect",
      blocks: [
        {
          type: "list",
          items: [
            "Account data: your name, email address and a securely hashed password when you register. If you sign in with Google, we receive your name, email and profile picture from Google — never your Google password.",
            "Booking data: the Trip you book, travel dates, party details, and information you volunteer such as dietary needs, medical notes and emergency contacts.",
            "Payment data: when you pay by card, payment is processed by Stripe. We never see or store your full card number — we store only a payment reference and status. For bank transfers we store the proof-of-payment file you upload.",
            "Technical data: IP address, browser type and pages visited, collected through cookies and similar technologies (see our Cookie Policy).",
          ],
        },
      ],
    },
    {
      id: "use",
      heading: "3. How we use your data",
      blocks: [
        {
          type: "list",
          items: [
            "To create and manage your account and let you sign in.",
            "To take, confirm and administer your bookings and payments.",
            "To keep you safe on Trips (medical, dietary and emergency-contact information is shared only with the guides who need it).",
            "To respond to your enquiries and provide customer support.",
            "To send you service messages about your bookings, and — only with your consent — our newsletter, which you can unsubscribe from at any time.",
            "To meet our legal, accounting and safety obligations.",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      heading: "4. Our legal basis",
      blocks: [
        {
          type: "p",
          text: "Where applicable law (such as the EU/UK GDPR) requires a legal basis, we rely on: performance of our contract with you (to deliver a booked Trip); your consent (for marketing and non-essential cookies); our legitimate interests (to run and secure our business); and compliance with legal obligations.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "5. Who we share it with",
      blocks: [
        {
          type: "p",
          text: "We do not sell your personal data. We share it only with parties who help us deliver your Trip or run our service, under appropriate confidentiality and data-protection terms:",
        },
        {
          type: "list",
          items: [
            "Stripe, for secure card payment processing.",
            "Google, if you choose to sign in with Google.",
            "Our in-country guides, porters and lodging, hotel and permit partners — limited to what is needed to run your Trip.",
            "Hosting and infrastructure providers who store our data on our behalf.",
            "Authorities, where we are legally required to disclose information.",
          ],
        },
      ],
    },
    {
      id: "retention",
      heading: "6. How long we keep it",
      blocks: [
        {
          type: "p",
          text: "We keep your account data for as long as your account is active. We keep booking and payment records for as long as needed to run the Trip and then for the period required by tax and accounting law. When data is no longer needed we delete or anonymise it. You can ask us to delete your account at any time.",
        },
      ],
    },
    {
      id: "rights",
      heading: "7. Your rights",
      blocks: [
        {
          type: "p",
          text: "Depending on where you live, you may have the right to access the personal data we hold about you, to correct or delete it, to restrict or object to certain processing, to withdraw consent, and to data portability. To exercise any of these, email us — see below.",
        },
      ],
    },
    {
      id: "security",
      heading: "8. Security",
      blocks: [
        {
          type: "p",
          text: "We protect your data with measures appropriate to its sensitivity: passwords are stored only as salted hashes, connections are encrypted in transit, card details are handled entirely by Stripe, and access to booking data is limited to staff who need it. No system is perfectly secure, but we work to keep your information safe.",
        },
      ],
    },
    {
      id: "contact",
      heading: "9. Contact us",
      blocks: [
        {
          type: "p",
          text: `To exercise your rights or ask any privacy question, contact us at ${EMAIL} or ${COMPANY}, ${ADDRESS}. If you are in the EU/UK and we cannot resolve your concern, you may also complain to your local data-protection authority.`,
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
    "The small files we use to keep you signed in and to understand how the site is used.",
  updated: "2026-07-01",
  sections: [
    {
      id: "what",
      heading: "1. What cookies are",
      blocks: [
        {
          type: "p",
          text: "Cookies are small text files stored on your device by your browser. We use them, and similar technologies, to make this website work and to understand how it is used.",
        },
      ],
    },
    {
      id: "types",
      heading: "2. The cookies we use",
      blocks: [
        {
          type: "list",
          items: [
            "Strictly necessary — session and authentication cookies that keep you securely signed in and protect against cross-site request forgery. The site cannot function without these, so they do not require consent.",
            "Preference — remember choices such as your view settings, so the site behaves the way you expect.",
            "Analytics — help us understand which pages are visited and how the site performs, so we can improve it. These are used only where you allow them.",
          ],
        },
      ],
    },
    {
      id: "third-party",
      heading: "3. Third-party cookies",
      blocks: [
        {
          type: "p",
          text: "When you pay by card, Stripe may set cookies to process the payment securely and prevent fraud. If you sign in with Google, Google may set cookies as part of that sign-in. These are governed by Stripe's and Google's own privacy and cookie policies.",
        },
      ],
    },
    {
      id: "control",
      heading: "4. Managing cookies",
      blocks: [
        {
          type: "p",
          text: "You can control and delete cookies through your browser settings, and set your browser to warn you or refuse cookies. Please note that blocking strictly necessary cookies will stop you from being able to sign in or complete a booking.",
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
