import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { DiscoverySection } from "@/components/DiscoverySection";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/icons";
import { GUIDES } from "@/lib/guides";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { GUIDES_PATH, guidePath } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(
  GUIDES_PATH,
  "Automation Guides for Small Businesses",
  "Plain, practical guides to automating the admin in a small business: where to start, what it looks like and what stays with you.",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Guides", GUIDES_PATH]]),
    {
      "@type": "ItemList",
      name: "NegiFlow guides",
      itemListElement: GUIDES.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/guides/${g.slug}`,
        name: g.title,
      })),
    },
  ],
};

export default function GuidesPage() {
  return (
    <PageShell structuredData={structuredData}>
        <section aria-labelledby="guides-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              Guides
            </p>
            <h1
              id="guides-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Practical guides to getting the admin off your plate.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Where to start, what automation actually looks like, and what stays with you. No
              jargon, no hype.
            </p>
          </Container>
        </section>

        <section aria-label="All guides" className="border-t border-line py-16 lg:py-20">
          <Container>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={guidePath(g.slug)}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong sm:p-7"
                  >
                    <p className="text-xs font-medium text-ink-3">{g.readMinutes} min read</p>
                    <h2 className="mt-3 text-xl font-semibold text-ink">{g.title}</h2>
                    <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{g.summary}</p>
                    <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-action-ink">
                      Read the guide
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <DiscoverySection />
    </PageShell>
  );
}
