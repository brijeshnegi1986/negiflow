// Shared by the FAQ section and the FAQPage structured data, so the
// schema always matches exactly what's on the page.
import { CUSTOM_PRICING } from "./site";
export const FAQS: { q: string; a: string }[] = [
  {
    q: "What happens on the free automation check?",
    a: "A 30-minute video call. You walk us through how the work runs today, and we point out what's worth automating, what isn't, and roughly what it would cost. There's no obligation.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. If you can log into Gmail, you can work with us. We handle the technical side.",
  },
  {
    q: "Can you set it up for me?",
    a: "Yes. We set up every automation for you: we connect your tools, configure it and test it before it goes live.",
  },
  {
    q: "What if I need something custom?",
    a: "We build custom automations and AI agents too. Tell us what's eating your time.",
  },
  {
    q: "Is my data safe?",
    a: "We only connect what the workflow needs, using each tool's own secure sign-in wherever it offers one, and you can remove that access at any time.",
  },
  {
    q: "Do I need to replace my existing software?",
    a: "Usually not. We work with your existing tools wherever practical.",
  },
  {
    q: "Can I approve things before they go out?",
    a: "Yes. We can add an approval step wherever you want one, and anything can be paused or edited.",
  },
  {
    q: "How much does it cost?",
    a: `${CUSTOM_PRICING.summary} The exact price depends on your tools and how the work runs, and we quote it before you commit. ${CUSTOM_PRICING.socialNote}`,
  },
  {
    q: "What does the monthly subscription cover?",
    a: "Running the automation, plus monitoring, support and optimisation at the level your plan includes.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. Plans are month to month with no lock-in contract, so you can cancel any time.",
  },
  {
    q: "Can I start with one automation?",
    a: "Yes. Start with one and add more as you find them.",
  },
];
