import { AUTOMATIONS, PLANS, planName, type Automation } from "./offerings";
import type { NodeIconId } from "@/components/ui/workflow-icons";

// Search-facing content for every solution's own page, /services/<slug>.
// The six core automations (Inbox Agent, Booking Agent, ...) keep their
// name, includes and plan in offerings.ts, so the homepage cards and these
// pages can't drift apart. The custom-build solutions below (AI
// Receptionist, Website Chatbot, ...) carry their own name and includes
// here: they aren't on the homepage grid and have no fixed plan - each is
// scoped and quoted after a discovery call. Slugs follow what people
// search for, not the product names - see the OpenSEO keyword research of
// 29 Sep 2026.
export type SolutionCategory = "automation" | "agent" | "bot";

export const CATEGORIES: { id: SolutionCategory; label: string; description: string }[] = [
  {
    id: "automation",
    label: "Automations",
    description: "Workflows that take repeatable admin off your team, from the inbox to invoices.",
  },
  {
    id: "agent",
    label: "AI agents",
    description: "AI agents that reason through multi-step work and act on your behalf, within your rules.",
  },
  {
    id: "bot",
    label: "AI bots",
    description: "Conversational bots that talk to your customers on your website and messaging channels.",
  },
];

export const CUSTOM_BUILD_LABEL = "Custom build, quoted after a discovery call";

