import type { Product } from "./types";

// Win more work: reply first, follow up every time and send quotes faster.
// All are custom builds except Automated Social Post, which is a live
// product with its own page. Content was carried over from the earlier
// catalogue; see legacy-redirects.ts for where each old page now points.
export const WIN_MORE_WORK_PRODUCTS: Product[] = [
  {
    slug: "missed-call-text-back",
    name: "Missed Call Text-Back",
    category: "win-more-work",
    status: "custom-build",
    icon: "chat",
    summary: "Texts missed callers back within seconds and captures job enquiries from calls, texts and web forms.",
    metaTitle: "Missed Call Text-Back for Small Businesses",
    metaDescription:
      "When you can't answer, missed callers get a friendly text within seconds asking what they need, so the enquiry reaches you instead of a competitor.",
    description:
      "If you're on the tools or with a client, the phone goes to voicemail and plenty of callers just ring the next business on Google. NegiFlow builds a workflow that texts every missed caller straight away, asks what they need, and passes the details to you so you can call back with context. Enquiries that come in by text or through your website form land in the same place, so you have one list of jobs to get back to.",
    problems: [
      "Most callers don't leave a voicemail.",
      "By the time you call back, they've booked someone else.",
      "You can't stop a job to answer every call.",
      "Nobody keeps track of who called and what they wanted.",
    ],
    features: [
      "Instant text to missed callers",
      "Message written for your business",
      "Enquiry details collected from calls, texts and forms",
      "Optional booking link",
      "Daily missed-call summary",
      "Monitoring",
    ],
    benefits: [
      "Callers hear from you while they're still looking, even when you're up a ladder.",
      "You call back already knowing what the job is.",
      "Enquiries from your phone, texts and website end up in one list.",
    ],
    workflow: [
      { title: "Detect", body: "A missed call on your business number starts the workflow." },
      { title: "Text back", body: "The caller gets a short, friendly text in your business's words within seconds." },
      { title: "Collect", body: "Their reply is captured and, if you want, they get a link to book a time." },
      { title: "Hand over", body: "You get the details by text or email and call back when you're free." },
    ],
    integrations: ["Your phone system", "Website forms", "Gmail", "Outlook", "Your CRM"],
    faqs: [
      {
        q: "Do I need a new phone number?",
        a: "Not always. It depends on your phone provider. We work out the best setup during discovery.",
      },
      {
        q: "Can I change what the text says?",
        a: "Yes. You approve the wording before it goes live, and can change it any time.",
      },
      { q: "How is it priced?", a: "Missed Call Text-Back is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "lead-capture",
    name: "Lead Capture & Instant Reply",
    category: "win-more-work",
    status: "custom-build",
    icon: "database",
    summary: "A chatbot that asks your qualifying questions and sends complete leads to your CRM or inbox.",
    metaTitle: "Lead Capture & Instant Reply Chatbot for Small Businesses",
    metaDescription:
      "A lead capture chatbot that turns website and social visitors into qualified enquiries, asks your questions and sends complete leads to your CRM or inbox.",
    description:
      "A static contact form collects a name and a message. NegiFlow builds a lead capture chatbot that has a short conversation instead: it asks your qualifying questions, collects complete contact details, and sends a ready-to-action lead to your CRM or inbox.",
    problems: [
      "Contact forms collect too little to act on.",
      "Visitors leave rather than fill in a long form.",
      "Your team has to chase every lead for the basics.",
      "Unqualified enquiries take as much time as good ones.",
    ],
    features: [
      "Conversational lead capture",
      "Qualifying questions",
      "Lead routing",
      "CRM or inbox delivery",
      "Follow-up triggers",
      "Monitoring",
    ],
    benefits: [
      "Leads arrive with the details your team needs to act on them.",
      "Visitors only have to answer a few questions in a chat.",
      "Each lead goes to the right person, in the CRM or inbox they already use.",
      "Your team can see which enquiries are a good fit before spending time on them.",
    ],
    workflow: [
      { title: "Greet", body: "Visitors are greeted with a short, friendly chat instead of a form." },
      { title: "Qualify", body: "The bot asks your questions and records the answers." },
      { title: "Deliver", body: "Complete leads go to your CRM or inbox, routed to the right person." },
      { title: "Follow up", body: "New leads can trigger your follow-up workflow straight away." },
    ],
    integrations: ["Website forms", "Facebook", "Instagram", "HubSpot", "Gmail"],
    faqs: [
      {
        q: "Where can it run?",
        a: "On your website, and on social or messaging channels that support chat. We agree this during discovery.",
      },
      {
        q: "Can it send leads to our CRM?",
        a: "Yes. CRMs with an API, such as HubSpot, can receive leads directly. Leads can also go to email.",
      },
      { q: "How is it priced?", a: "Lead Capture & Instant Reply is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "lead-follow-up",
    name: "Lead Follow-up",
    category: "win-more-work",
    status: "custom-build",
    icon: "bolt",
    summary: "Keeps new leads warm with timely, automatic follow-up until they're ready to talk.",
    metaTitle: "Lead Follow-up for Small Businesses",
    metaDescription:
      "Automated lead follow-up that replies to new enquiries fast, sends timely reminders and keeps every lead warm until they're ready to talk to your team.",
    description:
      "Most leads go cold because nobody follows up in time. NegiFlow builds an automated follow-up workflow that responds to new enquiries quickly, sends the right reminders on a schedule, and stops as soon as the lead replies, so your team can take over the conversation.",
    problems: [
      "New enquiries wait hours or days for a first reply.",
      "Follow-up depends on someone remembering to send it.",
      "Leads that don't reply straight away get forgotten.",
      "Nobody can see which leads were contacted, or when.",
    ],
    features: [
      "Instant first response",
      "Follow-up sequences",
      "Reply detection",
      "CRM updates",
      "Hand-off to your team",
      "Monitoring",
    ],
    benefits: [
      "Every new enquiry gets a reply, even when the team is flat out.",
      "Nobody has to keep track of who's due a reminder.",
      "A lead who replies goes straight to a person, and the reminders stop.",
      "Each lead's follow-up history sits in your CRM.",
    ],
    workflow: [
      { title: "Respond", body: "Every new enquiry gets a prompt, personalised first reply." },
      {
        title: "Follow up",
        body: "Reminders go out on a schedule you set, with messages written for your business and approved by you.",
      },
      {
        title: "Detect replies",
        body: "The sequence stops when a lead replies, so nobody gets a reminder after they've answered.",
      },
      {
        title: "Hand over",
        body: "Engaged leads are passed to your team with the history attached, and your CRM is kept up to date.",
      },
    ],
    integrations: ["Gmail", "Outlook", "HubSpot", "Your CRM", "Website forms"],
    faqs: [
      {
        q: "Which channels can it follow up on?",
        a: "Usually email, and SMS where it suits your customers. We agree the channels during discovery.",
      },
      {
        q: "Will it keep messaging someone who has replied?",
        a: "No. Any reply stops the sequence and the lead goes to your team.",
      },
      { q: "How is it priced?", a: "Lead Follow-up is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "quotes-proposals",
    name: "Quotes & Proposals",
    category: "win-more-work",
    status: "custom-build",
    icon: "extract",
    summary: "Drafts quotes from customer enquiries using your price list, ready for your team to check and send.",
    metaTitle: "Quotes & Proposals for Small Businesses",
    metaDescription:
      "An AI quote generator that drafts quotes from customer enquiries using your prices and terms. Your team reviews every quote before it goes to the customer.",
    description:
      "Writing a quote by hand usually means retyping job details from an email, looking up prices and copying an old template. NegiFlow builds a quote generator that reads the enquiry, applies your price list and standard terms, and drafts the quote in your format. Nothing goes to the customer until someone on your team has checked and approved it.",
    problems: [
      "Quotes go out late because the day's work comes first.",
      "Prices and terms change depending on who wrote the quote.",
      "Job details get retyped from emails into a template.",
      "Copied templates carry old prices and outdated terms.",
    ],
    features: [
      "Drafts from emails and web forms",
      "Your price list and standard terms",
      "Quotes in your format and branding",
      "Review and approval before sending",
      "Approved quotes saved to your accounting software",
      "Monitoring",
    ],
    benefits: [
      "Quotes use the prices you've set, whoever prepares them.",
      "Your team's time goes on checking quotes, with the typing already done.",
      "Customers get quotes that look and read the same every time.",
      "Approved quotes are already in Xero or QuickBooks when the job goes ahead.",
    ],
    workflow: [
      { title: "Read", body: "An enquiry arrives by email or web form, and the job details are pulled out." },
      { title: "Price", body: "Your price list and standard terms are applied to the job." },
      { title: "Review", body: "A draft quote goes to your team to check, adjust and approve." },
      {
        title: "Send",
        body: "The approved quote goes to the customer, and a copy is saved in your accounting software.",
      },
    ],
    integrations: ["Xero", "QuickBooks", "Google Sheets", "Gmail", "Website forms"],
    faqs: [
      {
        q: "What if a job needs custom pricing?",
        a: "The draft flags any line it can't price from your list, and your team fills it in before approving the quote.",
      },
      { q: "Does it send quotes on its own?", a: "No. Every quote waits for someone on your team to approve it." },
      { q: "How is it priced?", a: "Quotes & Proposals is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "sales-pipeline-updates",
    name: "Sales Pipeline Updates",
    category: "win-more-work",
    status: "custom-build",
    icon: "chart",
    summary: "Watches your CRM pipeline, flags deals that have gone quiet and suggests the next step.",
    metaTitle: "AI Sales Pipeline Updates for Your CRM",
    metaDescription:
      "A sales pipeline assistant that flags stalled deals, drafts next steps and keeps your CRM current. Every change to a deal waits for your team's approval.",
    description:
      "Pipelines go stale when deals sit in the wrong stage and nobody notices the ones that have stopped moving. NegiFlow builds an assistant that reads your CRM and sales emails, spots deals that have gone quiet, and suggests what to do next. It drafts the follow-up email or record update, and your team approves it before anything is sent or changed.",
    problems: [
      "Deals sit in the wrong stage long after the conversation has moved on.",
      "Stalled deals go unnoticed until they're lost.",
      "Salespeople put off updating the CRM, so the pipeline is out of date.",
      "Pipeline meetings get spent working out where each deal is up to.",
    ],
    features: [
      "Scheduled pipeline checks",
      "Stalled deal alerts",
      "Suggested next steps",
      "Drafted follow-up emails",
      "CRM updates you approve",
      "Summaries in Slack or email",
    ],
    benefits: [
      "Quiet deals are flagged before they're lost.",
      "Your CRM matches what's been said in your sales emails.",
      "Salespeople can see at a glance which deals need attention.",
      "No deal changes stage or value without someone approving it.",
    ],
    workflow: [
      { title: "Check", body: "The assistant reviews open deals and recent emails on a schedule you set." },
      { title: "Flag", body: "Deals that have stalled, or sit in the wrong stage, are flagged to their owner." },
      {
        title: "Suggest",
        body: "For each flagged deal it drafts a next step, such as a follow-up email or a stage change.",
      },
      {
        title: "Approve",
        body: "The salesperson approves, edits or dismisses each suggestion, and the CRM is updated.",
      },
    ],
    integrations: ["HubSpot", "Your CRM", "Gmail", "Outlook", "Slack"],
    faqs: [
      {
        q: "Will it change our CRM records by itself?",
        a: "No. It suggests changes, and someone on your team approves them first.",
      },
      {
        q: "Which CRMs does it work with?",
        a: "HubSpot, and other CRMs with an API. We confirm yours during discovery.",
      },
      { q: "How is it priced?", a: "Sales Pipeline Updates is a custom build, quoted after a discovery call." },
    ],
  },
];
