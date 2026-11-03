export const SITE_URL = "https://negiflow.com";
export const SITE_NAME = "NegiFlow";
export const CONTACT_EMAIL = "hello@negiflow.com";
export const APP_LOGIN_URL = "https://console.negiflow.com/login";

export const DISCOVERY_HREF = "/#discovery";
export const DISCOVERY_FORM_HREF = "/#discovery-form";

// A scheduling link (Cal.com, Calendly, Google appointment page…) set via
// NEXT_PUBLIC_BOOKING_URL. Until one is configured, "Book a call" falls back
// to the discovery form so the CTA never dead-ends.
const configuredBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
export const HAS_BOOKING_URL = Boolean(configuredBookingUrl);
export const BOOKING_URL = configuredBookingUrl || DISCOVERY_HREF;

// Automation is the business and leads the header. Automated Social Post
// is one product inside it, so it sits in the nav after the work itself.
export const NAV_LINKS = [
  { label: "Solutions", href: "/services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Automated Social Post", href: "/automated-social-posts" },
  { label: "About", href: "/#about" },
];

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
