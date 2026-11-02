import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { Container } from "@/components/ui/Container";
import { NodeIcon } from "@/components/ui/workflow-icons";
import { ArrowRight } from "@/components/ui/icons";
import { CATEGORIES, SERVICES, serviceInfo, servicesInCategory } from "@/lib/services";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/services",
  "AI Automation Solutions for Australian Businesses",
  "AI automations, AI agents and chatbots from NegiFlow: email, booking and invoice automation, an AI receptionist, sales and support agents, and WhatsApp bots.",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Solutions", "/services"]]),
    {
      "@type": "ItemList",
      name: "NegiFlow AI solutions",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/services/${s.slug}`,
        name: serviceInfo(s).name,
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="services-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />
              Solutions
            </p>
            <h1
              id="services-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              AI automation solutions for Australian businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Automations, AI agents and chatbots, each designed around your business, connected to the
              tools you already use, and kept running by NegiFlow. Start with one and add more as you go.
            </p>
            <nav aria-label="Solution categories" className="mt-8 flex flex-wrap gap-2">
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
              <h2 id={`${category.id}-title`} className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                {category.label}
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">{category.description}</p>

              <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {servicesInCategory(category.id).map((s) => {
                  const a = serviceInfo(s);
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)] sm:p-7"
                      >
                        <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
                          <NodeIcon id={a.icon} active className="size-5" />
                        </span>
                        <h3 className="mt-5 text-xl font-semibold text-ink">{a.name}</h3>
                        <p className="mt-1 text-sm font-medium text-ink-3">{s.metaTitle}</p>
                        <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{a.summary}</p>
                        <p className="mt-6 flex items-center justify-between gap-3 text-sm">
                          <span className="text-ink-3">{a.customBuild ? "Custom build" : a.planLabel}</span>
                          <span className="inline-flex items-center gap-1 font-medium text-action-ink">
                            Learn more
                            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </section>
        ))}

        <section className="border-t border-line py-12">
          <Container>
            <p className="text-pretty text-base leading-relaxed text-ink-3">
              Core automations run on one of three plans; see{" "}
              <Link href="/#pricing" className="font-medium text-action-ink underline decoration-action/30 underline-offset-4 hover:decoration-action">
                pricing
              </Link>
              . Custom builds are scoped and quoted after a discovery call. Not sure what fits? Describe the
              work below and we&rsquo;ll recommend something.
            </p>
          </Container>
        </section>

        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
