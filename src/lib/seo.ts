import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME };

/**
 * Metadata for any page below the homepage. Metadata merges shallowly, so a
 * page that sets openGraph loses the root opengraph-image and would otherwise
 * inherit the homepage's og:url and twitter title — all are restated here.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} — ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_AU",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE] },
  };
}

/** A schema.org BreadcrumbList from [name, path] pairs, starting at Home. */
export function breadcrumbList(trail: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as const, ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path === "/" ? "" : path}`,
    })),
  };
}

/** Serialises JSON-LD safely for an inline script tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/** A schema.org FAQPage from question/answer pairs, for a page's JSON-LD. */
export function faqPage(items: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
