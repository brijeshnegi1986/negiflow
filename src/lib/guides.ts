/* Guides: plain, practical articles for business owners. They exist to be
 * useful first and to rank in search second. Same rules as the rest of the
 * site: no invented numbers, no hype, and be clear about where a person
 * stays in charge. */

export type GuideSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  /** Under 60 characters. */
  metaTitle: string;
  /** Under 160 characters. */
  metaDescription: string;
  /** One or two sentences for cards. */
  summary: string;
  /** ISO date. */
  published: string;
  readMinutes: number;
  sections: GuideSection[];
  /** Solution slugs from the catalogue. */
  related: string[];
  /** Industry slug, when the guide is written for one. */
  industry?: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "admin-jobs-tradies-can-automate",
    title: "Five admin jobs every tradie can hand to automation",
    metaTitle: "Five Admin Jobs Tradies Can Automate",
    metaDescription:
      "Missed calls, quotes, bookings, reminders and unpaid invoices: what automating each one looks like for a trade business, and what stays with you.",
    summary:
      "The calls, quotes, bookings and invoices that eat into your evenings, and what automating each one actually looks like.",
    published: "2026-11-07",
    readMinutes: 4,
    industry: "trades",
    related: ["missed-call-text-back", "quotes-proposals", "bookings-reminders", "payment-reminders"],
    sections: [
      {
        paragraphs: [
          "Most tradies don't need more software. They need fewer evenings spent on admin. These five jobs follow the same steps every time, which makes them good candidates for automation. Here's what each looks like, and what stays with you.",
        ],
      },
      {
        heading: "1. Getting back to missed calls",
        paragraphs: [
          "When you're on a roof or under a sink, the phone goes to voicemail, and plenty of callers won't leave a message. They ring the next business instead.",
          "A missed call text-back sends a short, friendly text within seconds asking what they need, so the enquiry stays with you. You still make the call back. You just make it with the details in hand.",
        ],
      },
      {
        heading: "2. Writing quotes",
        paragraphs: [
          "Most quotes are built from the same parts: your rates, materials, travel and a few standard notes. Automation can turn the job details into a draft quote from your own price list.",
          "You check it, change what needs changing and send it. Nothing goes to the customer until you've seen it.",
        ],
      },
      {
        heading: "3. Booking jobs around existing work",
        paragraphs: [
          "Fitting a new job into a busy week usually means a string of texts. Automation can check your calendar, suggest times that work around existing bookings, and book the job once you confirm.",
        ],
      },
      {
        heading: "4. Reminding customers before you arrive",
        paragraphs: [
          "A reminder the day before gives customers a chance to reschedule before you've driven out, rather than after. The messages are written in your words and go out at the times you choose.",
        ],
      },
      {
        heading: "5. Chasing unpaid invoices",
        paragraphs: [
          "Following up an overdue invoice is awkward, so it gets put off. Automated reminders go out on a schedule you set, in a tone you've approved, and stop as soon as the invoice is paid.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Pick the one that costs you the most each week. For a lot of tradies that's missed calls or quotes. Start there, see it working, then add the next.",
        ],
      },
    ],
  },
  {
    slug: "booking-automation-explained",
    title: "What a booking automation actually does, and what stays with you",
    metaTitle: "Booking Automation Explained for Clinics",
    metaDescription:
      "A plain walkthrough of automated bookings, changes and reminders for clinics and appointment-based businesses, and where your team stays in control.",
    summary:
      "A plain walkthrough of automated bookings, changes and reminders for clinics and other appointment-based businesses.",
    published: "2026-11-07",
    readMinutes: 4,
    industry: "clinics",
    related: ["bookings-reminders", "inbox-assistant", "website-chatbot"],
    sections: [
      {
        paragraphs: [
          "“Booking automation” can sound like handing your calendar to a robot. In practice it's simpler than that: the same steps your front desk already follows, done the moment a request comes in.",
        ],
      },
      {
        heading: "Requests from everywhere, in one place",
        paragraphs: [
          "Booking requests arrive by phone, email, web form and messages. The automation reads each one, works out who, what and when, and checks it against your calendar.",
        ],
      },
      {
        heading: "Confirmations without the back-and-forth",
        paragraphs: [
          "If the time is free and fits your rules, the booking goes into your calendar and the client gets a confirmation. If it doesn't, they're offered the nearest times that do.",
        ],
      },
      {
        heading: "Changes and cancellations",
        paragraphs: [
          "Clients get a link to reschedule or cancel themselves. When a slot frees up, it can be offered to someone else, so a late cancellation doesn't have to leave a gap.",
        ],
      },
      {
        heading: "Reminders",
        paragraphs: ["Reminders go out by email, SMS or WhatsApp, at the times you choose, in words you've approved."],
      },
      {
        heading: "What stays with you",
        bullets: [
          "Your booking rules: hours, notice periods and which services go where.",
          "Anything unusual, which is flagged for a person instead of guessed at.",
          "Anything clinical or sensitive, which you decide to keep out of the automation.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Write down how a booking moves through your business today, from first contact to the appointment. That list is most of the design work.",
        ],
      },
    ],
  },
  {
    slug: "where-to-start-with-automation",
    title: "Where to start with automation in a small business",
    metaTitle: "Where to Start With Automation in a Small Business",
    metaDescription:
      "A simple half-hour exercise to find the admin worth automating first in a small business, without buying anything.",
    summary: "A simple half-hour exercise to find the admin worth automating first, without buying anything.",
    published: "2026-11-07",
    readMinutes: 3,
    related: ["inbox-assistant", "lead-follow-up", "payment-reminders"],
    sections: [
      {
        paragraphs: [
          "The hardest part of automation isn't the technology. It's knowing which job to start with. Here's a simple exercise you can do in half an hour.",
        ],
      },
      {
        heading: "List the jobs that repeat",
        paragraphs: [
          "For one week, jot down every admin task you do more than twice: replying to the same questions, copying details between systems, sending reminders, chasing payments.",
        ],
      },
      {
        heading: "Look for rules you could explain",
        paragraphs: [
          "A good candidate follows rules you could explain to a new starter in a few minutes. “When a booking request comes in, check the calendar, offer two times, confirm.” If you'd struggle to explain it, it probably needs a person.",
        ],
      },
      {
        heading: "Weigh each one up",
        bullets: [
          "How often does it happen?",
          "How long does it take each time?",
          "What goes wrong if it's slow or forgotten?",
          "Does it need your judgement, or just your attention?",
        ],
        paragraphs: [
          "The jobs that happen often, take a while and need attention rather than judgement are where to start.",
        ],
      },
      {
        heading: "Start small, then add",
        paragraphs: [
          "Pick one job, automate it, and live with it for a few weeks. Once it's working, the next one is easier, because your tools are already connected.",
        ],
      },
      {
        heading: "Want a second opinion?",
        paragraphs: [
          "That's what the free automation check is for. In 30 minutes you walk us through your list, and we tell you what's worth automating and what isn't.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
