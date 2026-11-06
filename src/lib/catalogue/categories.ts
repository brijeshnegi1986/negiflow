import type { CategoryId, ProductStatus } from "./types";
import { CUSTOM_PRICING } from "../site";

export type Category = { id: CategoryId; label: string; description: string };

export const CATEGORIES: Category[] = [
  {
    id: "get-found",
    label: "Get found",
    description: "Show up where customers look, look after your reputation and keep your name in front of people.",
  },
  {
    id: "win-more-work",
    label: "Win more work",
    description: "Reply to every enquiry first, follow up every time and get quotes out faster.",
  },
  {
    id: "look-after-customers",
    label: "Look after customers",
    description: "Bookings, answers, onboarding and check-ins that happen on time, every time.",
  },
  {
    id: "run-the-business",
    label: "Run the business",
    description: "Take the routine admin off your desk, from email and invoices to data entry and reports.",
  },
];

export const STATUS_META: Record<ProductStatus, { label: string; cta: string; note: string }> = {
  available: {
    label: "Available",
    cta: "Get started",
    note: "Ready to use today.",
  },
  "custom-build": {
    label: "Custom build",
    cta: "Enquire about this solution",
    note: `We build it around your business. ${CUSTOM_PRICING.summary} ${CUSTOM_PRICING.terms}`,
  },
  "in-development": {
    label: "In development",
    cta: "Register interest",
    note: "Being built for the NegiFlow platform. Not available yet.",
  },
};
