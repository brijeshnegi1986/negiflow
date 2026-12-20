import { SOCIAL_POST_PRODUCT, selfServePath } from "../self-serve";
import type { Product } from "./types";

// Get found: show up where customers look and keep your name in front of them.
// All are custom builds except Automated Social Post, which is a live
// product with its own page. Content was carried over from the earlier
// catalogue; see legacy-redirects.ts for where each old page now points.
export const GET_FOUND_PRODUCTS: Product[] = [
  {
    // Name, status and page come from the self-serve registry, so the two
    // can't drift apart. The catalogue slug stays singular because
    // industries.ts refers to it.
    slug: "automated-social-post",
    name: SOCIAL_POST_PRODUCT.name,
    category: "get-found",
    status: SOCIAL_POST_PRODUCT.status === "available" ? "available" : "in-development",
    icon: "layout",
    href: selfServePath(SOCIAL_POST_PRODUCT.slug),
    summary:
      "Writes social posts in your brand's voice, a version for each channel, and nothing goes out until you approve.",
  },
  {
    slug: "blog-seo-content",
    name: "Blog & SEO Content",
    category: "get-found",
    status: "custom-build",
    icon: "knowledge",
    summary: "Turns your topics and notes into blog posts and website pages for you to edit and approve.",
    metaTitle: "Blog & SEO Content for Small Businesses",
    metaDescription:
      "NegiFlow builds an AI writer that drafts blog posts and website pages in your voice from your own notes, for you to edit and approve before anything goes live.",
    description:
      "NegiFlow builds a writing workflow for your blog and website. You give it a topic and a few notes, and it drafts a blog post, service page or FAQ in your business's voice, working from the facts you've supplied. The draft lands where you already work, and nothing is published to your site until you approve it.",
    problems: [
      "The blog's most recent post is from last year.",
      "Service pages stay thin because nobody has time to write them properly.",
      "One decent article takes an evening you don't have.",
      "Copy from freelancers comes back sounding nothing like your business.",
    ],
    features: [
      "Blog posts from your topics and notes",
      "Service pages, FAQs and product descriptions",
      "Written in your business's voice",
      "An outline to check before the full draft",
      "Drafts saved where you already work",
      "Your approval before anything goes live",
    ],
    benefits: [
      "You stop starting every article from a blank page.",
      "Posts sound like your business because they're built from your own notes.",
      "You stay the editor, and every draft waits for your changes and approval.",
      "Service and product pages get the detail customers are looking for.",
    ],
    workflow: [
      { title: "Brief", body: "You pick a topic and add the notes, links or points you want covered." },
      { title: "Outline", body: "The writer suggests a structure, and you approve or change it." },
      { title: "Draft", body: "It writes the full piece in your voice and saves it as a draft." },
      {
        title: "Publish",
        body: "Once you've edited and approved it, the piece goes to your site or content calendar.",
      },
    ],
    integrations: ["Google Drive", "Google Sheets", "Slack", "Shopify", "WooCommerce"],
    faqs: [
      {
        q: "Does it write social media posts too?",
        a: "No, this one is for your blog and website. Social posts are what NegiFlow Automated Social Post does.",
      },
      {
        q: "Will the content be accurate?",
        a: "It writes from the facts and notes you give it, and you check every draft before it's published. Treat each one as a first draft.",
      },
      { q: "How is it priced?", a: "Blog & SEO Content is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "reviews-reputation",
    name: "Reviews & Reputation",
    category: "get-found",
    status: "custom-build",
    icon: "chart",
    summary: "Shows what your customer reviews keep saying, good and bad, and flags recurring issues.",
    metaTitle: "Reviews & Reputation for Small Businesses",
    metaDescription:
      "Find out what your customer reviews have in common. Reviews are collected, categorised and analysed for sentiment and recurring issues, then reported.",
    description:
      "NegiFlow sets up a workflow that collects your customer reviews in one place, sorts them by theme and sentiment, and flags recurring issues. You get a clear summary of what to fix and what's working, without reading every review yourself.",
    problems: [
      "Reviews are spread across platforms and nobody reads them all.",
      "Recurring complaints are only noticed once they become obvious.",
      "Praise and problems aren't linked back to specific services, sites or staff.",
      "Reporting on customer sentiment is manual, so it rarely happens.",
    ],
    features: [
      "Review collection into one feed",
      "Categorisation by topic",
      "Sentiment and theme tracking",
      "Recurring issue detection",
      "Weekly or monthly reports and summaries",
      "Alerts for issues that need attention sooner",
    ],
    benefits: [
      "You see what customers keep saying without reading every review yourself.",
      "You hear about recurring complaints early, while there's still time to act on them.",
      "Feedback is tied to topics like service, price, timing or staff, so you know where to act.",
      "Sentiment is reported on a regular schedule, so it actually gets done.",
    ],
    workflow: [
      { title: "Collect", body: "Reviews are gathered from the platforms you use into a single feed." },
      { title: "Categorise", body: "Each review is tagged by topic, such as service, price, timing or staff." },
      {
        title: "Analyse",
        body: "Sentiment and recurring themes are tracked over time, and new issues are flagged early.",
      },
      { title: "Report", body: "Regular summaries show what's changing and where to act." },
    ],
    integrations: ["Facebook", "Google Sheets", "Slack", "Gmail"],
    faqs: [
      {
        q: "Does it reply to reviews for us?",
        a: "It focuses on analysis and reporting. Reply drafting can be added as part of a broader workflow, with each reply approved by you before it's posted.",
      },
      {
        q: "Which review platforms are supported?",
        a: "It depends on where your reviews live and what access each platform allows. We confirm this during discovery.",
      },
      { q: "How is it priced?", a: "Reviews & Reputation is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "email-newsletters",
    name: "Email Newsletters",
    category: "get-found",
    status: "custom-build",
    icon: "envelope",
    summary: "Drafts newsletters and follow-up emails in your voice, and sends them once you've approved them.",
    metaTitle: "Email Newsletters for Small Businesses",
    metaDescription:
      "NegiFlow builds email marketing automation that drafts newsletters and follow-ups in your voice, picks who gets them and waits for your approval to send.",
    description:
      "NegiFlow builds an email marketing workflow around the customer list you already have. It drafts newsletters and follow-up emails in your business's voice, works out who should get each one from your CRM or store data, and holds every email until you approve it. Once you have, it sends on schedule and reports back on opens, clicks and unsubscribes.",
    problems: [
      "Newsletters get planned, then skipped whenever the business is busy.",
      "Everyone on the list gets the same email, whether they bought last week or two years ago.",
      "Follow-ups after an enquiry or a purchase depend on someone remembering to send them.",
      "Customer details sit in a CRM or online store that never talks to your email.",
    ],
    features: [
      "Newsletter and campaign drafts in your voice",
      "Follow-up emails after an enquiry or purchase",
      "Audience lists built from your CRM or store data",
      "Your approval before anything is sent",
      "Scheduled sending",
      "Open, click and unsubscribe reporting",
    ],
    benefits: [
      "Emails keep going out in the months when you're flat out.",
      "Customers get messages that match what they've bought or asked about.",
      "You read and approve every email before a customer sees it.",
      "Follow-ups go out on time without anyone keeping a list.",
    ],
    workflow: [
      { title: "Draft", body: "You share an update or an offer, and the workflow drafts the email in your voice." },
      { title: "Target", body: "It picks the customers the email is meant for, using your CRM or store data." },
      { title: "Approve", body: "You check the draft and the recipient list, then edit or approve it." },
      { title: "Send", body: "Approved emails go out on schedule, and opens and clicks are reported back to you." },
    ],
    integrations: ["HubSpot", "Your CRM", "Shopify", "Google Sheets"],
    faqs: [
      {
        q: "Do we need a new email platform?",
        a: "Usually not. We build around the tool you already use where its API allows it, and confirm this during discovery.",
      },
      { q: "How is it priced?", a: "Email Newsletters is a custom build, quoted after a discovery call." },
    ],
  },
  {
    slug: "competitor-market-watch",
    name: "Competitor & Market Watch",
    category: "get-found",
    status: "custom-build",
    icon: "globe",
    summary: "Watches the competitors you name and tells you when their prices, services or offers change.",
    metaTitle: "Competitor & Market Watch for Small Businesses",
    metaDescription:
      "NegiFlow builds competitor monitoring that watches the public websites and social pages you choose and sends you a short summary when something changes.",
    description:
      "NegiFlow sets up a workflow that keeps an eye on the competitors you name. It checks their public websites and social pages on a schedule, picks up changes to prices, services and offers, and sends you a short summary of what's different. It only looks at public information, and it never acts on your behalf.",
    problems: [
      "You hear about a competitor's new offer when a customer mentions it.",
      "Checking competitor websites by hand is the first job to drop off the list.",
      "A competitor's price change goes unnoticed until quotes start falling through.",
      "Nobody keeps a record, so it's hard to see how a competitor has changed over time.",
    ],
    features: [
      "Watches the competitors and pages you choose",
      "Price, service and offer change detection",
      "Public social page tracking",
      "Short summaries of what changed",
      "A running history of changes",
      "Alerts for bigger changes",
    ],
    benefits: [
      "Competitor changes reach you in a regular summary.",
      "Nobody has to remember to check competitor sites.",
      "You build up a record of how each competitor has changed.",
      "Your pricing and offer decisions are based on what competitors are charging and offering now.",
    ],
    workflow: [
      { title: "Choose", body: "You tell us which competitors and pages to watch." },
      { title: "Check", body: "Those pages are checked on a schedule for anything new or changed." },
      { title: "Summarise", body: "Changes are written up in plain English, with the important ones flagged." },
      { title: "Deliver", body: "The summary arrives by email or Slack, and the history is kept in a shared sheet." },
    ],
    integrations: ["Gmail", "Outlook", "Slack", "Google Sheets"],
    faqs: [
      {
        q: "What information does it look at?",
        a: "Only public pages, such as competitors' websites and public social profiles. It doesn't log in anywhere or access anything private.",
      },
      { q: "Does it act on what it finds?", a: "No. It tells you what changed, and you decide what to do about it." },
      { q: "How is it priced?", a: "Competitor & Market Watch is a custom build, quoted after a discovery call." },
    ],
  },
];
