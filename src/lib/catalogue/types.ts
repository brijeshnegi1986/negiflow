import type { NodeIconId } from "@/components/ui/workflow-icons";

/** What a visitor can do with a product today. The rules for each are in
 * AGENTS.md section 6: only `available` may be described as ready to use. */
export type ProductStatus = "available" | "custom-build" | "in-development";

/** The four groups of work, named for the outcome rather than the
 * department. Industries are a separate way in (industries.ts) that point
 * back to these solutions instead of listing products of their own. */
export type CategoryId = "get-found" | "win-more-work" | "look-after-customers" | "run-the-business";

/** Tools a product page may name. Each is a common tool with a public API
 * that a custom build can connect to; naming one is not a claim of a
 * partnership. Add to this list only after checking the tool's API. */
export const INTEGRATIONS = [
  "Gmail",
  "Outlook",
  "Google Calendar",
  "Google Sheets",
  "Google Drive",
  "Slack",
  "WhatsApp",
  "HubSpot",
  "Xero",
  "QuickBooks",
  "Stripe",
  "Square",
  "Shopify",
  "WooCommerce",
  "Facebook",
  "Instagram",
  "LinkedIn",
  "Website forms",
  "Your CRM",
  "Your phone system",
] as const;

export type Integration = (typeof INTEGRATIONS)[number];

type ProductBase = {
  /** URL segment: /solutions/<category>/<slug>. Unique across the catalogue. */
  slug: string;
  /** Exactly as in the product catalogue. Unique across the catalogue. */
  name: string;
  category: CategoryId;
  status: ProductStatus;
  icon: NodeIconId;
  /** One sentence for cards and menus, about 110 characters at most. */
  summary: string;
};

/** A product with its own page elsewhere on the site (Automated Social Post). */
export type LinkedProduct = ProductBase & { href: string };

/** A product whose page is generated at /solutions/<category>/<slug>. */
export type PagedProduct = ProductBase & {
  href?: undefined;
  /** Under 60 characters. " — NegiFlow" is added by the layout. */
  metaTitle: string;
  /** Under 160 characters. */
  metaDescription: string;
  /** The detailed explanation: two to four sentences. */
  description: string;
  /** Three or four business problems it solves. */
  problems: string[];
  /** Four to six key features, as short phrases. */
  features: string[];
  /** Three or four benefits, one sentence each. */
  benefits: string[];
  /** An example workflow, exactly four steps. */
  workflow: { title: string; body: string }[];
  integrations: Integration[];
  faqs?: { q: string; a: string }[];
};

export type Product = LinkedProduct | PagedProduct;

/** An industry landing page. It speaks the industry's language and links to
 * solutions from the catalogue, each with an example from that industry. */
export type Industry = {
  slug: string;
  name: string;
  icon: NodeIconId;
  /** One sentence for cards and menus, about 110 characters at most. */
  summary: string;
  /** Under 60 characters. */
  metaTitle: string;
  /** Under 160 characters. */
  metaDescription: string;
  h1: string;
  intro: string;
  /** Four everyday headaches, in the industry's own words. */
  headaches: string[];
  /** Solution slugs from the catalogue, each with an industry example. */
  solutions: { slug: string; example: string }[];
  faqs: { q: string; a: string }[];
};
