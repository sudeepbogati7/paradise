import type { LegalBlock, LegalDoc, LegalSection } from "./legal";
import { paradise } from "./paradise";

const { name: brand, legalName, address, phone, email, vatPan } = paradise;
const website = "paradiseadventurenepal.com";

const p = (text: string): LegalBlock => ({ type: "p", text });
const list = (...items: string[]): LegalBlock => ({ type: "list", items });
const table = (head: string[], ...rows: string[][]): LegalBlock => ({ type: "table", head, rows });

/** Every cookie the site sets. Shared with the Cookie Policy so the two agree. */
export const cookieRows: string[][] = [
  ["authjs.csrf-token", "Security: protects the sign-in form against forged requests.", "Browser session."],
  ["authjs.callback-url", "Remembers which page to return to after signing in.", "Browser session."],
  ["authjs.session-token", "Keeps our own staff signed in to the admin area. Not set for visitors.", "Up to 30 days."],
];

/** Sections in order; numbers are added below so they can't drift. */
const sections: Omit<LegalSection, "id">[] = [
  {
    heading: "Summary",
    blocks: [
      list(
        "We collect only the information we need to answer your enquiry, organise your trip and keep you safe.",
        "We never sell your personal data.",
        "You do not need an account to enquire or book.",
        "Passport and health details are requested only after you book, and are used for permits, safety and insurance.",
        "You can ask to see, correct or delete your data, or stop marketing, at any time.",
        "We use only essential cookies. We do not use advertising or analytics cookies.",
      ),
      p("This summary is only a guide and does not replace the full policy below."),
    ],
  },
  {
    heading: "About this policy",
    blocks: [
      p(`This Privacy Policy explains how **${legalName}** ("**${brand}**", "**we**", "**us**" or "**our**") collects, uses, shares and protects personal data when you visit ${website} (the "**Website**"), contact us, make an enquiry, book a trek, tour, climb or other trip with us (a "**Trip**"), or otherwise deal with us.`),
      p("For the purposes of data protection law we are the controller (or the equivalent under local law) of the personal data described in this policy."),
      p("This policy should be read together with our Terms & Conditions, Booking & Cancellation Policy, Refund Policy and Cookie Policy."),
      p("Where the law requires your consent for particular processing, we will ask for it separately and clearly. Using the Website does not by itself amount to consent to anything beyond the essential processing described here."),
    ],
  },
  {
    heading: "Who is responsible for your data",
    blocks: [
      table(
        ["Item", "Details"],
        ["Company", legalName],
        ["Trading name", brand],
        ["Address", address],
        ["VAT/PAN number", vatPan],
        ["Privacy contact", email],
        ["Telephone", phone],
      ),
      p("Please send all privacy questions and requests to the privacy contact above."),
    ],
  },
  {
    heading: "Personal data we collect",
    blocks: [
      p("Depending on how you deal with us, we collect the following categories of personal data."),
      table(
        ["Category", "What it includes", "When we collect it"],
        ["Enquiry data", "Name, email, phone or WhatsApp number, country, destination and type of trip, trek of interest, preferred dates, trip length, group size, budget, how you prefer to be contacted and any notes you write.", "When you submit an enquiry or private trip request, or contact us."],
        ["Booking data", "Name, email, phone or WhatsApp number, country, the Trip and departure you choose, number of travellers and any notes you add.", "When you book on the Website."],
        ["Traveller data", "Full name as shown in your passport, date of birth, nationality, passport number and expiry date, address, emergency contact, dietary requirements, and equipment sizes where relevant.", "After you book, where needed for permits, visas, accommodation, flights and safety."],
        ["Health and safety data (sensitive)", "Medical conditions, medication, allergies, previous altitude illness, fitness information, insurance details, and records of any illness or incident during a Trip.", "After you book, or during a Trip, where relevant to your safety."],
        ["Payment data", "Amounts, dates, method, status and references of payments and refunds. Card details are entered with Stripe, our payment provider, and we never see or store full card numbers. For bank transfers, we keep the proof of payment you upload.", "When you pay, or receive a refund."],
        ["Communications", "Emails, WhatsApp or text messages, call notes, feedback, reviews and testimonials.", "When you communicate with us."],
        ["Technical data", "IP address, browser type, device, language, pages viewed, date and time of visits, and error logs.", "Automatically, when you use the Website."],
        ["Photos and media", "Photographs or video of you taken on a Trip, and any photo you choose to send for a testimonial.", "During a Trip, or when you send them to us."],
      ),
      p("You are not obliged to give us personal data. However, without some of it we cannot answer your enquiry or provide a Trip. For example, authorities require passport details before they issue trekking and climbing permits."),
      p("Please do not send us personal data about other people (such as members of your group) unless you have their permission and have shown them this policy."),
    ],
  },
  {
    heading: "How we collect your data",
    blocks: [
      p("We collect personal data:"),
      list(
        "directly from you, when you complete a form, email, message or call us, or give us information during a Trip;",
        "automatically, through the Website and its hosting systems; and",
        "from third parties, such as the person who booked on your behalf, your insurer or assistance provider, our local partners, and our payment provider.",
      ),
    ],
  },
  {
    heading: "Why we use your data and our lawful bases",
    blocks: [
      p("We use personal data only for specific purposes. Where the GDPR or UK GDPR applies, we rely on the lawful bases set out below."),
      table(
        ["Purpose", "Examples", "Lawful basis"],
        ["Responding to enquiries and preparing quotes", "Reading your enquiry, suggesting routes, sending an itinerary and price.", "Steps taken at your request before entering a contract; our legitimate interest in responding."],
        ["Providing your Trip", "Taking bookings, arranging guides, porters, permits, lodges and transport, and managing payments.", "Performance of a contract."],
        ["Safety and emergencies", "Assessing fitness, planning acclimatisation, medical advice, evacuation, and contacting your emergency contact.", "Performance of a contract; vital interests; your explicit consent for health data."],
        ["Legal and regulatory duties", "Registering trekkers with authorities, tax and accounting records, and responding to lawful requests.", "Legal obligation."],
        ["Customer service, complaints and claims", "Handling questions, feedback, disputes and insurance claims.", "Performance of a contract; legitimate interests; establishing or defending legal claims."],
        ["Marketing", "Offers and departure updates.", "Your consent, or our legitimate interests where the law permits marketing to existing customers. You can opt out at any time."],
        ["Improving and securing the Website", "Fixing errors, monitoring security, preventing spam and fraud.", "Legitimate interests."],
        ["Testimonials and photos", "Publishing your review or photograph.", "Your consent."],
      ),
      p("Where we rely on your consent, you may withdraw it at any time. Withdrawal does not affect processing carried out before you withdrew."),
      p("Where we rely on legitimate interests, we balance our interests against your rights and freedoms. You may object to this processing as described in the section on your rights."),
    ],
  },
  {
    heading: "Health and other sensitive information",
    blocks: [
      p("We ask for health information only where it is reasonably necessary for your safety and the safe running of a Trip."),
      p("We process health information only with your explicit consent, which you give when you provide it, or where it is necessary to protect your vital interests (or those of another person) in an emergency."),
      p("Access is limited to people who need it: your guides, our operations team and, where necessary, emergency, medical, rescue and insurance providers."),
      p("You may withdraw your consent at any time. If you do, we may be unable to take you on a Trip safely."),
    ],
  },
  {
    heading: "Marketing and communications",
    blocks: [
      p("We send marketing by email or message only where you have opted in, or where the law otherwise permits it, for example to existing customers about similar services."),
      p("Every marketing message includes a way to unsubscribe, or you can email us at any time."),
      p("Service messages, such as booking confirmations, safety information and changes to your Trip, are not marketing and will continue."),
      p("We do not buy or rent contact lists."),
    ],
  },
  {
    heading: "Cookies and similar technologies",
    blocks: [
      p("The Website uses a small number of essential first-party cookies. Their names may start with a security prefix such as __Host- or __Secure-."),
      table(
        ["Name", "Purpose", "Duration"],
        ...cookieRows,
      ),
      p("We do not currently use advertising, analytics or social media tracking cookies. If we introduce them, we will ask for your consent where the law requires it and update this section first."),
      p("If you pay by card you are taken to Stripe's own checkout page, where Stripe may set cookies to process the payment and prevent fraud."),
      p("You can delete or block cookies at any time through your browser settings."),
    ],
  },
  {
    heading: "Who we share your data with",
    blocks: [
      p("We do not sell your personal data. We share it only as needed with:"),
      list(
        "our local partners, such as guides, porters, lodges and teahouses, drivers, domestic airlines, and helicopter and rescue operators, who need it to deliver your Trip;",
        "government and regulatory bodies in Nepal, and in Bhutan or Tibet where your Trip goes there, such as immigration, trekking permit, national park and mountaineering authorities, to obtain permits and visas and register travellers;",
        "your insurer or assistance provider, and medical providers, where needed for your care or a claim;",
        "service providers that process data on our behalf, including Stripe for card payments and our website hosting, database and email delivery providers;",
        "professional advisers such as lawyers, accountants and auditors;",
        "authorities, courts and other parties where the law requires it, or to establish, exercise or defend legal claims; and",
        "a buyer or successor, if our business is sold or reorganised, who will be bound by this policy.",
      ),
      p("We require service providers to protect your data and to use it only for the services they provide to us."),
      p("In an emergency, we may share information with your emergency contact and with rescue and medical services to protect your life or health."),
    ],
  },
  {
    heading: "Transfers outside your country",
    blocks: [
      p("We are based in Nepal. Your personal data will be transferred to, stored in and processed in Nepal and in other countries where our service providers operate, including the United States, which may have different data protection laws from your country."),
      p("Where the GDPR or UK GDPR requires it, we use an appropriate safeguard for transfers, such as standard contractual clauses or the UK International Data Transfer Agreement, or we rely on a lawful exception, such as the transfer being necessary to perform your contract."),
      p("If you are in Australia, we take reasonable steps to ensure overseas recipients handle your information consistently with the Australian Privacy Principles. If you are in New Zealand, we take reasonable steps to ensure comparable safeguards apply."),
      p("You can contact us for more information about the safeguards we use."),
    ],
  },
  {
    heading: "How long we keep your data",
    blocks: [
      p("We keep personal data only for as long as needed for the purposes described in this policy, including legal, accounting and reporting requirements. Typical periods are:"),
      table(
        ["Category", "Retention period"],
        ["Enquiries that do not lead to a booking", "24 months from our last contact with you."],
        ["Booking, payment and tax records", "7 years after the Trip, or longer if the law requires."],
        ["Passport and permit details", "12 months after the Trip, unless the law requires longer."],
        ["Health and medical information", "12 months after the Trip, unless an incident occurs (see below)."],
        ["Incident, accident and insurance records", "7 years, or until the period for bringing claims has ended, whichever is longer."],
        ["Marketing subscriptions", "Until you unsubscribe, or 36 months of inactivity."],
        ["Testimonials and photos", "Until you withdraw consent. Material already published or distributed may remain in circulation."],
        ["Website server logs", "90 days."],
      ),
      p("When data is no longer needed, we delete it securely or anonymise it."),
    ],
  },
  {
    heading: "How we protect your data",
    blocks: [
      p("We use appropriate technical and organisational measures, including:"),
      list(
        "encryption of data in transit using HTTPS;",
        "access controls, so that only people who need booking and enquiry data can see it;",
        "private, signed links that give access to a booking's payment page;",
        "card payments handled entirely by Stripe; and",
        "security measures provided by our hosting and email providers.",
      ),
      p("No method of transmission or storage is completely secure, and we cannot guarantee absolute security. Please keep your booking link private."),
      p("If a personal data breach occurs that is likely to harm you, we will notify you and the relevant authority as the law requires, without undue delay."),
    ],
  },
  {
    heading: "Your rights",
    blocks: [
      p("Depending on where you live, you may have the right to:"),
      list(
        "access the personal data we hold about you;",
        "have inaccurate data corrected or incomplete data completed;",
        "have your data erased;",
        "restrict how we use your data;",
        "receive your data in a portable format;",
        "object to our use of your data, including for direct marketing;",
        "withdraw consent at any time; and",
        "complain to a data protection authority.",
      ),
      p("**European Economic Area and United Kingdom:** you have the rights above under the GDPR and UK GDPR, and may complain to your local supervisory authority (in the UK, the Information Commissioner's Office)."),
      p("**Australia:** under the Privacy Act 1988 you may request access to, and correction of, your personal information. If we cannot resolve a complaint, you may contact the Office of the Australian Information Commissioner."),
      p("**New Zealand:** under the Privacy Act 2020 you may request access to, and correction of, your personal information, and complain to the Office of the Privacy Commissioner."),
      p("**Nepal:** you have the rights provided by the Privacy Act, 2075 (2018) and other applicable Nepalese law."),
      p("**United States:** residents of some states have rights to know, correct and delete their personal information. We do not sell personal information or share it for cross-context behavioural advertising."),
      p(`To exercise a right, email us at ${email}. We may need to verify your identity first. We will respond within one month, or within any other period the law requires. We do not charge a fee unless a request is clearly unfounded or excessive.`),
      p("We may decline a request where the law allows, for example where it would affect another person's rights or we must keep the data by law. We will explain our reasons."),
    ],
  },
  {
    heading: "Children",
    blocks: [
      p("The Website is not directed at children under 16, and we do not knowingly collect their data through it."),
      p("People under 18 may travel with us only where a parent or legal guardian makes the booking and gives consent. We collect a minor's personal data only from their parent or guardian, who may access or delete it on the child's behalf."),
    ],
  },
  {
    heading: "Automated decisions",
    blocks: [
      p("We do not make decisions about you based solely on automated processing that produce legal or similarly significant effects."),
    ],
  },
  {
    heading: "Third-party websites and services",
    blocks: [
      p("The Website may link to other websites and services, such as airlines or social media. We are not responsible for their privacy practices, so please read their policies."),
      p("Our contact page shows a map from OpenStreetMap. When it loads, OpenStreetMap receives your IP address and basic browser information."),
      p("If you contact us through WhatsApp or another messaging service, that provider processes your messages under its own terms and privacy policy."),
    ],
  },
  {
    heading: "Changes to this policy",
    blocks: [
      p("We may update this policy from time to time. The date at the top shows when it last changed."),
      p("If we make a material change, we will publish a notice on the Website and, where we hold your email address and the law requires it, tell you by email. Earlier versions are available on request."),
    ],
  },
  {
    heading: "Contact and complaints",
    blocks: [
      p(`For any question about this policy or your personal data, contact us at ${email} or write to ${legalName}, ${address}.`),
      p("We aim to acknowledge your message within 5 working days and to resolve it within one month."),
      p("You may also complain to a data protection authority at any time. We would appreciate the chance to address your concern first."),
    ],
  },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  eyebrow: "Legal",
  summary: `How ${brand} collects, uses, shares and protects your personal data, and the rights you have over it.`,
  updated: "2026-12-30",
  sections: sections.map((s, i) => ({
    ...s,
    id: slugify(s.heading),
    // The opening summary is a guide, not a numbered clause.
    heading: i === 0 ? s.heading : `${i}. ${s.heading}`,
  })),
};
