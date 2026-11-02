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

// Custom automation ("Solutions") is a secondary line and lives in the
// footer and the About band, not the header (strategy doc, D1).
export const NAV_LINKS = [
  { label: "Automated Social Post", href: "/automated-social-posts" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
];

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
