import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import {
  CATEGORIES,
  CUSTOM_AGENTS_PATH,
  INDUSTRIES,
  INDUSTRIES_PATH,
  PAGED_PRODUCTS,
  SOLUTIONS_PATH,
  categoryPath,
  industryPath,
  productPath,
} from "@/lib/catalogue";
import { LISTED_SELF_SERVE_PRODUCTS, selfServePath } from "@/lib/self-serve";
import { ABOUT_PATH, GUIDES_PATH, PRIVACY_PATH, TERMS_PATH, guidePath } from "@/lib/routes";
import { LEGAL_LAST_UPDATED } from "@/lib/legal";
import { GUIDES } from "@/lib/guides";

// Solution and industry pages come from lib/catalogue, legal page dates from
// lib/legal. The homepage omits lastModified: a guessed date is worse than
// none to Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...LISTED_SELF_SERVE_PRODUCTS.map((p) => ({
      url: `${SITE_URL}${selfServePath(p.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}${SOLUTIONS_PATH}`, changeFrequency: "monthly", priority: 0.9 },
    ...CATEGORIES.map((c) => ({
      url: `${SITE_URL}${categoryPath(c.id)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PAGED_PRODUCTS.map((p) => ({
      url: `${SITE_URL}${productPath(p)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}${INDUSTRIES_PATH}`, changeFrequency: "monthly", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({
      url: `${SITE_URL}${industryPath(i)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}${CUSTOM_AGENTS_PATH}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}${ABOUT_PATH}`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}${GUIDES_PATH}`, changeFrequency: "weekly", priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}${guidePath(g.slug)}`,
      lastModified: g.published,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: `${SITE_URL}${PRIVACY_PATH}`,
      lastModified: LEGAL_LAST_UPDATED.privacy,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}${TERMS_PATH}`,
      lastModified: LEGAL_LAST_UPDATED.terms,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
