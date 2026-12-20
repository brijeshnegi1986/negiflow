// Homepage copy that isn't read from the catalogue or the product registry.
// Kept here, like the rest of the site's content, so app/page.tsx is about
// layout. Changes to it follow the content rules in AGENTS.md.

/** "Who it's for": shown as a ticked list under the audience heading. */
export const AUDIENCES = [
  { who: "Sole traders", line: "who are the receptionist, accountant and marketer all at once." },
  { who: "Clinics, salons and studios", line: "juggling bookings and no-shows." },
  { who: "Tradies", line: "who can't answer the phone up a ladder." },
  { who: "Startups", line: "that need to look bigger than they are." },
  { who: "Agencies and consultants", line: "who want to spend time on clients, not admin." },
];

/** "How it works": the three stages of a custom automation. */
export const STAGES = [
  {
    n: "01",
    title: "Pick an automation",
    cost: "Before you commit",
    description: "Start with the one that's costing you the most time or money. We'll help you find it.",
    youDo: "Tell us where your week goes.",
  },
  {
    n: "02",
    title: "Connect your tools",
    cost: "One-time setup",
    description:
      "Gmail, Google Calendar, Xero, Facebook, Instagram, LinkedIn and more. We set it up and test it, with no code on your side.",
    youDo: "Give us access to the tools you already use.",
  },
  {
    n: "03",
    title: "Let it run",
    cost: "Monthly plan",
    description:
      "It works in the background, around the clock, and tells you when something needs a human. We monitor and improve it every month.",
    youDo: "Step in when it flags something for you.",
  },
];

/** The Automated Social Post spotlight's ticked list. Only shipped
 *  features (AGENTS.md section 6). */
export const PRODUCT_POINTS = [
  "A free plan that needs no card.",
  "One idea becomes a post for each channel.",
  "Every post waits for your approval.",
  "Claims your brand details don't support are flagged.",
];