type PageContent = {
  slug: string;
  category: SolutionCategory;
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

/** One of the six core automations - details live in offerings.ts. */
type CoreService = PageContent & { automationId: Automation["id"] };

/** A custom-build solution - details live here. */
type CustomSolution = PageContent & {
  automationId?: undefined;
  name: string;
  summary: string;
  includes: string[];
  suitableFor?: string[];
  icon: NodeIconId;
};

export type ServiceContent = CoreService | CustomSolution;

const CORE_SERVICES: CoreService[] = [
  {
    slug: "ai-email-automation",
    automationId: "inbox-agent",
    category: "automation",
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
    category: "automation",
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
      { q: "Is this a phone receptionist?", a: "No. The Booking Agent handles written enquiries, such as email and web forms. For phone calls, see our AI Receptionist, which answers calls and books appointments." },
    ],
  },
  {
    slug: "invoice-automation",
    automationId: "invoice-workflow",
    category: "automation",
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
    category: "automation",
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
    category: "automation",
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
    category: "agent",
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


const CUSTOM_SOLUTIONS: CustomSolution[] = [
  // --- Automations ---
  {
    slug: "lead-follow-up-automation",
    category: "automation",
    name: "Lead Follow-up",
    icon: "bolt",
    summary: "Keeps new leads warm with timely, automatic follow-up until they're ready to talk.",
    includes: [
      "Instant first response",
      "Follow-up sequences",
      "Reply detection",
      "CRM updates",
      "Hand-off to your team",
      "Monitoring",
    ],
    metaTitle: "Automated Lead Follow-up for Small Businesses",
    metaDescription:
      "Automated lead follow-up that replies to new enquiries fast, sends timely reminders and keeps every lead warm until they're ready to talk to your team.",
    eyebrow: "Lead Follow-up",
    h1: "Lead follow-up that happens every time, not when someone remembers.",
    intro:
      "Most leads go cold because nobody follows up in time. NegiFlow builds an automated follow-up workflow that responds to new enquiries quickly, sends the right reminders on a schedule, and stops as soon as the lead replies, so your team can take over the conversation.",
    problemTitle: "Where leads slip away",
    problems: [
      "New enquiries wait hours or days for a first reply.",
      "Follow-up depends on someone remembering to send it.",
      "Leads that don't reply straight away are quietly forgotten.",
      "Nobody can see which leads were contacted, or when.",
    ],
    steps: [
      { title: "Respond", body: "Every new enquiry gets a prompt, personalised first reply." },
      { title: "Follow up", body: "Reminders go out on a schedule you set, with messages written for your business." },
      { title: "Detect replies", body: "The sequence stops when a lead replies, so nobody gets a reminder after they've answered." },
      { title: "Hand over", body: "Engaged leads are passed to your team with the history attached, and your CRM is kept up to date." },
    ],
    faqs: [
      { q: "Which channels can it follow up on?", a: "Usually email, and SMS where it suits your customers. We agree the channels during discovery." },
      { q: "Will it keep messaging someone who has replied?", a: "No. Any reply stops the sequence and the lead goes to your team." },
      { q: "How is it priced?", a: "Lead Follow-up is a custom build. We scope it around your process and quote it after a discovery call." },
    ],
  },

  // --- AI agents ---
  {
    slug: "ai-receptionist",
    category: "agent",
    name: "AI Receptionist",
    icon: "person",
    summary: "Answers calls and messages, takes details and books appointments like a front desk.",
    includes: [
      "Call and message answering",
      "Caller details captured",
      "Approved answers to common questions",
      "Appointment booking within your rules",
      "Transfer or message for your team",
      "Call summaries",
      "Monitoring",
    ],
    suitableFor: ["Clinics and practices", "Trades and home services", "Professional services"],
    metaTitle: "AI Receptionist for Australian Businesses",
    metaDescription:
      "An AI receptionist that answers calls and messages, takes details, answers common questions and books appointments. Custom-built and monitored by NegiFlow.",
    eyebrow: "Receptionist Agent",
    h1: "An AI receptionist that answers when your team can't.",
    intro:
      "NegiFlow builds an AI receptionist around your business. It answers incoming calls and messages, finds out who's getting in touch and why, answers the questions you've approved, and books appointments within your rules. Anything else goes to the right person, with the details already taken.",
    problemTitle: "Why calls get missed",
    problems: [
      "Calls come in while your team is with customers, on site or after hours.",
      "Missed calls become voicemails that don't get returned quickly.",
      "Staff answer the same questions about hours, prices and availability all day.",
      "Booking over the phone means juggling the calendar mid-conversation.",
    ],
    steps: [
      { title: "Answer", body: "Calls and messages are answered promptly, in your business's name and tone." },
      { title: "Understand", body: "The receptionist works out what the caller needs and captures their details." },
      { title: "Act", body: "It answers approved questions and books appointments against your calendar and rules." },
      { title: "Hand over", body: "Anything outside its rules is transferred or passed to your team as a clear summary." },
    ],
    faqs: [
      { q: "Can callers still reach a person?", a: "Yes. You decide when a call is transferred and when the receptionist takes a message for your team." },
      { q: "What will it say to callers?", a: "Only what you approve. It's set up with your business information and rules, and anything outside them goes to your team." },
      { q: "Is this off-the-shelf software?", a: "No. It's built for your business, connected to your calendar and systems, and monitored after launch. Pricing is quoted after a discovery call." },
    ],
  },
  {
    slug: "ai-sales-agent",
    category: "agent",
    name: "Sales Agent",
    icon: "decision",
    summary: "Qualifies leads and moves deals forward on your behalf.",
    includes: [
      "Lead qualification",
      "Answers to early questions",
      "Follow-up",
      "Sales call booking",
      "CRM updates",
      "Human approval",
      "Monitoring",
    ],
    metaTitle: "AI Sales Agent for Lead Qualification",
    metaDescription:
      "An AI sales agent that qualifies new leads, answers early questions, follows up and books sales calls, keeping your CRM up to date. Built around your process.",
    eyebrow: "Sales Agent",
    h1: "An AI sales agent that qualifies leads so your team can close them.",
    intro:
      "Your sales team's time is best spent on the conversations that can close. NegiFlow builds an AI sales agent that works through new leads: it asks your qualifying questions, answers early questions, follows up, and books a call when a lead is ready, keeping your CRM current along the way.",
    problemTitle: "Where sales time goes",
    problems: [
      "Salespeople spend hours on leads that were never a fit.",
      "Good leads wait too long for a first conversation.",
      "Qualifying questions are asked inconsistently, or not at all.",
      "CRM records fall behind what actually happened.",
    ],
    steps: [
      { title: "Engage", body: "New leads are contacted promptly with a message written for your business." },
      { title: "Qualify", body: "The agent asks your qualifying questions and scores the lead against your criteria." },
      { title: "Advance", body: "Qualified leads are offered a sales call; others are nurtured or closed out politely." },
      { title: "Record", body: "Every step is logged in your CRM, and your team approves anything sensitive." },
    ],
    faqs: [
      { q: "Does it replace our salespeople?", a: "No. It handles the early, repetitive work so your team spends its time on qualified conversations." },
      { q: "Can it work with our CRM?", a: "Usually, yes. CRMs such as HubSpot, and others with an API, can be connected. We confirm this during discovery." },
      { q: "How is it priced?", a: "The Sales Agent is a custom build, scoped to your sales process and quoted after a discovery call." },
    ],
  },
  {
    slug: "ai-customer-service-agent",
    category: "agent",
    name: "Customer Support Agent",
    icon: "knowledge",
    summary: "Resolves customer questions and escalates what it can't.",
    includes: [
      "Answers from your knowledge base",
      "Routine request handling",
      "Order and account lookups",
      "Escalation with full context",
      "Tone and policy rules",
      "Monitoring",
    ],
    metaTitle: "AI Customer Service Agent",
    metaDescription:
      "An AI customer service agent that answers questions from your knowledge base, resolves routine requests and escalates the rest to your team with full context.",
    eyebrow: "Customer Support Agent",
    h1: "An AI customer service agent that resolves the routine and escalates the rest.",
    intro:
      "A large share of support requests ask things you've already answered. NegiFlow builds an AI customer service agent that answers from your own knowledge base and policies, handles routine requests, and escalates anything complex or sensitive to your team with the full conversation attached.",
    problemTitle: "Why support queues grow",
    problems: [
      "The same questions arrive every day, and each one needs a reply.",
      "Customers wait in a queue for answers that already exist.",
      "Simple requests pile up in front of the ones that need a person.",
      "Answers vary depending on who replies.",
    ],
    steps: [
      { title: "Learn your business", body: "The agent is set up with your knowledge base, policies and tone." },
      { title: "Answer", body: "Customer questions are answered accurately, using only your approved information." },
      { title: "Resolve", body: "Routine requests are completed where your systems and rules allow." },
      { title: "Escalate", body: "Complex, sensitive or unhappy conversations go to your team with full context." },
    ],
    faqs: [
      { q: "What if it doesn't know the answer?", a: "It escalates to your team instead of guessing. You can review those conversations to fill gaps in the knowledge base." },
      { q: "Which channels can it support?", a: "Email, website chat and messaging channels, depending on where your customers contact you. We agree this during discovery." },
      { q: "How is it priced?", a: "The Customer Support Agent is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "ai-marketing-agent",
    category: "agent",
    name: "Marketing Agent",
    icon: "report",
    summary: "Plans and carries out marketing tasks across your channels.",
    includes: [
      "Campaign planning",
      "Content and email drafts",
      "Scheduling",
      "Performance reporting",
      "Brand rules",
      "Human approval",
      "Monitoring",
    ],
    metaTitle: "AI Marketing Agent for Small Businesses",
    metaDescription:
      "An AI marketing agent that plans campaigns, drafts content and emails, schedules posts and reports on results, with your team approving what goes out.",
    eyebrow: "Marketing Agent",
    h1: "An AI marketing agent that keeps your marketing moving.",
    intro:
      "Small teams rarely have time to plan, create, publish and review marketing consistently. NegiFlow builds an AI marketing agent that plans campaigns from your goals, drafts the content and emails, schedules approved work across your channels, and reports on what's working.",
    problemTitle: "Why marketing stalls",
    problems: [
      "Marketing gets pushed aside whenever the business is busy.",
      "Campaigns start without a plan and stop without a review.",
      "Content, email and social are handled separately, if at all.",
      "Nobody has time to look at results and adjust.",
    ],
    steps: [
      { title: "Plan", body: "The agent turns your goals and calendar into a campaign plan for your team to approve." },
      { title: "Create", body: "Content and email drafts are written to your brand rules." },
      { title: "Publish", body: "Approved work is scheduled across the channels you use." },
      { title: "Report", body: "Results are summarised regularly, with suggestions for what to try next." },
    ],
    faqs: [
      { q: "How is this different from the Content Engine?", a: "The Content Engine produces approved content. The Marketing Agent also plans campaigns, coordinates channels and reports on results." },
      { q: "Is anything published without approval?", a: "No. Your team approves every piece before it goes out." },
      { q: "How is it priced?", a: "The Marketing Agent is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "ai-research-agent",
    category: "agent",
    name: "Research Agent",
    icon: "search",
    summary: "Gathers and summarises research for your business decisions.",
    includes: [
      "Market and competitor research",
      "Source gathering",
      "Sourced summaries",
      "Recurring research briefs",
      "Alerts on changes",
      "Monitoring",
    ],
    metaTitle: "AI Research Agent for Market Research",
    metaDescription:
      "An AI research agent that gathers information on your market, competitors and chosen topics, and turns it into clear, sourced summaries for your decisions.",
    eyebrow: "Research Agent",
    h1: "An AI research agent that does the digging before you decide.",
    intro:
      "Good decisions need research, and research takes hours. NegiFlow builds an AI research agent that gathers information on your market, competitors and the topics you care about, then turns it into clear summaries with sources, on demand or on a regular schedule.",
    problemTitle: "Why research gets skipped",
    problems: [
      "Researching a market or competitor takes hours nobody has.",
      "Findings end up scattered across tabs, notes and inboxes.",
      "Changes in the market are noticed late.",
      "Summaries lack sources, so they're hard to trust.",
    ],
    steps: [
      { title: "Brief", body: "You set the questions, topics, competitors and sources that matter." },
      { title: "Gather", body: "The agent collects relevant information from the sources you allow." },
      { title: "Summarise", body: "Findings become a clear brief, with a source for every claim." },
      { title: "Repeat", body: "Research can run on a schedule, with alerts when something important changes." },
    ],
    faqs: [
      { q: "Can I check where the information came from?", a: "Yes. Every summary links to its sources, so your team can verify anything before acting on it." },
      { q: "Can it run regularly?", a: "Yes. Briefs can be produced weekly or monthly, or whenever you ask." },
      { q: "How is it priced?", a: "The Research Agent is a custom build, quoted after a discovery call." },
    ],
  },

  // --- AI bots ---
  {
    slug: "ai-website-chatbot",
    category: "bot",
    name: "Website Chatbot",
    icon: "globe",
    summary: "Answers visitor questions on your website instantly.",
    includes: [
      "Answers from your website and documents",
      "Enquiry capture",
      "Hand-off to your team",
      "Brand tone and rules",
      "Conversation reports",
      "Monitoring",
    ],
    metaTitle: "AI Chatbot for Your Website",
    metaDescription:
      "An AI chatbot for your website that answers visitor questions from your own content, captures enquiries and hands conversations to your team when needed.",
    eyebrow: "Website Chatbot",
    h1: "An AI website chatbot that answers visitors while they're still on the page.",
    intro:
      "Visitors with an unanswered question often leave. NegiFlow builds an AI chatbot for your website that answers from your own pages and documents, captures enquiries with the details your team needs, and hands the conversation to a person when that's the better option.",
    problemTitle: "Why visitors leave without asking",
    problems: [
      "Answers are buried across several pages of your website.",
      "Contact forms feel slow when someone just has a quick question.",
      "Enquiries outside business hours wait until the next day.",
      "Generic chat widgets give vague or wrong answers.",
    ],
    steps: [
      { title: "Learn your content", body: "The chatbot is set up with your website, documents and approved answers." },
      { title: "Answer", body: "Visitors get accurate answers in your tone, any time of day." },
      { title: "Capture", body: "Enquiries are collected with the details your team needs." },
      { title: "Hand off", body: "Conversations that need a person are passed to your team." },
    ],
    faqs: [
      { q: "Will it make things up?", a: "It answers from your approved content only. When it doesn't know, it says so and offers to connect the visitor with your team." },
      { q: "Does it work on any website?", a: "It can be added to most websites with a small snippet. We confirm this for your platform during discovery." },
      { q: "How is it priced?", a: "The Website Chatbot is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "whatsapp-chatbot",
    category: "bot",
    name: "WhatsApp Bot",
    icon: "chat",
    summary: "Talks to your customers directly over WhatsApp.",
    includes: [
      "WhatsApp Business setup",
      "Answers to common questions",
      "Enquiry and booking capture",
      "Hand-off to your team",
      "Message templates",
      "Monitoring",
    ],
    metaTitle: "WhatsApp Chatbot for Business",
    metaDescription:
      "A WhatsApp chatbot for your business that answers customer questions, captures enquiries and bookings, and hands conversations to your team when needed.",
    eyebrow: "WhatsApp Bot",
    h1: "A WhatsApp chatbot that replies to customers where they already message.",
    intro:
      "Many customers would rather send a WhatsApp message than call or email. NegiFlow builds a WhatsApp chatbot on your business account that answers common questions, captures enquiries and bookings, and passes conversations to your team when a person is needed.",
    problemTitle: "Why WhatsApp messages pile up",
    problems: [
      "Messages arrive all day, and each one needs a reply.",
      "Customers expect a quick answer on WhatsApp, not a next-day reply.",
      "The same questions are answered by hand again and again.",
      "Enquiries sit in a phone instead of reaching your systems.",
    ],
    steps: [
      { title: "Connect", body: "The bot is set up on your WhatsApp Business account." },
      { title: "Reply", body: "Customers get prompt answers to common questions in your tone." },
      { title: "Capture", body: "Enquiries and booking requests are collected and sent to your systems." },
      { title: "Hand off", body: "Conversations that need a person are passed to your team." },
    ],
    faqs: [
      { q: "Do I need a WhatsApp Business account?", a: "Yes. We help you set up the business account and messaging access as part of the build." },
      { q: "Can my team still reply themselves?", a: "Yes. Your team can take over any conversation, and the bot hands over whenever its rules say to." },
      { q: "How is it priced?", a: "The WhatsApp Bot is a custom build, quoted after a discovery call. WhatsApp's own messaging charges may also apply." },
    ],
  },
  {
    slug: "booking-chatbot",
    category: "bot",
    name: "Booking Bot",
    icon: "calendar",
    summary: "Lets customers book appointments themselves in a chat.",
    includes: [
      "Availability checks",
      "Booking, rescheduling and cancelling",
      "Calendar integration",
      "Confirmations and reminders",
      "Exception handling",
      "Monitoring",
    ],
    suitableFor: ["Service businesses", "Appointment-based businesses", "Hire and rental businesses"],
    metaTitle: "Appointment Booking Chatbot",
    metaDescription:
      "An appointment booking chatbot that lets customers check availability and book, reschedule or cancel in a chat, on your website or messaging channels.",
    eyebrow: "Booking Bot",
    h1: "A booking chatbot that lets customers book in a single conversation.",
    intro:
      "Customers want to book without waiting for a reply. NegiFlow builds a booking chatbot for your website or messaging channels that checks your real availability, books, reschedules and cancels appointments, and sends confirmations, all within your business rules.",
    problemTitle: "Why booking takes too long",
    problems: [
      "Customers wait for a reply just to find a time.",
      "Reschedules and cancellations take staff time.",
      "Booking forms don't show real availability.",
      "Bookings made outside hours wait until the next day.",
    ],
    steps: [
      { title: "Chat", body: "The customer says what they want to book, in their own words." },
      { title: "Check", body: "The bot checks your calendar and rules and offers suitable times." },
      { title: "Book", body: "The appointment is booked, rescheduled or cancelled, and confirmed." },
      { title: "Escalate", body: "Anything unusual is passed to your team with the details." },
    ],
    faqs: [
      { q: "How is this different from the Booking Agent?", a: "The Booking Agent handles booking requests that arrive by email and web forms. The Booking Bot lets customers book themselves in a live chat." },
      { q: "Does it work with our calendar?", a: "Google Calendar is supported. Other calendar and booking systems can be connected if they provide an API." },
      { q: "How is it priced?", a: "The Booking Bot is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "lead-capture-chatbot",
    category: "bot",
    name: "Lead Capture Bot",
    icon: "database",
    summary: "Captures and qualifies leads from your website and channels.",
    includes: [
      "Conversational lead capture",
      "Qualifying questions",
      "Lead routing",
      "CRM or inbox delivery",
      "Follow-up triggers",
      "Monitoring",
    ],
    metaTitle: "Lead Capture Chatbot",
    metaDescription:
      "A lead capture chatbot that turns website and social visitors into qualified enquiries, asks your questions and sends complete leads to your CRM or inbox.",
    eyebrow: "Lead Capture Bot",
    h1: "A lead capture chatbot that turns visitors into qualified enquiries.",
    intro:
      "A static contact form collects a name and a message. NegiFlow builds a lead capture chatbot that has a short conversation instead: it asks your qualifying questions, collects complete contact details, and sends a ready-to-action lead to your CRM or inbox.",
    problemTitle: "Why leads arrive incomplete",
    problems: [
      "Contact forms collect too little to act on.",
      "Visitors leave rather than fill in a long form.",
      "Your team has to chase every lead for the basics.",
      "Unqualified enquiries take as much time as good ones.",
    ],
    steps: [
      { title: "Start a conversation", body: "Visitors are greeted with a short, friendly chat instead of a form." },
      { title: "Qualify", body: "The bot asks your questions and records the answers." },
      { title: "Deliver", body: "Complete leads go to your CRM or inbox, routed to the right person." },
      { title: "Follow up", body: "New leads can trigger your follow-up workflow straight away." },
    ],
    faqs: [
      { q: "Where can it run?", a: "On your website, and on social or messaging channels that support chat. We agree this during discovery." },
      { q: "Can it send leads to our CRM?", a: "Yes. CRMs with an API, such as HubSpot, can receive leads directly. Leads can also go to email." },
      { q: "How is it priced?", a: "The Lead Capture Bot is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "faq-chatbot",
    category: "bot",
    name: "FAQ Bot",
    icon: "question",
    summary: "Answers frequently asked questions automatically, any time of day.",
    includes: [
      "Approved answer library",
      "Instant answers",
      "Website and messaging channels",
      "Unanswered question log",
      "Hand-off to your team",
      "Monitoring",
    ],
    metaTitle: "FAQ Chatbot for Customer Questions",
    metaDescription:
      "An FAQ chatbot that answers your customers' most common questions instantly, day or night, using answers you approve, and passes the rest to your team.",
    eyebrow: "FAQ Bot",
    h1: "An FAQ chatbot that answers the same questions, so your team doesn't have to.",
    intro:
      "Opening hours, prices, locations, policies: the same questions come in every day. NegiFlow builds an FAQ chatbot that answers them instantly from a library of answers you approve, logs anything it can't answer, and passes those questions to your team.",
    problemTitle: "Why common questions cost time",
    problems: [
      "Staff answer the same handful of questions many times a day.",
      "Customers wait for answers that never change.",
      "An FAQ page exists, but customers ask anyway.",
      "Nobody knows which questions are asked most.",
    ],
    steps: [
      { title: "Build the answers", body: "We turn your common questions into a library of approved answers." },
      { title: "Answer", body: "Customers get instant answers on your website or messaging channels." },
      { title: "Log", body: "Questions without an approved answer are logged for your team." },
      { title: "Improve", body: "New answers are added over time, based on what customers actually ask." },
    ],
    faqs: [
      { q: "How is this different from the Website Chatbot?", a: "The FAQ Bot only gives answers you've approved, word for word where needed. The Website Chatbot holds broader conversations and captures enquiries." },
      { q: "Can we update the answers?", a: "Yes. Answers can be added or changed at any time as your business changes." },
      { q: "How is it priced?", a: "The FAQ Bot is a custom build, quoted after a discovery call." },
    ],
  },
];

export const SERVICES: ServiceContent[] = [...CORE_SERVICES, ...CUSTOM_SOLUTIONS];

/** What every page, card and list needs to show a solution, whether it's a
 *  core automation (details from offerings.ts) or a custom build. */
export type SolutionInfo = {
  name: string;
  summary: string;
  includes: string[];
  suitableFor?: string[];
  icon: NodeIconId;
  cta: string;
  planLabel: string;
  customBuild: boolean;
};

export function serviceInfo(service: ServiceContent): SolutionInfo {
  if (service.automationId === undefined) {
    return {
      name: service.name,
      summary: service.summary,
      includes: service.includes,
      suitableFor: service.suitableFor,
      icon: service.icon,
      cta: "Discuss Your Build",
      planLabel: CUSTOM_BUILD_LABEL,
      customBuild: true,
    };
  }
  const a = AUTOMATIONS.find((x) => x.id === service.automationId)!;
  return {
    name: a.name,
    summary: a.summary,
    includes: a.includes,
    suitableFor: a.suitableFor,
    icon: a.icon,
    cta: a.cta,
    planLabel: a.planNote ?? `${planName(a.plan)} plan and above`,
    customBuild: false,
  };
}

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function servicesInCategory(category: SolutionCategory) {
  return SERVICES.filter((s) => s.category === category);
}

export function servicePath(automationId: Automation["id"]) {
  const service = SERVICES.find((s) => s.automationId === automationId);
  return service ? `/services/${service.slug}` : undefined;
}

/** Options for the discovery form's "interested in" field. */
export const INTEREST_OPTIONS = [
  ...SERVICES.map((s) => serviceInfo(s).name),
  ...PLANS.map((p) => `${p.name} plan`),
];
