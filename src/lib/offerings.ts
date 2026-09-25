import type { NodeIconId } from "@/components/ui/workflow-icons";

export type PlanId = "starter" | "growth" | "scale";

export type Automation = {
  id: string;
  name: string;
  /** Lowest plan this automation runs on — services carry no price of their
      own, so the pricing section stays the single source of numbers. */
  plan: PlanId;
  /** Shown instead of "Starts on <plan>" when the fit depends on scope. */
  planNote?: string;
  summary: string;
  includes: string[];
  suitableFor?: string[];
  cta: string;
  icon: NodeIconId;
};

export const AUTOMATIONS: Automation[] = [
  {
    id: "inbox-agent",
    name: "Inbox Agent",
    plan: "starter",
    summary: "Automates incoming enquiries and repetitive email processing.",
    includes: [
      "AI email classification",
      "Information extraction",
      "Response drafting",
      "Routing",
      "Workflow triggers",
      "Monitoring",
    ],
    cta: "Get Started",
    icon: "envelope",
  },
  {
    id: "booking-agent",
    name: "Booking Agent",
    plan: "starter",
    summary: "Automates booking enquiries and scheduling workflows.",
    suitableFor: ["Service businesses", "Appointment-based businesses", "Hire and rental businesses"],
    includes: [
      "Booking enquiry processing",
      "Information extraction",
      "Availability checks",
      "Calendar integration",
      "Confirmation workflows",
      "Exception handling",
      "Monitoring",
    ],
    cta: "Get Started",
    icon: "calendar",
  },
  {
    id: "invoice-workflow",
    name: "Invoice Workflow",
    plan: "starter",
    summary: "Automates repetitive invoice administration.",
    includes: [
      "Invoice information extraction",
      "Document processing",
      "Organisation",
      "Notifications",
      "Follow-up workflows",
      "Monitoring",
    ],
    cta: "Get Started",
    icon: "extract",
  },
  {
    id: "content-engine",
    name: "Content Engine",
    plan: "growth",
    summary: "Turns business strategy into consistent, approved content.",
    includes: [
      "Content generation",
      "Brand and context instructions",
      "Quality control",
      "Human approval",
      "Scheduling and distribution",
      "Monitoring",
    ],
    cta: "Get Started",
    icon: "layout",
  },
  {
    id: "review-intelligence",
    name: "Review Intelligence",
    plan: "starter",
    summary: "Turns customer reviews into useful business intelligence.",
    includes: [
      "Review collection",
      "Categorisation",
      "Sentiment and themes",
      "Recurring issue detection",
      "Reporting",
      "Summaries",
    ],
    cta: "Get Started",
    icon: "chart",
  },
  {
    id: "custom-ai-agent",
    name: "Custom AI Agent",
    plan: "growth",
    planNote: "Growth or Scale, scoped to your workflow",
    summary: "A custom AI-powered workflow designed around a specific business process.",
    includes: [
      "Workflow analysis",
      "AI agent design",
      "Integrations",
      "Custom business rules",
      "Human approval",
      "Monitoring",
      "Ongoing optimisation",
    ],
    cta: "Discuss Your Workflow",
    icon: "bulb",
  },
];

export type Plan = {
  id: PlanId;
  name: string;
  monthly: string;
  setup: string;
  description: string;
  /** Plain-language example of what fits, linking plans back to services. */
  example: string;
  includes: string[];
  cta: string;
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: "$299",
    setup: "Setup from $750",
    description: "For businesses starting with automation.",
    example: "One automation, e.g. Inbox Agent, Booking Agent, Invoice Workflow or Review Intelligence.",
    includes: [
      "1 automated workflow",
      "Up to 1,000 tasks a month",
      "Up to 2 integrations",
      "AI processing",
      "Workflow monitoring",
      "Monthly optimisation",
      "Email support",
    ],
    cta: "Get Started",
  },
  {
    id: "growth",
    name: "Growth",
    monthly: "$699",
    setup: "Setup from $1,500",
    description: "For businesses automating multiple processes.",
    example: "Up to three automations, e.g. Inbox Agent + Booking Agent + Content Engine.",
    includes: [
      "Up to 3 automated workflows",
      "Up to 5,000 tasks a month",
      "Up to 5 integrations",
      "AI agents",
      "Human approval steps",
      "Workflow monitoring",
      "Monthly optimisation",
      "Priority support",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    monthly: "$1,499",
    setup: "Setup from $3,000",
    description: "For businesses automating broader operations.",
    example: "Automation across several teams, or Custom AI Agents with advanced rules.",
    includes: [
      "Up to 10 workflows",
      "Custom task volume",
      "Multiple AI agents",
      "Advanced integrations",
      "Custom business rules",
      "Monitoring",
      "Error handling",
      "Priority support",
      "Ongoing optimisation",
    ],
    cta: "Talk to NegiFlow",
  },
];

export function planName(id: PlanId) {
  return PLANS.find((p) => p.id === id)!.name;
}

/** Options for the discovery form's "interested in" field. */
export const INTEREST_OPTIONS = [
  ...AUTOMATIONS.map((a) => a.name),
  ...PLANS.map((p) => `${p.name} plan`),
];
