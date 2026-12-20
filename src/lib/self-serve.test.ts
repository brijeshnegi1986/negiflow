import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LISTED_SELF_SERVE_PRODUCTS, SOCIAL_POST_PRODUCT, selfServePath } from "./self-serve";
import { productBySlug, productPath } from "./catalogue";

describe("self-serve products", () => {
  // The sitemap and navigation link to /<slug> for every listed product.
  it("has a page for every listed product", () => {
    for (const product of LISTED_SELF_SERVE_PRODUCTS) {
      const page = path.join(process.cwd(), "src/app", product.slug, "page.tsx");
      expect(existsSync(page), `${product.fullName}: expected ${page}`).toBe(true);
    }
  });

  it("keeps the catalogue entry for Automated Social Post in step", () => {
    const entry = productBySlug("automated-social-post");
    expect(entry?.name).toBe(SOCIAL_POST_PRODUCT.name);
    expect(entry && productPath(entry)).toBe(selfServePath(SOCIAL_POST_PRODUCT.slug));
    expect(entry?.status).toBe(SOCIAL_POST_PRODUCT.status);
  });
});
