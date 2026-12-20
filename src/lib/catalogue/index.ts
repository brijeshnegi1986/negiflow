import { GET_FOUND_PRODUCTS } from "./get-found";
import { WIN_MORE_WORK_PRODUCTS } from "./win-more-work";
import { LOOK_AFTER_CUSTOMERS_PRODUCTS } from "./look-after-customers";
import { RUN_THE_BUSINESS_PRODUCTS } from "./run-the-business";
import { INDUSTRIES } from "./industries";
import { CATEGORIES } from "./categories";
import type { CategoryId, Industry, PagedProduct, Product } from "./types";

export * from "./types";
export * from "./categories";
export { INDUSTRIES } from "./industries";

/* The solutions catalogue: every solution NegiFlow offers or builds, in
 * catalogue order, grouped into four kinds of work. It drives the Solutions
 * menu, the solution and industry pages, the enquiry form, the sitemap and
 * llms.txt. A solution's status decides how it may be described; see
 * AGENTS.md section 6. */
export const PRODUCTS: Product[] = [
  ...GET_FOUND_PRODUCTS,
  ...WIN_MORE_WORK_PRODUCTS,
  ...LOOK_AFTER_CUSTOMERS_PRODUCTS,
  ...RUN_THE_BUSINESS_PRODUCTS,
];

export const PAGED_PRODUCTS = PRODUCTS.filter((p): p is PagedProduct => p.href === undefined);

/** What the enquiry form offers, and all the enquiry endpoint accepts:
 *  everything except available products, which visitors sign up for
 *  themselves. */
export const ENQUIRY_PRODUCTS = PRODUCTS.filter((p) => p.status !== "available");

export function isEnquiryProduct(name: string) {
  return ENQUIRY_PRODUCTS.some((p) => p.name === name);
}

import { INDUSTRIES_PATH, SOLUTIONS_PATH } from "../routes";
export { CUSTOM_AGENTS_PATH, INDUSTRIES_PATH, SOLUTIONS_PATH } from "../routes";

export function categoryPath(id: CategoryId) {
  return `${SOLUTIONS_PATH}/${id}`;
}

export function productPath(product: Product) {
  return product.href ?? `${categoryPath(product.category)}/${product.slug}`;
}

export function industryPath(industry: Industry) {
  return `${INDUSTRIES_PATH}/${industry.slug}`;
}

export function getCategory(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}

export function productsInCategory(id: CategoryId) {
  return PRODUCTS.filter((p) => p.category === id);
}

export function getPagedProduct(category: string, slug: string) {
  return PAGED_PRODUCTS.find((p) => p.category === category && p.slug === slug);
}

export function productBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function productByName(name: string) {
  return PRODUCTS.find((p) => p.name === name);
}

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}

/** An industry's solutions, each carrying the industry's own example as its
 * summary so the standard product card can show it. */
export function industrySolutions(industry: Industry): Product[] {
  return industry.solutions.map(({ slug, example }) => ({ ...productBySlug(slug)!, summary: example }));
}

/** Industries that point to a solution, for "Good fit for" links. */
export function industriesFor(product: Product) {
  return INDUSTRIES.filter((i) => i.solutions.some((s) => s.slug === product.slug));
}

export { LEGACY_SERVICE_REDIRECTS } from "./legacy-redirects";
