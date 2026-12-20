import type { Product } from "./types";

// Look after customers: bookings, answers and check-ins that happen on time.
// All are custom builds except Automated Social Post, which is a live
// product with its own page. Content was carried over from the earlier
// catalogue; see legacy-redirects.ts for where each old page now points.
export const LOOK_AFTER_CUSTOMERS_PRODUCTS: Product[] = [
  {
    slug: "bookings-reminders",
    name: "Bookings & Reminders",
    category: "look-after-customers",
    status: "custom-build",
    icon: "schedule",
    summary: "Turns booking requests from email, web forms and chat into confirmed appointments in your calendar.",
    metaTitle: "Appointment Booking Automation and Chatbot",
    metaDescription:
      "Automate bookings from email, web forms and chat. Availability is checked, calendars updated, confirmations sent and exceptions passed to your team.",
    description:
      "NegiFlow builds a booking workflow that turns enquiries into confirmed appointments. It reads requests that arrive by email or web form, and can also let customers book in a chat on your website or messaging channels. It checks your real availability and rules, asks for anything missing, then books, reschedules or cancels and sends the confirmation. Unusual requests go to your team with the details already gathered.",
    problems: [
      "Booking requests arrive by email, web form and message, each missing different details.",
      "Staff check the calendar by hand before they can reply, so customers wait just to find a time.",
      "Reschedules, cancellations and special requirements take staff time and are easy to lose track of.",
      "Requests made outside hours wait until the next day, and some customers book elsewhere.",
    ],
    features: [
      "Requests from email, forms and chat",
      "Availability checks against your calendar",
      "Booking, rescheduling and cancelling",
      "Confirmations and reminders",
      "Exception handling",
      "Monitoring after launch",
    ],
    benefits: [
      "Customers can book without waiting for someone to reply.",
      "Every booking is checked against your calendar and rules before it's confirmed.",
      "Your team only steps in for requests that fall outside your rules.",
      "Missing details are collected before the appointment.",
    ],
    workflow: [
      {
        title: "Read",
        body: "The request is read and the booking details are pulled out, whether it came by email, form or chat.",
      },
      { title: "Check", body: "Your calendar and business rules are checked before any time is offered." },
      { title: "Fill gaps", body: "Anything missing is asked for, so the booking can be completed." },
      { title: "Confirm", body: "Straightforward bookings are confirmed, and exceptions go to your team to decide." },
    ],
    integrations: ["Google Calendar", "Outlook", "Gmail", "Website forms", "WhatsApp"],
    faqs: [
      {
        q: "Does it work with our calendar?",
        a: "Google Calendar is supported. Other calendar and booking systems can be connected if they provide an API.",
      },
      {
        q: "Is this a phone receptionist?",
        a: "No. It handles written requests by email, web form and chat. For phone calls, see Customer Communication Assistant, which answers calls and can book appointments within your rules.",
      },
      { q: "How is it priced?", a: "Bookings & Reminders is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "website-chatbot",
    name: "Website Chatbot",
    category: "look-after-customers",
    status: "custom-build",
    icon: "globe",
    summary: "Answers visitor questions on your website from your own content, day or night.",
    metaTitle: "AI Chatbot for Your Website and FAQs",
    metaDescription:
      "An AI chatbot for your website that answers common questions from content you approve, captures enquiries and hands conversations to your team when needed.",
    description:
      "Visitors with an unanswered question often leave, and your team answers the same handful of questions every day. NegiFlow builds an AI chatbot for your website that answers from your own pages, documents and a library of answers you approve. It captures enquiries with the details your team needs, logs the questions it can't answer and hands the conversation to a person when that's the better option.",
    problems: [
      "Answers are buried across several pages of your website.",
      "Staff answer the same questions about hours, prices, locations and policies many times a day.",
      "Enquiries outside business hours wait until the next day.",
      "Generic chat widgets give vague or wrong answers.",
    ],
    features: [
      "Answers from your website and documents",
      "Approved answer library",
      "Enquiry capture",
      "Unanswered question log",
      "Hand-off to your team",
      "Conversation reports",
    ],
    benefits: [
      "Visitors get an answer while they're still on the page, including after hours.",
      "Fewer of the same questions end up in your team's inbox.",
      "You can see which questions people ask most and which still need an answer.",
      "Enquiries arrive with the details your team needs to follow up.",
    ],
    workflow: [
      { title: "Learn", body: "We set the chatbot up with your website, documents and approved answers." },
      { title: "Answer", body: "Visitors get answers from your approved content, in your tone, at any time of day." },
      { title: "Capture", body: "Enquiries are collected with the details your team needs." },
      {
        title: "Hand off",
        body: "Conversations that need a person go to your team, and unanswered questions are logged for review.",
      },
    ],
    integrations: ["Website forms", "Gmail", "Your CRM", "Slack"],
    faqs: [
      {
        q: "Will it make things up?",
        a: "It answers from your approved content only. When it doesn't know, it says so and offers to connect the visitor with your team.",
      },
      {
        q: "Does it work on any website?",
        a: "It can be added to most websites with a small snippet. We confirm this for your platform during discovery.",
      },
      { q: "How is it priced?", a: "Website Chatbot is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "client-onboarding",
    name: "Client Onboarding",
    category: "look-after-customers",
    status: "custom-build",
    icon: "check",
    summary: "Sends the forms, welcome email and kickoff booking as soon as a new customer signs or pays.",
    metaTitle: "Customer and Client Onboarding Automation",
    metaDescription:
      "Onboarding automation that sends intake forms, a welcome email and a kickoff booking as soon as a new customer signs, then chases anything missing.",
    description:
      "Onboarding usually means the same emails, forms and folders for every new customer, done by hand. NegiFlow builds a workflow that starts as soon as someone signs or pays. They get a welcome, an intake form and a link to book the kickoff, and you get the details you need from them without relying on memory.",
    problems: [
      "The same welcome emails and forms are sent by hand for every new customer.",
      "Missing details hold up the first piece of work.",
      "Kickoff calls take a string of emails to schedule.",
      "Each customer's start looks a little different.",
    ],
    features: [
      "Intake forms",
      "Welcome emails",
      "Shared folder setup",
      "Kickoff booking",
      "Reminders for missing details",
      "Monitoring after launch",
    ],
    benefits: [
      "Every new customer gets the same start, however busy the week is.",
      "The first piece of work isn't held up waiting on missing details.",
      "Kickoff calls get booked without a string of emails.",
      "You approve every template, so each message sounds like your business.",
    ],
    workflow: [
      { title: "Trigger", body: "A signed agreement or first payment starts the workflow." },
      { title: "Welcome", body: "The customer gets a welcome email, an intake form and a link to book the kickoff." },
      { title: "Set up", body: "Folders and records are created in the tools you already use." },
      {
        title: "Chase",
        body: "Friendly reminders go out for anything still missing, and you're told when it's all in.",
      },
    ],
    integrations: ["Gmail", "Google Calendar", "Google Drive", "Stripe"],
    faqs: [
      {
        q: "Which tools does it work with?",
        a: "Usually your email, calendar, file storage and payment or contract tools. We confirm the list during discovery.",
      },
      {
        q: "Can I review emails before they go out?",
        a: "Yes. You approve every template, and we can add an approval step for anything you want to check first.",
      },
      { q: "How is it priced?", a: "Client Onboarding is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "feedback-check-ins",
    name: "Feedback & Check-ins",
    category: "look-after-customers",
    status: "custom-build",
    icon: "envelope",
    summary: "Sends the thank-you, check-in and next-service messages after a job or purchase, in your voice.",
    metaTitle: "Feedback & Check-ins After a Job or Sale",
    metaDescription:
      "Automated customer follow-ups after a job or purchase: thank-you notes, check-ins, care tips and service reminders, written in your voice and approved by you.",
    description:
      "Once the job's done, the follow-up is usually the first thing to slip. NegiFlow builds a workflow that sends the right message at the right point after each job or purchase: a thank-you, a check-in a few days later, care or usage tips, and a reminder when the next service is due. You approve the templates, and any reply from a customer goes straight to your team.",
    problems: [
      "Thank-you and check-in messages depend on someone remembering to send them.",
      "A small problem after the job goes unmentioned because nobody asked, and it grows.",
      "Service and maintenance reminders live in people's heads and on sticky notes.",
      "The follow-ups that do go out are written differently every time.",
    ],
    features: [
      "Thank-you messages",
      "Timed check-ins",
      "Care and usage tips",
      "Next-service reminders",
      "Customer replies routed to your team",
      "Templates you approve",
    ],
    benefits: [
      "Each customer gets the same thank-you and check-in after every job.",
      "Small problems come to light while they're still easy to fix.",
      "Customers are reminded when the next service is due, so repeat work isn't left to chance.",
      "Messages sound like your business because you've approved every template.",
    ],
    workflow: [
      { title: "Trigger", body: "A completed job or a paid invoice starts the sequence." },
      { title: "Thank", body: "The customer gets a thank-you message from your business." },
      { title: "Check in", body: "A short check-in asks how things are going, and any reply goes to your team." },
      { title: "Remind", body: "When the next service is due, the customer gets a reminder with a link to book." },
    ],
    integrations: ["Gmail", "Your CRM", "Xero", "QuickBooks", "Shopify"],
    faqs: [
      {
        q: "How is this different from lead follow-up?",
        a: "Lead follow-up chases people who haven't bought yet. Feedback & Check-ins looks after people who already have, once the job or sale is done.",
      },
      {
        q: "Can I change when messages go out?",
        a: "Yes. You choose the timing, and we can set it differently for each type of job or product.",
      },
      { q: "How is it priced?", a: "Feedback & Check-ins is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "order-delivery-updates",
    name: "Order & Delivery Updates",
    category: "look-after-customers",
    status: "custom-build",
    icon: "bolt",
    summary: "Order updates for your customers and alerts for your team, sent from what your store already records.",
    metaTitle: "Order Notification Automation for Online Stores",
    metaDescription:
      "NegiFlow builds order notifications for your store: confirmations, shipping and delay updates for customers, and alerts for your team. You approve the wording.",
    description:
      "NegiFlow builds an order notification flow around your store. When an order is placed, shipped or held up, the customer gets a message and, where it matters, so does your team. You approve every message template before it's switched on, and anything unusual, like a delay notice, waits for a person to check it.",
    problems: [
      "Customers email to ask where their order is because the store's default emails don't say enough.",
      "Someone on the team copies tracking numbers into emails by hand.",
      "Delays only get mentioned once a customer complains.",
      "New orders, failed payments and large orders all land in the same inbox with no priority.",
    ],
    features: [
      "Order confirmation and shipping messages",
      "Tracking details included when your store has them",
      "Delay notices drafted for a person to approve",
      "Team alerts for large, failed or stuck orders",
      "Templates written in your store's voice",
    ],
    benefits: [
      "Customers know where their order is without having to ask.",
      "Your team hears about a failed payment or stuck order while there's still time to fix it.",
      "Every message uses wording you've already approved.",
    ],
    workflow: [
      {
        title: "Order placed",
        body: "Your store records a new order and the customer gets a confirmation from your approved template.",
      },
      {
        title: "Team alerted",
        body: "Large orders and failed payments are posted to your team's channel or inbox so someone can act.",
      },
      {
        title: "Order shipped",
        body: "When the order is marked as shipped, the customer is sent the tracking details.",
      },
      {
        title: "Delay flagged",
        body: "If an order is held up, a delay notice is drafted and waits for someone on your team to approve it.",
      },
    ],
    integrations: ["Shopify", "WooCommerce", "Gmail", "Slack"],
    faqs: [
      {
        q: "Does it replace my store's built-in emails?",
        a: "It can, or it can sit alongside them. We look at what your store already sends during discovery and only add what's missing.",
      },
      {
        q: "Which stores does it work with?",
        a: "We usually connect to Shopify or WooCommerce. If your store runs on something else, we check whether it has an API we can use before quoting.",
      },
      {
        q: "How is it priced?",
        a: "Order & Delivery Updates is a custom build, quoted after a discovery call.",
      },
    ],
  },
];
