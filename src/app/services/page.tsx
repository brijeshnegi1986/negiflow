import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { Container } from "@/components/ui/Container";
import { NodeIcon } from "@/components/ui/workflow-icons";
import { ArrowRight } from "@/components/ui/icons";
import { planName } from "@/lib/offerings";
import { SERVICES, automationFor } from "@/lib/services";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/services",
  "AI Automation Services for Australian Businesses",
  "Business automation services from NegiFlow: AI email, booking and invoice automation, review management, content automation and custom AI agents.",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Services", "/services"]]),
    {
      "@type": "ItemList",
      name: "NegiFlow automation services",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/services/${s.slug}`,
        name: automationFor(s).name,
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-on-brand">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="services-title" className="pt-32 pb-20 sm:pt-40 lg:pb-28">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />
              Services
            </p>
            <h1
              id="services-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              AI automation services for Australian businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Each service automates one kind of repetitive work. We design it around your business,
              connect it to the tools you already use, and keep it running. Start with one and add
              more as you go.
            </p>

            <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {SERVICES.map((s) => {
                const a = automationFor(s);
                return (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)] sm:p-7"
                    >
                      <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
                        <NodeIcon id={a.icon} active className="size-5" />
                      </span>
                      <h2 className="mt-5 text-xl font-semibold text-ink">{a.name}</h2>
                      <p className="mt-1 text-sm font-medium text-ink-3">{s.metaTitle}</p>
                      <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{a.summary}</p>
                      <p className="mt-6 flex items-center justify-between gap-3 text-sm">
                        <span className="text-ink-3">{a.planNote ?? `From the ${planName(a.plan)} plan`}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-blue-ink">
                          Learn more
                          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-pretty text-base leading-relaxed text-ink-3">
              Every service runs on one of three plans.{" "}
              <Link href="/#pricing" className="font-medium text-blue-ink underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
                See pricing
              </Link>{" "}
              or{" "}
              <Link href="/#how-it-works" className="font-medium text-blue-ink underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
                how it works
              </Link>
              .
            </p>
          </Container>
        </section>

        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
