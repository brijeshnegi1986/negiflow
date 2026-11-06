import { APP_LOGIN_URL } from "./site";

/* The product registry. One entry per automation product offered under the
 * NegiFlow brand, driving the navigation, the homepage spotlight, the
 * product pages, the sitemap and llms.txt from a single place, the way
 * services.ts already drives the solution pages.
 *
 * Product names are descriptive, never invented: NegiFlow is the brand, and
 * each product is named for what it automates. See AGENTS.md section 6. */

/** Where a self-serve product's own pages may appear: `announced` never
 * reaches the navigation or a homepage tile. The automation catalogue's
 * statuses are separate (lib/catalogue, AGENTS.md section 6). */
export type ProductStatus = "available" | "beta" | "announced";

export type Product = {
  /** URL segment: `/<slug>`, `/<slug>/pricing`, `/<slug>/faq`. */
  slug: string;
  /** Short form, used after the first mention. */
  name: string;
  /** First mention, page titles and metadata. */
  fullName: string;
  status: ProductStatus;
  /** One line, for cards and meta descriptions. */
  tagline: string;
  /** Sign-up link, carrying the product so the console knows where someone came from. */
  signUpUrl: string;
  docsUrl?: string;
};

/** Sign-up on the console, tagged with the product. Any UTM parameters on
 * the current page are appended at the call site, so attribution survives
 * the move between negiflow.com and console.negiflow.com. */
function signUpUrl(slug: string) {
  return `${APP_LOGIN_URL}?product=${slug}`;
}

export const PRODUCTS: Product[] = [
  {
    slug: "automated-social-posts",
    name: "Automated Social Post",
    fullName: "NegiFlow Automated Social Post",
    status: "available",
    tagline:
      "Write, approve and schedule social posts in your business's own voice.",
    signUpUrl: signUpUrl("automated-social-posts"),
    docsUrl: "https://console.negiflow.com/docs",
  },
];

/** Products that may appear in navigation, tiles and the sitemap. */
export const LISTED_PRODUCTS = PRODUCTS.filter((p) => p.status !== "announced");

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** A "Products" menu only earns its place once there are two. Until then the
 * single product is a direct link (strategy doc, section 3). */
export const SHOW_PRODUCTS_MENU = LISTED_PRODUCTS.length > 1;
