import type { NodeIconId } from "@/lib/icons";
import type { CategoryId } from "./catalogue";

/* One example workflow per solution group, for the homepage's stacked
 * cards. These are custom builds, so each is labelled Example, uses a
 * fictional business, and includes the step where a person approves. Tools
 * named must be in the catalogue's INTEGRATIONS list. */

export type WorkflowDemoConfig = {
  title: string;
  trigger: { label: string; meta: string; text: string };
  steps: { icon: NodeIconId; title: string; detail: string; doneLabel: string; human?: boolean }[];
  finalLabel: string;
  /** Read out instead of the animation. */
  summary: string;
  caption: string;
};

export const CATEGORY_DEMOS: Partial<Record<CategoryId, WorkflowDemoConfig>> = {
  "win-more-work": {
    title: "Lead follow-up",
    trigger: {
      label: "New enquiry",
      meta: "Website form · 9:12pm",
      text: "Could you quote a weekly office clean? It's about 300 square metres.",
    },
    steps: [
      {
        icon: "chat",
        title: "Lead captured",
        detail: "Saved to your CRM with the enquiry details",
        doneLabel: "Saved",
      },
      {
        icon: "decision",
        title: "Lead qualified",
        detail: "Weekly service, in your area, ready for a visit",
        doneLabel: "Good fit",
      },
      {
        icon: "person",
        title: "Follow-up drafted",
        detail: "A reply offering two times for a site visit",
        doneLabel: "Approved",
        human: true,
      },
      {
        icon: "calendar",
        title: "Visit booked",
        detail: "Thursday 2:00pm, added to Google Calendar",
        doneLabel: "Booked",
      },
    ],
    finalLabel: "Visit booked",
    summary:
      "Example: a cleaning company's website enquiry is saved to the CRM and qualified. A follow-up offering visit times waits for approval, then the site visit is booked in Google Calendar.",
    caption: "An example enquiry from a cleaning company's website. You check the reply before it's sent.",
  },
  "look-after-customers": {
    title: "Booking change",
    trigger: {
      label: "New message",
      meta: "WhatsApp · Customer",
      text: "Hi, can I move my Friday 9am appointment to Thursday afternoon?",
    },
    steps: [
      {
        icon: "chat",
        title: "Request understood",
        detail: "Move Friday 9:00am to Thursday afternoon",
        doneLabel: "Understood",
      },
      {
        icon: "schedule",
        title: "Calendar checked",
        detail: "Thursday 2:30pm is free and within your notice rules",
        doneLabel: "Slot found",
      },
      { icon: "person", title: "Reply ready", detail: "Offers Thursday 2:30pm", doneLabel: "Approved", human: true },
      { icon: "envelope", title: "Booking moved", detail: "Calendar updated and confirmation sent", doneLabel: "Sent" },
    ],
    finalLabel: "Booking moved",
    summary:
      "Example: a customer asks on WhatsApp to move an appointment. The request is understood and the calendar checked, the reply waits for approval, then the booking is moved and confirmed.",
    caption: "An example booking change. The customer hears back once you've approved the reply.",
  },
  "run-the-business": {
    title: "Supplier invoice",
    trigger: {
      label: "Invoice received",
      meta: "Gmail · accounts inbox",
      text: "Invoice INV-2214 from Coastal Produce, PDF attached.",
    },
    steps: [
      {
        icon: "extract",
        title: "Details read",
        detail: "Coastal Produce, $1,280.40, due 14 November",
        doneLabel: "Read",
      },
      {
        icon: "decision",
        title: "Invoice checked",
        detail: "Matches the order, and it isn't a duplicate",
        doneLabel: "Checked",
      },
      {
        icon: "person",
        title: "Ready to approve",
        detail: "Nothing goes into Xero until you approve it",
        doneLabel: "Approved",
        human: true,
      },
      {
        icon: "database",
        title: "Bill created",
        detail: "Entered in Xero with the PDF attached",
        doneLabel: "Entered",
      },
    ],
    finalLabel: "Bill in Xero",
    summary:
      "Example: a supplier invoice arrives by email. Its details are read and checked against the order, it waits for approval, then the bill is created in Xero with the PDF attached.",
    caption: "An example supplier invoice. It goes into Xero after you approve it.",
  },
};
