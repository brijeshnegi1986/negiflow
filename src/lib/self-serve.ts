import { CONSOLE_DOCS_URL, CONSOLE_LOGIN_URL, SOCIAL_POST_SLUG, selfServePath } from "./routes";

export { selfServePath };

/* Self-serve products: software a visitor signs up for and uses themselves,
 * on the NegiFlow console. Each has its own top-level page (`/<slug>`), a
 * sign-up link and a homepage spotlight.
 *
 * This is not the automation catalogue. The catalogue (lib/catalogue) is the
 * source of truth for every solution NegiFlow offers, including the
 * catalogue entry that links to Automated Social Post; this registry only
 * holds what the self-serve pages need on top of it.
 *
 * Product names are descriptive, never invented: NegiFlow is the brand, and
 * each product is named for what it automates. See AGENTS.md section 6. */

/** Where a self-serve product's pages may appear: `announced` never reaches
 * the navigation or a homepage tile. Separate from the catalogue's statuses. */
export type SelfServeStatus = "available" | "beta" | "announced";

export type SelfServeProduct = {
  /** URL segment: `/<slug>`. */
  slug: string;
  /** Short form, used after the first mention. */
  name: string;
  /** First mention, page titles and metadata. */
  fullName: string;
  status: SelfServeStatus;
  /** One line, for cards and meta descriptions. */
  tagline: string;
  /** Sign-up on the console, tagged with the product. Render it through
   *  SignUpButton so UTM parameters on the current page are carried over. */
  signUpUrl: string;
  docsUrl?: string;
};

function signUpUrl(slug: string) {
  return `${CONSOLE_LOGIN_URL}?product=${slug}`;
}

export const SELF_SERVE_PRODUCTS: SelfServeProduct[] = [
  {
    slug: SOCIAL_POST_SLUG,
    name: "Automated Social Post",
    fullName: "NegiFlow Automated Social Post",
    status: "available",
    tagline:
      "Write, approve and schedule social posts in your business's own voice.",
    signUpUrl: signUpUrl(SOCIAL_POST_SLUG),
    docsUrl: CONSOLE_DOCS_URL,
  },
];

/** Products that may appear in navigation, tiles and the sitemap. */
export const LISTED_SELF_SERVE_PRODUCTS = SELF_SERVE_PRODUCTS.filter((p) => p.status !== "announced");

export function selfServeProductBySlug(slug: string): SelfServeProduct | undefined {
  return SELF_SERVE_PRODUCTS.find((p) => p.slug === slug);
}

function required(slug: string): SelfServeProduct {
  const product = selfServeProductBySlug(slug);
  if (!product) throw new Error(`Self-serve product "${slug}" is missing from SELF_SERVE_PRODUCTS.`);
  return product;
}

/** Automated Social Post, checked once here instead of `!` at every use. */
export const SOCIAL_POST_PRODUCT = required(SOCIAL_POST_SLUG);
