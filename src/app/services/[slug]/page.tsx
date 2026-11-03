import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { FaqSection } from "@/components/FaqSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InterestButton } from "@/components/ui/InterestButton";
import { Button } from "@/components/ui/Button";
import { NodeIcon } from "@/components/ui/workflow-icons";
import { Check } from "@/components/ui/icons";
import { CATEGORIES, SERVICES, getService, serviceInfo } from "@/lib/services";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Every service page is known at build time; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata(`/services/${service.slug}`, service.metaTitle, service.metaDescription);
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const automation = serviceInfo(service);
  const path = `/services/${service.slug}`;
  const category = CATEGORIES.find((c) => c.id === service.category)!;
  // Same-category solutions first, then others - four cards, so the section
  // stays scannable now that there are 17 solutions.
  const related = [
    ...SERVICES.filter((s) => s.category === service.category && s.slug !== service.slug),
    ...SERVICES.filter((s) => s.category !== service.category),
  ].slice(0, 4);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name: service.metaTitle,
        alternateName: automation.name,
        description: service.metaDescription,
        url: `${SITE_URL}${path}`,
        serviceType: automation.name,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Australia" },
      },
      breadcrumbList([
        ["Solutions", "/services"],
        [automation.name, path],
      ]),
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
        <section aria-labelledby="service-title" className="pt-32 pb-16 sm:pt-40 lg:pb-24">
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                <li><Link href="/" className="rounded hover:text-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/services" className="rounded hover:text-ink">Solutions</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={`/services#${category.id}`} className="rounded hover:text-ink">{category.label}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-2">{automation.name}</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
                  <NodeIcon id={automation.icon} active className="size-4" />
                  {service.eyebrow}
                </p>
                <h1
                  id="service-title"
                  className="mt-5 text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
                >
                  {service.h1}
                </h1>
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
                  {service.intro}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <InterestButton interest={automation.name} href="#discovery-form" size="lg">
                    {automation.cta}
                  </InterestButton>
                  <Button href="/#pricing" variant="secondary" size="lg">
                    See pricing
                  </Button>
                </div>
              </div>

              <aside className="rounded-2xl border border-line bg-surface p-6 sm:p-7 lg:col-span-5">
                <p className="text-xs font-semibold text-ink-3">{automation.customBuild ? "Pricing" : "Runs on"}</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {automation.planLabel}
                </p>
                <p className="mt-5 text-xs font-semibold text-ink">Includes</p>
                <ul className="mt-3 grid gap-2">
                  {automation.includes.map((line) => (
                    <li key={line} className="flex gap-2.5 text-sm leading-5 text-ink-2">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-action" />
                      {line}
                    </li>
                  ))}
                </ul>
                {automation.suitableFor && (
                  <>
                    <p className="mt-5 text-xs font-semibold text-ink">Suitable for</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {automation.suitableFor.map((s) => (
                        <li key={s} className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-ink-2">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </aside>
            </div>
          </Container>
        </section>

        <section aria-labelledby="problems-title" className="border-t border-line py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading id="problems-title" eyebrow="The problem" title={service.problemTitle} />
            </div>
            <ul className="grid gap-4 lg:col-span-7">
              {service.problems.map((p) => (
                <li key={p} className="border-t-2 border-ink pt-4 text-pretty text-lg leading-relaxed text-ink-2">
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="how-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="how-title" eyebrow="How it works" title={`How the ${automation.name} works.`} />
            <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {service.steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
                  <span className="flex size-7 items-center justify-center rounded-full border border-line-strong bg-paper text-xs font-semibold text-ink tabular-nums">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-pretty text-base leading-relaxed text-ink-3">
              NegiFlow designs, configures, integrates and tests the workflow before launch, then monitors it
              and optimises it every month.{" "}
              <Link href="/#how-it-works" className="font-medium text-action-ink underline decoration-action/30 underline-offset-4 hover:decoration-action">
                See our process
              </Link>
              .
            </p>
          </Container>
        </section>

        <FaqSection items={service.faqs} title={`${automation.name} questions.`} />

        <section aria-labelledby="related-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="related-title" eyebrow="More solutions" title="Other solutions we build." />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s) => {
                const a = serviceInfo(s);
                return (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                    >
                      <NodeIcon id={a.icon} active className="size-5" />
                      <span className="mt-4 font-semibold text-ink">{a.name}</span>
                      <span className="mt-1 text-pretty text-sm leading-6 text-ink-2">{a.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>

        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
