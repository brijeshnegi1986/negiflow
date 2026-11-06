import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { CustomAutomationBand } from "@/components/CustomAutomationBand";
import { IndustryGrid } from "@/components/catalogue";
import { Container } from "@/components/ui/Container";
import { INDUSTRIES, INDUSTRIES_PATH, SOLUTIONS_PATH, industryPath } from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  INDUSTRIES_PATH,
  "Automation by Industry",
  "Automation for trades, clinics, real estate, ecommerce and agencies, explained with examples from each kind of business.",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Industries", INDUSTRIES_PATH]]),
    {
      "@type": "ItemList",
      name: "Industries NegiFlow works with",
      itemListElement: INDUSTRIES.map((i, n) => ({
        "@type": "ListItem",
        position: n + 1,
        url: `${SITE_URL}${industryPath(i)}`,
        name: i.name,
      })),
    },
  ],
};

export default function IndustriesPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="industries-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              Industries
            </p>
            <h1
              id="industries-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Automation for the way your industry works.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Pick your kind of business to see the admin we can take off your plate, with examples
              you&rsquo;ll recognise. Every solution is built around your process, and you approve
              what it does.
            </p>
          </Container>
        </section>

        <section aria-label="Industries" className="border-t border-line py-16 lg:py-20">
          <Container>
            <IndustryGrid industries={INDUSTRIES} />
            <p className="mt-10 text-pretty text-ink-2">
              Don&rsquo;t see yours?{" "}
              <Link href={SOLUTIONS_PATH} className="text-ink underline decoration-action underline-offset-4">
                Browse all solutions
              </Link>
              .
            </p>
          </Container>
        </section>

        <CustomAutomationBand />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
