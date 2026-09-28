import { AUTOMATIONS, type Automation } from "./offerings";

// Search-facing content for each automation's own page. The automation
// itself (name, includes, plan) stays in offerings.ts so the homepage cards
// and these pages can't drift apart; this file only adds what a standalone
// page needs to rank and convert. Slugs follow what people search for, not
// the product names — see the OpenSEO keyword research of 29 Sep 2026.
export type ServiceContent = {
  slug: string;
  automationId: Automation["id"];
  /** <title> (the " — NegiFlow" suffix is added by the layout template). */
  metaTitle: string;
  /** Under ~160 characters so Google shows it without truncation. */
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  problemTitle: string;
  problems: string[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: ServiceContent[] = [
  {
    slug: "ai-email-automation",
    automationId: "inbox-agent",
    metaTitle: "AI Email Automation for Business",
    metaDescription:
      "An AI email assistant set up for your business. Enquiries are classified, details extracted, and replies drafted and routed. Implemented and monitored for you.",
    eyebrow: "Inbox Agent",
    h1: "AI email automation for busy business inboxes.",
    intro:
      "The Inbox Agent reads incoming enquiries, pulls out the details that matter, drafts a reply and sends each email to the right place. Your team reviews what needs a person and skips the copy-and-paste.",
    problemTitle: "Where inbox time goes",
    problems: [
      "Every enquiry is read, sorted and forwarded by hand before anyone can act on it.",
      "The same details are copied from emails into spreadsheets, CRMs and job systems.",
      "Common questions get written replies from scratch, many times a week.",
      "Urgent messages sit behind routine ones until someone gets to them.",
    ],
    steps: [
      { title: "Classify", body: "Each incoming email is sorted by type, such as a new enquiry, a quote request, a support issue or an invoice." },
      { title: "Extract", body: "Names, dates, job details and other fields are pulled out and passed to the systems you already use." },
      { title: "Draft and route", body: "A reply is drafted in your tone and the email is routed to the right person or workflow." },
      { title: "Approve and monitor", body: "Your team approves anything sensitive. We monitor the workflow and refine it each month." },
    ],
    faqs: [
      { q: "Does it send emails without anyone checking?", a: "Only where you decide it should. Replies can be held as drafts for approval, and sensitive categories can always go to a person." },
      { q: "Which email platforms does it work with?", a: "Gmail and Google Workspace are the most common. We also work with other platforms that provide an API. Ask us about yours." },
      { q: "Do we need to change how our team uses email?", a: "No. The agent works alongside your existing inbox. Your team keeps working where it already does." },
    ],
  },
  {
    slug: "ai-booking-automation",
    automationId: "booking-agent",
    metaTitle: "AI Booking & Scheduling Automation",
    metaDescription:
      "Automate booking enquiries: details extracted, availability checked, calendars updated and confirmations sent. Built for appointment-based businesses.",
    eyebrow: "Booking Agent",
    h1: "AI booking automation for service businesses.",
    intro:
      "The Booking Agent turns booking enquiries into confirmed appointments. It reads the request, checks availability against your calendar and rules, asks for anything missing and sends the confirmation. Unusual requests are handed to your team.",
    problemTitle: "Why booking admin piles up",
    problems: [
      "Booking requests arrive by email and web form, each with different missing details.",
      "Staff check calendars and availability by hand before they can reply.",
      "Back-and-forth messages slow down confirmations, and some customers book elsewhere.",
      "Exceptions such as rescheduling or special requirements are easy to lose track of.",
    ],
    steps: [
      { title: "Read the request", body: "The agent understands what the customer wants and extracts the booking details." },
      { title: "Check availability", body: "Your calendar and business rules are checked before anything is offered." },
      { title: "Fill the gaps", body: "Missing information is requested automatically, so the booking can be completed." },
      { title: "Confirm or escalate", body: "Straightforward bookings are confirmed and exceptions go to your team for a decision." },
    ],
    faqs: [
      { q: "Does it work with our calendar?", a: "Google Calendar is supported out of the box. Other calendar and booking systems can be connected if they provide an API." },
      { q: "What happens with unusual requests?", a: "Anything outside your rules is flagged for a person to handle, with the details already gathered." },
      { q: "Is this a phone receptionist?", a: "No. The Booking Agent handles written enquiries, such as email and web forms. Talk to us if phone bookings are the bottleneck." },
    ],
  },
  {
    slug: "invoice-automation",
    automationId: "invoice-workflow",
    metaTitle: "Invoice & Accounts Payable Automation",
    metaDescription:
      "Done-for-you invoice automation. Invoice details are extracted, documents organised and follow-ups sent, all around the tools you already use.",
    eyebrow: "Invoice Workflow",
    h1: "Invoice automation without replacing your accounting software.",
    intro:
      "The Invoice Workflow takes the repetitive admin out of accounts payable and receivable. It extracts invoice details, files documents where they belong, sends notifications and chases follow-ups. It works with your current tools, so there's no new platform for your team to learn.",
    problemTitle: "The invoice admin nobody enjoys",
    problems: [
      "Supplier invoices arrive as email attachments and are keyed in by hand.",
      "Documents end up scattered across inboxes, drives and desktops.",
      "Overdue invoices depend on someone remembering to follow up.",
      "Dedicated AP software can be more cost and change than a small team needs.",
    ],
    steps: [
      { title: "Capture", body: "Invoices are picked up from email and other sources as soon as they arrive." },
      { title: "Extract", body: "Supplier, amounts, dates and reference numbers are read from each document." },
      { title: "Organise", body: "Documents are named, filed and passed to the next step in your process." },
      { title: "Notify and follow up", body: "The right people are notified, and follow-ups go out on schedule until the invoice is resolved." },
    ],
    faqs: [
      { q: "Do we need new accounting software?", a: "No. The workflow is built around the tools you already use and connects to them where they provide an API." },
      { q: "Can a person approve invoices before anything happens?", a: "Yes. Approval steps can be added wherever you want a human decision." },
      { q: "What if an invoice can't be read clearly?", a: "It is flagged for review instead of guessed at, so errors don't flow into your records." },
    ],
  },
  {
    slug: "review-management",
    automationId: "review-intelligence",
    metaTitle: "AI Review Management & Analysis",
    metaDescription:
      "Turn customer reviews into business intelligence. Reviews are collected, categorised and analysed for sentiment and recurring issues, then reported.",
    eyebrow: "Review Intelligence",
    h1: "Review management that tells you what customers keep saying.",
    intro:
      "Review Intelligence collects your customer reviews in one place, sorts them by theme and sentiment, and highlights recurring issues. You get a clear summary of what to fix and what's working, without reading every review yourself.",
    problemTitle: "Why reviews go unused",
    problems: [
      "Reviews are spread across platforms and nobody reads them all.",
      "Recurring complaints are only noticed once they become obvious.",
      "Praise and problems aren't linked back to specific services, sites or staff.",
      "Reporting on customer sentiment is manual, so it rarely happens.",
    ],
    steps: [
      { title: "Collect", body: "Reviews are gathered from the platforms you use into a single feed." },
      { title: "Categorise", body: "Each review is tagged by topic, such as service, price, timing or staff." },
      { title: "Analyse", body: "Sentiment and recurring themes are tracked over time, and new issues are flagged early." },
      { title: "Report", body: "Regular summaries show what's changing and where to act." },
    ],
    faqs: [
      { q: "Does it reply to reviews for us?", a: "Review Intelligence focuses on analysis and reporting. Reply drafting can be added as part of a broader workflow." },
      { q: "Which review platforms are supported?", a: "It depends on where your reviews live and what access each platform allows. We confirm this during discovery." },
      { q: "How often do we get reports?", a: "On the schedule that suits you, such as weekly or monthly, with alerts for issues that need attention sooner." },
    ],
  },
  {
    slug: "ai-content-automation",
    automationId: "content-engine",
    metaTitle: "AI Content Automation with Human Approval",
    metaDescription:
      "On-brand content from your business strategy. AI drafts content from your brand guidelines, your team approves it, and it's scheduled and distributed.",
    eyebrow: "Content Engine",
    h1: "AI content automation your team still signs off.",
    intro:
      "The Content Engine turns your strategy and brand guidelines into a steady flow of draft content. Every piece goes through quality checks and human approval before it's scheduled and published.",
    problemTitle: "Why content stalls",
    problems: [
      "Content plans slip because writing competes with everyday work.",
      "Output varies in quality and voice depending on who writes it.",
      "Generic AI tools produce content that doesn't sound like your business.",
      "Scheduling and distribution across channels is its own manual job.",
    ],
    steps: [
      { title: "Set the brief", body: "Your strategy, audience and brand rules become the instructions every draft follows." },
      { title: "Generate", body: "Drafts are produced to plan, in your voice, for the channels you use." },
      { title: "Check and approve", body: "Quality checks run first, then your team approves, edits or rejects each piece." },
      { title: "Schedule and distribute", body: "Approved content is scheduled and published. We monitor the workflow and refine it over time." },
    ],
    faqs: [
      { q: "Is anything published without approval?", a: "No. Human approval is built into the Content Engine by default." },
      { q: "Will it sound like us?", a: "It follows brand and context instructions written for your business, and those improve as your team gives feedback." },
      { q: "Which plan does it need?", a: "The Content Engine starts on the Growth plan, which includes human approval steps." },
    ],
  },
  {
    slug: "custom-ai-agents",
    automationId: "custom-ai-agent",
    metaTitle: "Custom AI Agents for Business",
    metaDescription:
      "Custom AI agents designed around a specific business process. We analyse the workflow, design and integrate the agent, then monitor and optimise it.",
    eyebrow: "Custom AI Agent",
    h1: "Custom AI agents built around how your business works.",
    intro:
      "Some processes don't fit an off-the-shelf automation. A Custom AI Agent starts with an analysis of the workflow. We then design the agent, connect it to your systems, apply your business rules and add human approval where it matters.",
    problemTitle: "When a custom agent makes sense",
    problems: [
      "The process is specific to your business and no existing tool covers it.",
      "Work passes through several systems that don't talk to each other.",
      "Decisions follow rules your team knows well but applies by hand every time.",
      "You want AI involved without giving up control of important decisions.",
    ],
    steps: [
      { title: "Analyse the workflow", body: "We map how the process runs today and where an agent can take on the work." },
      { title: "Design the agent", body: "Inputs, decisions, business rules and approval points are agreed before anything is built." },
      { title: "Integrate and test", body: "The agent is connected to your systems and tested against real scenarios." },
      { title: "Monitor and optimise", body: "After launch we monitor results and keep improving the agent." },
    ],
    faqs: [
      { q: "How is a custom agent priced?", a: "It runs on the Growth or Scale plan depending on scope. Setup is quoted after we understand the workflow." },
      { q: "Can it connect to our internal systems?", a: "Usually, yes. Any system with an API or webhooks can be integrated. We confirm this during discovery." },
      { q: "Who stays in control?", a: "You do. Approval steps and business rules decide what the agent can do on its own." },
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function automationFor(service: ServiceContent) {
  return AUTOMATIONS.find((a) => a.id === service.automationId)!;
}

export function servicePath(automationId: Automation["id"]) {
  const service = SERVICES.find((s) => s.automationId === automationId);
  return service ? `/services/${service.slug}` : undefined;
}
