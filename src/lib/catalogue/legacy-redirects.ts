// Imported by next.config.ts, so this file may only import lib/routes.ts,
// which is itself import-free.
import { CUSTOM_AGENTS_PATH, SOCIAL_POST_PATH } from "../routes";

/** The old /services/<slug> solution pages, each sent to the solution that
 * replaced it, so their search rankings carry over. */
export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  "ai-email-automation": "/solutions/run-the-business/inbox-assistant",
  "ai-booking-automation": "/solutions/look-after-customers/bookings-reminders",
  "invoice-automation": "/solutions/run-the-business/invoice-processing",
  "review-management": "/solutions/get-found/reviews-reputation",
  "ai-content-automation": SOCIAL_POST_PATH,
  "custom-ai-agents": CUSTOM_AGENTS_PATH,
  "lead-follow-up-automation": "/solutions/win-more-work/lead-follow-up",
  "missed-call-text-back": "/solutions/win-more-work/missed-call-text-back",
  "client-onboarding-automation": "/solutions/look-after-customers/client-onboarding",
  "automated-business-reporting": "/solutions/run-the-business/weekly-business-report",
  "ai-receptionist": CUSTOM_AGENTS_PATH,
  "ai-sales-agent": "/solutions/win-more-work/lead-capture",
  "ai-customer-service-agent": "/solutions/look-after-customers/website-chatbot",
  "ai-marketing-agent": "/solutions/get-found",
  "ai-research-agent": CUSTOM_AGENTS_PATH,
  "ai-website-chatbot": "/solutions/look-after-customers/website-chatbot",
  "whatsapp-chatbot": "/solutions/look-after-customers/website-chatbot",
  "booking-chatbot": "/solutions/look-after-customers/bookings-reminders",
  "lead-capture-chatbot": "/solutions/win-more-work/lead-capture",
  "faq-chatbot": "/solutions/look-after-customers/website-chatbot",
};
