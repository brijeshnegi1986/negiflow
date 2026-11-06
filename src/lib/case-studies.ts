/* Case studies. Real projects only, described as they are: no invented
 * results, and a client is named only with their written agreement.
 * Update `status` and add results once a project has been running. */

export type CaseStudy = {
  id: string;
  /** Who the client is, without naming them unless they've agreed. */
  client: string;
  title: string;
  status: string;
  statusNote: string;
  before: string[];
  building: string[];
  /** Solution slugs from the catalogue this project uses. */
  solutions: string[];
};

export const CLINIC_BOOKINGS: CaseStudy = {
  id: "psychology-practice-bookings",
  client: "A psychology practice in Australia",
  title: "Taking booking admin off a busy practice.",
  status: "In testing",
  statusNote:
    "We're testing it now, before it goes live in the practice. We'll share results once it's been running for a while.",
  before: [
    "Booking requests arrived by phone, email and an online form.",
    "Cancellations and reschedules were handled by hand.",
    "Every change meant updating the calendar and letting the client know.",
  ],
  building: [
    "One email address for every booking request",
    "Google Calendar updated automatically",
    "A link for clients to reschedule or cancel themselves",
    "Freed-up slots offered to other clients",
    "WhatsApp or SMS alerts for the practitioner, confirmations for clients",
    "AI replies to routine client emails",
  ],
  solutions: ["bookings-reminders", "inbox-assistant"],
};
