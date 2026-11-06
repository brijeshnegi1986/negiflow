import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { CustomAutomationBand } from "@/components/CustomAutomationBand";
import { IndustryGrid, ProductGrid, StatusBadge } from "@/components/catalogue";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/icons";
import {
  SOLUTIONS_PATH,
  CATEGORIES,
  INDUSTRIES,
  PRODUCTS,
  STATUS_META,
  categoryPath,
  productPath,
  productsInCategory,
} from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  SOLUTIONS_PATH,
  "Automation Solutions for Small Businesses",
  "Solutions from NegiFlow to get found, win more work, look after customers and run the business. Automated Social Post is ready to use; we build the rest for you.",
);

const STATUSES_IN_USE = [...new Set(PRODUCTS.map((p) => p.status))];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Solutions", SOLUTIONS_PATH]]),
    {
      "@type": "ItemList",
      name: "NegiFlow solutions",
      itemListElement: PRODUCTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${productPath(p)}`,
        name: p.name,
      })),
    },
  ],
};

export default function AutomationsPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="automations-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              Solutions
            </p>
            <h1
              id="automations-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Automation for every part of a small business.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Pick the kind of work you want off your plate: getting found, winning work, looking
              after customers or running the business. Automated Social Post is ready to use today.
              We build the rest around how your business works, and you approve what they do.
            </p>
            <dl className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {STATUSES_IN_USE.map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <dt>
                    <StatusBadge status={s} />
                  </dt>
                  <dd className="text-sm text-ink-3">{STATUS_META[s].note}</dd>
                </div>
              ))}
            </dl>
            <nav aria-label="Solution groups" className="mt-8 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  href={`#${c.id}`}
                  className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  {c.label}
                </Link>
              ))}
            </nav>
          </Container>
        </section>

        {CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="scroll-mt-24 border-t border-line py-16 lg:py-20"
          >
            <Container>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id={`${category.id}-title`} className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                    {category.label}
                  </h2>
                  <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">{category.description}</p>
                </div>
                <Link
                  href={categoryPath(category.id)}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-action-ink"
                >
                  See all: {category.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <ProductGrid products={productsInCategory(category.id)} />
            </Container>
          </section>
        ))}

        <section
          id="industries"
          aria-labelledby="industries-title"
          className="scroll-mt-24 border-t border-line py-16 lg:py-20"
        >
          <Container>
            <h2 id="industries-title" className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              By industry
            </h2>
            <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
              The same solutions, explained with examples from your kind of business.
            </p>
            <IndustryGrid industries={INDUSTRIES} />
          </Container>
        </section>

        <CustomAutomationBand />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
