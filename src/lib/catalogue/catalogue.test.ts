import { describe, expect, it } from "vitest";
import { GUIDES } from "@/lib/guides";
import {
  CATEGORIES,
  CUSTOM_AGENTS_PATH,
  ENQUIRY_PRODUCTS,
  INDUSTRIES,
  INTEGRATIONS,
  LEGACY_SERVICE_REDIRECTS,
  PAGED_PRODUCTS,
  PRODUCTS,
  categoryPath,
  getIndustry,
  isEnquiryProduct,
  productBySlug,
  productPath,
  productsInCategory,
} from "./index";

const DASHES = /[–—]/;

describe("solutions catalogue", () => {
  it("has every category filled", () => {
    for (const c of CATEGORIES) expect(productsInCategory(c.id).length).toBeGreaterThan(0);
  });

  it("uses unique names, slugs and URLs", () => {
    const names = PRODUCTS.map((p) => p.name);
    const slugs = PRODUCTS.map((p) => p.slug);
    const paths = PRODUCTS.map(productPath);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(paths).size).toBe(paths.length);
  });

  // AGENTS.md section 6: only a shipped product with its own live page may
  // be called available, so an unfinished product can't be shown as usable.
  it("only marks products with their own live page as available", () => {
    for (const p of PRODUCTS.filter((x) => x.status === "available")) {
      expect(p.href, p.name).toBeDefined();
    }
  });

  it("gives every solution page the content the template needs", () => {
    for (const p of PAGED_PRODUCTS) {
      expect(p.summary.length, p.name).toBeLessThanOrEqual(110);
      expect(p.metaTitle.length, p.name).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, p.name).toBeLessThanOrEqual(160);
      expect(p.problems.length, p.name).toBeGreaterThanOrEqual(3);
      expect(p.features.length, p.name).toBeGreaterThanOrEqual(4);
      expect(p.benefits.length, p.name).toBeGreaterThanOrEqual(3);
      expect(p.workflow, p.name).toHaveLength(4);
      expect(p.integrations.length, p.name).toBeGreaterThan(0);
      for (const tool of p.integrations) expect(INTEGRATIONS).toContain(tool);
    }
  });

  it("gives every industry page real solutions and the content it needs", () => {
    const slugs = INDUSTRIES.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const i of INDUSTRIES) {
      expect(i.summary.length, i.name).toBeLessThanOrEqual(110);
      expect(i.metaTitle.length, i.name).toBeLessThanOrEqual(60);
      expect(i.metaDescription.length, i.name).toBeLessThanOrEqual(160);
      expect(i.headaches.length, i.name).toBeGreaterThanOrEqual(3);
      expect(i.solutions.length, i.name).toBeGreaterThanOrEqual(3);
      for (const s of i.solutions) expect(productBySlug(s.slug), `${i.name}: ${s.slug}`).toBeDefined();
    }
  });

  it("keeps em and en dashes out of catalogue copy", () => {
    for (const p of PRODUCTS) expect(JSON.stringify(p), p.name).not.toMatch(DASHES);
    for (const c of CATEGORIES) expect(JSON.stringify(c)).not.toMatch(DASHES);
    for (const i of INDUSTRIES) expect(JSON.stringify(i), i.name).not.toMatch(DASHES);
  });

  it("redirects every old solution page to a page that exists", () => {
    const live = new Set([
      ...PRODUCTS.map(productPath),
      ...CATEGORIES.map((c) => categoryPath(c.id)),
      CUSTOM_AGENTS_PATH,
      "/automated-social-posts",
    ]);
    for (const [slug, destination] of Object.entries(LEGACY_SERVICE_REDIRECTS)) {
      expect(live.has(destination), slug).toBe(true);
    }
  });
});

describe("enquiry products", () => {
  it("offers every product a visitor can't sign up for, and nothing else", () => {
    expect(ENQUIRY_PRODUCTS.length).toBeGreaterThan(0);
    for (const p of PRODUCTS) expect(isEnquiryProduct(p.name), p.name).toBe(p.status !== "available");
  });
});

describe("guides", () => {
  // A renamed or removed solution would otherwise vanish from a guide quietly.
  it("only point at solutions and industries that exist", () => {
    for (const guide of GUIDES) {
      for (const slug of guide.related) expect(productBySlug(slug), `${guide.slug} → ${slug}`).toBeDefined();
      if (guide.industry) expect(getIndustry(guide.industry), `${guide.slug} → ${guide.industry}`).toBeDefined();
    }
  });
});
