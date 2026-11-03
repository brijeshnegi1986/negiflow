export const SITE_URL = "https://negiflow.com";
export const SITE_NAME = "NegiFlow";
export const CONTACT_EMAIL = "hello@negiflow.com";
export const APP_LOGIN_URL = "https://console.negiflow.com/login";

export const DISCOVERY_HREF = "/#discovery";
export const DISCOVERY_FORM_HREF = "/#discovery-form";

// The public scheduling page. Neither secret nor environment-specific, so it
// belongs here with the other public endpoints rather than in an env var,
// where a missing NEXT_PUBLIC_ value would drop the CTA out of the client
// components only and leave the site inconsistent.
export const BOOKING_URL = "https://cal.com/negiflow/discovery";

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
