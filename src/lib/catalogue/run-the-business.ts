import type { Product } from "./types";

// Run the business: take the routine admin off your desk.
// All are custom builds except Automated Social Post, which is a live
// product with its own page. Content was carried over from the earlier
// catalogue; see legacy-redirects.ts for where each old page now points.
export const RUN_THE_BUSINESS_PRODUCTS: Product[] = [
  {
    slug: "inbox-assistant",
    name: "Inbox Assistant",
    category: "run-the-business",
    status: "custom-build",
    icon: "envelope",
    summary: "Sorts incoming email, pulls out the details and drafts replies in your tone for your team to check.",
    metaTitle: "Inbox Assistant for Business Inboxes",
    metaDescription:
      "An AI email assistant set up for your business. Enquiries are sorted, details extracted, and replies drafted and routed. Built and monitored by NegiFlow.",
    description:
      "NegiFlow sets up an email assistant that reads incoming enquiries, pulls out the details that matter, drafts a reply and sends each email to the right place. Your team reviews what needs a person and skips the copy-and-paste. It works alongside your existing inbox, so nobody has to change how they use email.",
    problems: [
      "Every enquiry is read, sorted and forwarded by hand before anyone can act on it.",
      "The same details are copied from emails into spreadsheets, CRMs and job systems.",
      "Common questions get written replies from scratch, many times a week.",
      "Urgent messages sit behind routine ones until someone gets to them.",
    ],
    features: [
      "Emails sorted by type",
      "Details passed to the systems you use",
      "Replies drafted in your tone",
      "Routing to the right person or workflow",
      "Approval for anything sensitive",
      "Monthly monitoring and refinement",
    ],
    benefits: [
      "Urgent messages are picked out from routine ones as they arrive.",
      "Enquiry details reach your spreadsheet or CRM without anyone retyping them.",
      "Common questions already have a drafted reply waiting when someone opens them.",
      "Your team keeps working in the inbox it already uses.",
    ],
    workflow: [
      {
        title: "Classify",
        body: "Each incoming email is sorted by type, such as a new enquiry, a quote request, a support issue or an invoice.",
      },
      {
        title: "Extract",
        body: "Names, dates, job details and other fields are pulled out and passed to the systems you already use.",
      },
      {
        title: "Draft",
        body: "A reply is drafted in your tone and the email is routed to the right person or workflow.",
      },
      {
        title: "Approve",
        body: "Your team approves anything sensitive, and we monitor the workflow and refine it each month.",
      },
    ],
    integrations: ["Gmail", "Outlook", "Google Sheets", "Your CRM", "Slack"],
    faqs: [
      {
        q: "Does it send emails without anyone checking?",
        a: "Only where you decide it should. Replies can be held as drafts for approval, and sensitive categories can always go to a person.",
      },
      {
        q: "Which email platforms does it work with?",
        a: "Gmail and Google Workspace are the most common. We also work with other platforms that provide an API. Ask us about yours.",
      },
      { q: "How is it priced?", a: "Inbox Assistant is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "invoice-processing",
    name: "Invoice Processing",
    category: "run-the-business",
    status: "custom-build",
    icon: "extract",
    summary: "Pulls the details out of invoices, files them and chases follow-ups, using the tools you already have.",
    metaTitle: "Invoice Processing for Accounts Payable and Receivable",
    metaDescription:
      "NegiFlow builds invoice automation that extracts invoice details, files documents and sends follow-ups, all around the tools you already use.",
    description:
      "NegiFlow builds an invoice workflow that takes the repetitive admin out of accounts payable and receivable. It extracts invoice details, files documents where they belong, sends notifications and chases follow-ups. It's built around your current tools, so you don't need new accounting software and your team has no new platform to learn.",
    problems: [
      "Supplier invoices arrive as email attachments and are keyed in by hand.",
      "Documents end up scattered across inboxes, drives and desktops.",
      "Overdue invoices depend on someone remembering to follow up.",
      "Dedicated AP software can be more cost and change than a small team needs.",
    ],
    features: [
      "Invoice details read from each document",
      "Consistent naming and filing",
      "Notifications to the right people",
      "Follow-ups until an invoice is resolved",
      "Approval steps wherever you want a person to decide",
      "Monitoring by NegiFlow",
    ],
    benefits: [
      "Supplier invoices no longer need to be keyed in by hand.",
      "Every invoice is named the same way and filed in the same place.",
      "Overdue invoices get followed up without anyone having to remember.",
      "Your team keeps using the accounting software it already knows.",
    ],
    workflow: [
      { title: "Capture", body: "Invoices are picked up from email and other sources as soon as they arrive." },
      { title: "Extract", body: "Supplier, amounts, dates and reference numbers are read from each document." },
      { title: "Organise", body: "Documents are named, filed and passed to the next step in your process." },
      {
        title: "Follow up",
        body: "The right people are notified, and follow-ups go out on schedule until the invoice is resolved.",
      },
    ],
    integrations: ["Xero", "QuickBooks", "Gmail", "Outlook", "Google Drive"],
    faqs: [
      {
        q: "Can a person approve invoices before anything happens?",
        a: "Yes. Approval steps can be added wherever you want a human decision.",
      },
      {
        q: "What if an invoice can't be read clearly?",
        a: "It's flagged for review instead of guessed at, so errors don't flow into your records.",
      },
      { q: "How is it priced?", a: "Invoice Processing is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "payment-reminders",
    name: "Payment Reminders",
    category: "run-the-business",
    status: "custom-build",
    icon: "schedule",
    summary:
      "Polite reminders for unpaid invoices, sent on your schedule in your words, that stop once the customer pays.",
    metaTitle: "Payment Reminders for Unpaid Invoices",
    metaDescription:
      "NegiFlow builds payment reminders that check for unpaid invoices, send polite reminders on the schedule you approve and stop once payment is recorded.",
    description:
      "NegiFlow builds a reminder workflow that checks your accounting or payment tool for invoices that are due or overdue. Reminders go out at the points you choose, before and after the due date, using wording you've approved. When a payment is recorded the reminders stop, and if a customer replies or disputes the invoice, a person on your team takes it from there.",
    problems: [
      "Chasing late payers feels awkward, so it gets put off.",
      "Nobody has a clear view of which invoices are overdue or who has already been reminded.",
      "Reminders go out late, in a different tone each time, or not at all.",
      "A customer who has already paid gets chased because nobody checked the records first.",
    ],
    features: [
      "Daily check for due and overdue invoices",
      "A reminder schedule you set",
      "Wording you approve before anything is sent",
      "Reminders that stop when payment is recorded",
      "Replies and disputes passed to a person",
      "Customers you can leave off the list",
    ],
    benefits: [
      "Customers hear from you at the same points every time, in the same tone.",
      "Nobody on your team has to write the awkward email.",
      "You can see who has been reminded, and when.",
      "Customers who have paid aren't chased again.",
    ],
    workflow: [
      {
        title: "Check",
        body: "Each day your accounting or payment tool is checked for invoices that are due or overdue.",
      },
      { title: "Prepare", body: "A reminder is written from the wording and timing you approved for that stage." },
      { title: "Send", body: "The reminder is emailed to the customer and a record is kept of what went out." },
      {
        title: "Hand over",
        body: "Once the invoice is paid the reminders stop, and any reply or dispute goes to your team.",
      },
    ],
    integrations: ["Xero", "QuickBooks", "Stripe", "Gmail", "Outlook"],
    faqs: [
      {
        q: "Will reminders go out without us checking?",
        a: "Not until you've approved the wording and the schedule. You can also have each reminder held for approval, or keep particular customers off the list entirely.",
      },
      {
        q: "What if a customer disputes an invoice?",
        a: "Their reply goes to a person, and reminders for that invoice pause until your team decides what happens next.",
      },
      { q: "How is it priced?", a: "Payment Reminders is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "document-data-entry",
    name: "Document & Data Entry",
    category: "run-the-business",
    status: "custom-build",
    icon: "knowledge",
    summary: "Reads forms, dockets and other paperwork, pulls out the fields you need and files each document.",
    metaTitle: "Document & Data Entry Automation for Small Business",
    metaDescription:
      "NegiFlow builds document processing that reads PDFs, scans and photos, pulls out the fields you need, files each document and flags anything unclear.",
    description:
      "NegiFlow builds a workflow for the paperwork your business handles every week, such as purchase orders, application forms, delivery dockets or signed agreements. It reads each PDF, scan or photo, pulls out the fields we've agreed with you and files the document where it belongs. Anything it can't read with confidence is passed to a person to check before it's saved.",
    problems: [
      "Paperwork arrives as PDFs, scans and phone photos, each in a different layout.",
      "Someone reads every document and types the important details into another system.",
      "Files are saved under random names, in whichever folder happened to be open.",
      "Missing signatures or blank fields are only noticed when something goes wrong later.",
    ],
    features: [
      "Works with PDFs, scans and photos",
      "Fields extracted to a list you agree",
      "Checks for missing or blank fields",
      "Consistent file names and folders",
      "Details sent to a spreadsheet or your CRM",
      "Unclear documents flagged for review",
    ],
    benefits: [
      "Each type of document has the same details captured every time.",
      "A signed agreement or a docket from months ago is in one folder, under a name you can search for.",
      "Incomplete paperwork is picked up when it arrives, while it's still easy to fix.",
      "Your team only reads the documents that were flagged.",
    ],
    workflow: [
      { title: "Collect", body: "Documents are picked up from an inbox, a shared folder or an upload form." },
      { title: "Read", body: "Each document is identified by type and the agreed fields are pulled out." },
      { title: "Check", body: "Missing or unclear fields are flagged for a person before anything is saved." },
      {
        title: "File",
        body: "The document is renamed and filed, and its details are added to your spreadsheet or system.",
      },
    ],
    integrations: ["Google Drive", "Gmail", "Outlook", "Google Sheets", "Your CRM"],
    faqs: [
      {
        q: "What kinds of documents can it handle?",
        a: "Typed PDFs and clear scans or photos are the usual starting point. During discovery we look at real examples of yours and agree which document types and fields to include.",
      },
      {
        q: "How is this different from Invoice Processing?",
        a: "Invoice Processing is built for invoices and the follow-ups that come with them. Document & Data Entry covers the rest of your paperwork, and the two can be built together.",
      },
      { q: "How is it priced?", a: "Document & Data Entry is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "meeting-notes-tasks",
    name: "Meeting Notes & Tasks",
    category: "run-the-business",
    status: "custom-build",
    icon: "chat",
    summary: "Turns a meeting recording or transcript into a summary, decisions and action items for your team.",
    metaTitle: "AI Meeting Notes & Tasks for Small Teams",
    metaDescription:
      "NegiFlow builds a meeting notes assistant that writes up the decisions and action items from your calls, then shares them once you've checked them.",
    description:
      "NegiFlow builds an assistant that takes the recording or transcript of a meeting and writes it up: a short summary, the decisions made, and the action items with names beside them. Notes are saved where your team keeps them. Nothing is shared, including follow-up emails to clients, until the person who ran the meeting has checked it.",
    problems: [
      "Someone has to take notes instead of joining in.",
      "Action items agreed in a meeting are forgotten by the end of the week.",
      "Client follow-up emails go out days later, or not at all.",
      "Notes sit in personal documents that nobody else can find.",
    ],
    features: [
      "Summary, decisions and action items",
      "Owners and due dates taken from the conversation",
      "Notes saved to Google Drive or your CRM",
      "A draft follow-up email for clients",
      "Approval before anything is shared",
    ],
    benefits: [
      "The person who usually takes notes can join the conversation.",
      "Action items leave the meeting with a name attached.",
      "A client follow-up is drafted and waiting for you after the call.",
      "Past meetings are easy to look up, all in one place.",
    ],
    workflow: [
      { title: "Record", body: "Your video call tool records or transcribes the meeting, with everyone's agreement." },
      {
        title: "Write up",
        body: "The transcript becomes a summary, a list of decisions and action items with owners.",
      },
      { title: "Check", body: "The person who ran the meeting reviews the notes and fixes anything that's wrong." },
      { title: "Share", body: "The approved notes are saved for the team and the client follow-up is sent." },
    ],
    integrations: ["Google Calendar", "Google Drive", "Gmail", "Slack", "Your CRM"],
    faqs: [
      {
        q: "Who sees the notes before they're shared?",
        a: "Only the person who ran the meeting. The notes and any follow-up email wait for their approval before anyone else gets them.",
      },
      {
        q: "Which meeting tools does it work with?",
        a: "We start from the recording or transcript your video call tool already produces, and check what yours can share during discovery.",
      },
      { q: "How is it priced?", a: "Meeting Notes & Tasks is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "weekly-business-report",
    name: "Weekly Business Report",
    category: "run-the-business",
    status: "custom-build",
    icon: "report",
    summary: "Pulls your key numbers into one plain-English email every week.",
    metaTitle: "Automated Weekly Business Report",
    metaDescription:
      "A weekly email that pulls sales, website and social numbers from the tools you already use and explains what changed in plain English.",
    description:
      "Your numbers live in several different tools, and checking them all takes time you don't have. NegiFlow builds a weekly report that gathers them in one place and explains what changed in plain English. You can see how the business is going without opening a dashboard.",
    problems: [
      "Sales, website and social numbers are spread across separate tools.",
      "Dashboards take time to read and are easy to ignore.",
      "Changes get noticed weeks after they start.",
      "Pulling a summary together is a chore nobody owns.",
    ],
    features: [
      "Data from the tools you already use",
      "Plain-English summary",
      "Week-on-week changes",
      "Figures beside each explanation",
      "A scheduled email to the people you choose",
      "Monitoring by NegiFlow",
    ],
    benefits: [
      "Sales, website and social numbers arrive together in one email.",
      "You hear about a change in the week it happens.",
      "Nobody has to pull the weekly summary together by hand.",
    ],
    workflow: [
      { title: "Connect", body: "We connect the tools that hold the numbers you care about." },
      { title: "Gather", body: "Each week the figures are pulled automatically." },
      { title: "Summarise", body: "The changes are explained in plain English, with the figures beside them." },
      { title: "Send", body: "The report lands in your inbox at the time you choose." },
    ],
    integrations: ["Google Sheets", "Xero", "Shopify", "Square", "Gmail"],
    faqs: [
      {
        q: "Which numbers can it include?",
        a: "Whatever your tools can share, such as sales, bookings, website visits or social results. We agree the list during discovery.",
      },
      { q: "Can it go to more than one person?", a: "Yes. It can go to anyone on your team you choose." },
      { q: "How is it priced?", a: "Weekly Business Report is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "business-knowledge-assistant",
    name: "Business Knowledge Assistant",
    category: "run-the-business",
    status: "custom-build",
    icon: "knowledge",
    summary: "Answers your team's questions from your own policies and documents, with a link to the source.",
    metaTitle: "Business Knowledge Assistant for Your Team",
    metaDescription:
      "An AI knowledge assistant that answers your team's questions from your own documents, policies and procedures, with a link to the source to check.",
    description:
      "Staff ask the same questions every week: how do we handle a refund, where's the latest price list, what's the leave policy. NegiFlow builds an AI knowledge assistant that answers them from your own documents, policies and procedures, and links to the document each answer came from. If the answer isn't in your documents, it's set up to say so and pass the question to the right person.",
    problems: [
      "The same questions land on the owner or a senior staff member again and again.",
      "Policies and procedures are buried in folders nobody can find.",
      "New staff don't know who to ask, so they guess.",
      "Different people give different answers to the same question.",
    ],
    features: [
      "Answers from your documents and policies",
      "A source link with every answer",
      "Access limited to the documents you choose",
      "Unanswered questions passed to a person",
      "A record of common and unanswered questions",
    ],
    benefits: [
      "Your team gets an answer without waiting for someone senior to be free.",
      "Answers come from the policy as it's written today.",
      "New starters can find their way around without asking every question out loud.",
      "You can see which questions keep coming up and where your documents have gaps.",
    ],
    workflow: [
      {
        title: "Choose",
        body: "We work out with you which documents, policies and procedures the assistant should use.",
      },
      {
        title: "Set up",
        body: "The assistant is connected to those documents, with access limited to what you approve.",
      },
      { title: "Answer", body: "Your team asks questions in chat and gets answers with a link to the source." },
      { title: "Improve", body: "Questions it couldn't answer show you where a document is missing or out of date." },
    ],
    integrations: ["Google Drive", "Slack"],
    faqs: [
      {
        q: "Is this a chatbot for our customers?",
        a: "No. It's for your team, and it only uses the internal documents you choose. A customer-facing chatbot is a separate build.",
      },
      {
        q: "What if our documents are out of date?",
        a: "It answers from what's in them, so they need to be current. The questions it can't answer show you which documents need work.",
      },
      { q: "How is it priced?", a: "Business Knowledge Assistant is a custom build, quoted after a discovery call." },
    ],
  },
];
