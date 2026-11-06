import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { ProductGrid } from "@/components/catalogue";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check } from "@/components/ui/icons";
import { getIndustry, industryPath, productBySlug } from "@/lib/catalogue";
import { GUIDES, getGuide } from "@/lib/guides";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata(`/guides/${guide.slug}`, guide.metaTitle, guide.metaDescription);
}

const DATE = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const related = guide.related.map((s) => productBySlug(s)).filter((p) => p !== undefined);
  const industry = guide.industry ? getIndustry(guide.industry) : undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Guides", "/guides"],
        [guide.title, path],
      ]),
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        datePublished: guide.published,
        url: `${SITE_URL}${path}`,
        author: { "@type": "Person", name: "Jesh Negi", url: "https://jeshnegi.com" },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <article aria-labelledby="guide-title">
          <header className="pt-32 pb-12 sm:pt-40">
            <Container>
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                  <li><Link href="/" className="rounded hover:text-ink">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/guides" className="rounded hover:text-ink">Guides</Link></li>
                </ol>
              </nav>
              <h1
                id="guide-title"
                className="mt-10 max-w-4xl text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl"
              >
                {guide.title}
              </h1>
              <p className="mt-6 text-sm text-ink-3">
                By Jesh Negi · <time dateTime={guide.published}>{DATE.format(new Date(guide.published))}</time> ·{" "}
                {guide.readMinutes} min read
              </p>
            </Container>
          </header>

          <div className="border-t border-line py-16 lg:py-20">
            <Container>
              <div className="max-w-2xl">
                {guide.sections.map((section, i) => (
                  <section key={section.heading ?? i} className={i === 0 ? undefined : "mt-12"}>
                    {section.heading && (
                      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{section.heading}</h2>
                    )}
                    {section.bullets && (
                      <ul className="mt-5 grid gap-3">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-pretty text-lg leading-relaxed text-ink-2">
                            <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-action" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.paragraphs?.map((p) => (
                      <p key={p} className="mt-5 text-pretty text-lg leading-relaxed text-ink-2 first:mt-0">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
                {industry && (
                  <p className="mt-12 border-t border-line pt-6 text-ink-2">
                    More for {industry.name.toLowerCase()}:{" "}
                    <Link
                      href={industryPath(industry)}
                      className="text-ink underline decoration-action underline-offset-4"
                    >
                      see the solutions
                    </Link>
                    .
                  </p>
                )}
              </div>
            </Container>
          </div>
        </article>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="border-t border-line py-20 lg:py-28">
            <Container>
              <SectionHeading id="related-title" eyebrow="Mentioned in this guide" title="The solutions behind it." />
              <ProductGrid products={related} />
            </Container>
          </section>
        )}

        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
