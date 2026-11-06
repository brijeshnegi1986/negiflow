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

/** NegiFlow's social profiles, shown in the footer and listed as sameAs in the
 *  homepage's Organization structured data. */
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/negiflow/" },
  { label: "Facebook", href: "https://www.facebook.com/negiflowcom/" },
  { label: "Instagram", href: "https://www.instagram.com/negiflow_com/" },
  { label: "Threads", href: "https://www.threads.com/@negiflow_com" },
];

// The one published price for custom automation work. Every mention on the
// site reads from here. No named plans or tiers for custom work (AGENTS.md).
export const CUSTOM_PRICING = {
  monthly: "$299",
  setup: "$750",
  /** One line for cards, notes and FAQs. */
  summary: "Custom automation starts from $299 a month, plus setup from $750. Prices in AUD, no GST.",
  terms: "Month to month, no lock-in contract.",
  /** Always say this beside the custom price, so nobody reads it as the
      Automated Social Post price. Those plans come from the platform. */
  socialNote: "Automated Social Post is priced separately, with its own plans including a free one.",
} as const;

// Automation is the business and leads the header. "Solutions" opens the
// catalogue menu (see Navigation), which also lists the industry pages.
// Automated Social Post has no header link of its own: it's the first item
// under Get found in that menu, with a homepage section and a footer link.
export const NAV_LINKS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
];

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
