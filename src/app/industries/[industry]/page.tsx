import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FaqSection } from "@/components/FaqSection";
import { DiscoverySection } from "@/components/DiscoverySection";
import { CustomAutomationBand } from "@/components/CustomAutomationBand";
import { ProductGrid } from "@/components/catalogue";
import { CaseStudySection } from "@/components/CaseStudySection";
import { CLINIC_BOOKINGS } from "@/lib/case-studies";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NodeIcon } from "@/components/ui/workflow-icons";
import {
  INDUSTRIES,
  INDUSTRIES_PATH,
  getIndustry,
  industryPath,
  industrySolutions,
  productPath,
} from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { BOOKING_URL, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).industry);
  if (!industry) return {};
  return pageMetadata(industryPath(industry), industry.metaTitle, industry.metaDescription);
}

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).industry);
  if (!industry) notFound();
  const path = industryPath(industry);
  const solutions = industrySolutions(industry);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Industries", INDUSTRIES_PATH],
        [industry.name, path],
      ]),
      {
        "@type": "ItemList",
        name: `Solutions for ${industry.name}`,
        itemListElement: solutions.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${productPath(p)}`,
          name: p.name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: industry.faqs.map((f) => ({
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
        <section aria-labelledby="industry-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                <li><Link href="/" className="rounded hover:text-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={INDUSTRIES_PATH} className="rounded hover:text-ink">Industries</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-2">{industry.name}</li>
              </ol>
            </nav>
            <p className="eyebrow mt-10 inline-flex items-center gap-2 text-ink-3">
              <NodeIcon id={industry.icon} active className="size-4" />
              {industry.name}
            </p>
            <h1
              id="industry-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              {industry.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">{industry.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#solutions" size="lg" icon={false}>
                See the solutions
              </Button>
              <Button href={BOOKING_URL} variant="secondary" size="lg" icon={false}>
                Book a free automation check
              </Button>
            </div>
          </Container>
        </section>

        <section aria-labelledby="headaches-title" className="border-t border-line py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading id="headaches-title" eyebrow="Sound familiar?" title="Where the week goes." />
            </div>
            <ul className="grid gap-4 lg:col-span-7">
              {industry.headaches.map((h) => (
                <li key={h} className="border-t-2 border-ink pt-4 text-pretty text-lg leading-relaxed text-ink-2">
                  {h}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="solutions" aria-labelledby="solutions-title" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading
              id="solutions-title"
              eyebrow={`Solutions for ${industry.name.toLowerCase()}`}
              title="What we can take off your plate."
            />
            <ProductGrid products={solutions} />
          </Container>
        </section>

        {industry.slug === "clinics" && <CaseStudySection study={CLINIC_BOOKINGS} />}
        <FaqSection items={industry.faqs} />
        <CustomAutomationBand />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
