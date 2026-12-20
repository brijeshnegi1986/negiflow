import type { Industry } from "./types";
import { CUSTOM_PRICING } from "../site";

const PRICED = `Each solution is a custom build. ${CUSTOM_PRICING.summary} The exact price is quoted after a discovery call, and plans are month to month.`;

/* Industry landing pages. Each one describes the industry's everyday admin
 * and links to solutions from the catalogue, with an example in that
 * industry's terms. They are a way in, not extra products: every solution
 * named here has its own page in the catalogue. */
export const INDUSTRIES: Industry[] = [
  {
    slug: "trades",
    name: "Trades & home services",
    icon: "bolt",
    summary: "For tradies and service businesses who can't stop a job to answer the phone.",
    metaTitle: "Automation for Tradies and Home Services",
    metaDescription:
      "Automations for tradies and home service businesses: text back missed calls, draft quotes from your rates, book jobs and chase unpaid invoices.",
    h1: "Win more jobs without being glued to your phone.",
    intro:
      "You're on the tools most of the day, so calls go to voicemail, quotes get written at night and invoices sit unpaid. NegiFlow builds automations that handle the admin around the job, and you approve anything that goes to a customer.",
    headaches: [
      "A new customer rings while you're up a ladder, then calls someone else.",
      "Quotes get written after dinner, days after the enquiry came in.",
      "Fitting new jobs around existing bookings takes a string of texts.",
      "Chasing unpaid invoices is awkward and easy to put off.",
    ],
    solutions: [
      {
        slug: "missed-call-text-back",
        example:
          "Captures job enquiries from calls, texts and web forms, and texts missed callers back within seconds.",
      },
      {
        slug: "quotes-proposals",
        example:
          "Drafts quotes from the job details and your own rates, ready for you to check before the customer sees them.",
      },
      {
        slug: "bookings-reminders",
        example: "Books new jobs around your existing work and reminds customers before you arrive.",
      },
      {
        slug: "payment-reminders",
        example: "Follows up unpaid invoices with polite reminders you've approved, and stops once the customer pays.",
      },
      {
        slug: "reviews-reputation",
        example: "Shows what customers keep saying about your work, so you can fix what comes up again and again.",
      },
    ],
    faqs: [
      {
        q: "Do I need new software?",
        a: "Usually not. We connect to the phone, calendar and accounting tools you already use where they allow it, and agree the setup during discovery.",
      },
      {
        q: "Will my customers know it's automated?",
        a: "Messages are written in your words, and you approve the wording before anything goes live.",
      },
      { q: "How is it priced?", a: PRICED },
    ],
  },
  {
    slug: "clinics",
    name: "Health & wellness clinics",
    icon: "calendar",
    summary: "For clinics and practices handling bookings, changes and admin outside appointments.",
    metaTitle: "Automation for Health and Wellness Clinics",
    metaDescription:
      "Automations for clinics and practices: booking requests, changes and reminders, inbox replies and website answers, with your team approving what goes out.",
    h1: "Less admin between appointments.",
    intro:
      "Booking requests come in by phone, email and web form, clients reschedule at the last minute, and the inbox fills up after hours. NegiFlow builds automations around how your practice already runs, and your team stays in charge of anything clinical or sensitive.",
    headaches: [
      "Booking requests arrive by phone, email and web form, and each one is handled by hand.",
      "Late cancellations leave gaps that nobody has time to fill.",
      "The inbox fills with the same admin questions every day.",
      "Reminders depend on someone remembering to send them.",
    ],
    solutions: [
      {
        slug: "bookings-reminders",
        example:
          "Turns booking requests from email, web forms and chat into confirmed appointments, and handles changes and reminders.",
      },
      {
        slug: "inbox-assistant",
        example: "Sorts incoming email, pulls out the details and drafts replies in your tone for your team to check.",
      },
      {
        slug: "website-chatbot",
        example: "Answers common questions about services, hours and fees from your own website content, day or night.",
      },
      { slug: "client-onboarding", example: "Sends intake forms and welcome details as soon as a new client books." },
      {
        slug: "feedback-check-ins",
        example: "Sends the thank-you and check-in messages after an appointment, in your voice.",
      },
    ],
    faqs: [
      {
        q: "What about client privacy?",
        a: "Each workflow is designed to use only the details it needs. We agree with you what it can access and where data is stored before anything is built.",
      },
      {
        q: "Does it work with my booking system?",
        a: "Often, if your booking system offers a way to connect. We check this during discovery.",
      },
      { q: "How is it priced?", a: PRICED },
    ],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    icon: "globe",
    summary: "For agencies and property managers juggling enquiries, inspections and applications.",
    metaTitle: "Automation for Real Estate Agencies",
    metaDescription:
      "Automations for real estate agencies and property managers: enquiry handling, buyer follow-up, inspection reminders, applications and listing drafts.",
    h1: "Answer every enquiry. Follow up every buyer.",
    intro:
      "A new listing brings a rush of enquiries, inspections need confirming and applications arrive half finished. NegiFlow builds automations that keep it all moving, and agents approve what goes to buyers and tenants.",
    headaches: [
      "Enquiries arrive from listing sites, the website and the inbox all at once.",
      "Follow-ups after inspections slip when the week gets busy.",
      "Buyers and tenants miss inspections without a reminder.",
      "Rental applications arrive incomplete and need chasing.",
    ],
    solutions: [
      {
        slug: "lead-capture",
        example:
          "Brings enquiries from listing emails, website forms and your inbox into one place and answers each one.",
      },
      {
        slug: "lead-follow-up",
        example: "Drafts a follow-up for every buyer after an inspection or enquiry, sent once the agent approves it.",
      },
      {
        slug: "bookings-reminders",
        example: "Reminds booked buyers and tenants before each inspection and tells the agent about any changes.",
      },
      {
        slug: "document-data-entry",
        example: "Checks rental applications are complete and sets them out for the property manager to decide on.",
      },
      {
        slug: "blog-seo-content",
        example: "Turns the agent's notes on a property into a draft listing description to check before it goes live.",
      },
    ],
    faqs: [
      {
        q: "Does it work with our CRM?",
        a: "Where your CRM offers a way to connect, yes. We confirm this during discovery.",
      },
      {
        q: "Who decides on applications?",
        a: "Your property manager. The workflow checks applications are complete and sets them out; it doesn't make the decision.",
      },
      { q: "How is it priced?", a: PRICED },
    ],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    icon: "chart",
    summary: "For online stores handling orders, carts and customer questions every day.",
    metaTitle: "Automation for Ecommerce Stores",
    metaDescription:
      "Automations for online stores: order updates, cart reminders, product description drafts, customer support answers and post-purchase emails.",
    h1: "Fewer “where's my order?” emails.",
    intro:
      "Orders, returns and product questions don't stop when you do. NegiFlow builds automations that keep customers informed and answer the routine questions from your store's own records, with your team checking anything that needs a person.",
    headaches: [
      "Customers email to ask where their order is.",
      "Shoppers leave items in their cart and never come back.",
      "Writing product descriptions eats into time for everything else.",
      "There's no follow-up after an order, so repeat sales are left to chance.",
    ],
    solutions: [
      {
        slug: "order-delivery-updates",
        example:
          "Order updates for your customers and alerts for your team, sent from what your store already records.",
      },
      {
        slug: "lead-follow-up",
        example: "Reminds shoppers who left items in their cart, sent only to people who agreed to hear from you.",
      },
      {
        slug: "blog-seo-content",
        example:
          "Drafts product descriptions from the details you supply, checked by your team before they're published.",
      },
      {
        slug: "website-chatbot",
        example:
          "Answers order status and returns questions from your store's records, and hands harder ones to a person.",
      },
      {
        slug: "feedback-check-ins",
        example:
          "Sends emails after an order, such as care tips and reorder reminders, to customers who agreed to hear from you.",
      },
    ],
    faqs: [
      {
        q: "Which store platforms does it work with?",
        a: "Shopify and WooCommerce both offer ways to connect. We confirm your setup during discovery.",
      },
      {
        q: "Will it email people who haven't agreed to it?",
        a: "No. Marketing emails only go to customers who have agreed to hear from you.",
      },
      { q: "How is it priced?", a: PRICED },
    ],
  },
  {
    slug: "agencies",
    name: "Agencies & consultants",
    icon: "layout",
    summary: "For agencies and consultants running onboarding, reporting and proposals for several clients.",
    metaTitle: "Automation for Agencies and Consultants",
    metaDescription:
      "Automations for agencies and consultants: client onboarding, reporting, proposal drafts, social posts and meeting follow-ups, with your team approving.",
    h1: "More time on client work, less on the admin around it.",
    intro:
      "Every new client means the same onboarding, every month the same reports, every pitch another proposal. NegiFlow builds automations that handle the repeat work, and your team checks everything before a client sees it.",
    headaches: [
      "Onboarding a new client is the same emails and setup every time.",
      "Monthly reports take hours of copying figures between tools.",
      "Proposals start from a blank page.",
      "Actions from client meetings get lost between calls.",
    ],
    solutions: [
      {
        slug: "client-onboarding",
        example:
          "The same start for every new client: welcome email, access requests, kickoff booking and internal setup.",
      },
      {
        slug: "weekly-business-report",
        example:
          "Client reports filled in from your data sources, with draft commentary for your team to check and finish.",
      },
      {
        slug: "quotes-proposals",
        example:
          "First-draft proposals built from your discovery notes and service descriptions, for your team to refine.",
      },
      {
        slug: "automated-social-post",
        example:
          "Writes social posts in each client's brand voice, a version per channel, and nothing goes out until you approve.",
      },
      {
        slug: "meeting-notes-tasks",
        example: "Turns client meetings into a summary, decisions and action items for your team.",
      },
    ],
    faqs: [
      {
        q: "Do clients see anything before we approve it?",
        a: "No. Drafts come to your team first, and nothing goes to a client until someone approves it.",
      },
      {
        q: "Can it work across several clients?",
        a: "Yes. Workflows are set up per client, so each one keeps its own details, voice and approvals.",
      },
      { q: "How is it priced?", a: `${PRICED} Automated Social Post has its own plans, including a free one.` },
    ],
  },
];
