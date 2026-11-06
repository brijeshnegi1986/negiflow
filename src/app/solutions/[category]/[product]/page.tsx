import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FaqSection } from "@/components/FaqSection";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProductCard, StatusBadge } from "@/components/catalogue";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { NodeIcon } from "@/components/ui/workflow-icons";
import { Check } from "@/components/ui/icons";
import {
  SOLUTIONS_PATH,
  PAGED_PRODUCTS,
  PRODUCTS,
  STATUS_META,
  categoryPath,
  getCategory,
  getPagedProduct,
  industriesFor,
  industryPath,
  productPath,
} from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { BOOKING_URL, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGED_PRODUCTS.map((p) => ({ category: p.category, product: p.slug }));
}

type Props = { params: Promise<{ category: string; product: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product: slug } = await params;
  const product = getPagedProduct(category, slug);
  if (!product) return {};
  return pageMetadata(productPath(product), product.metaTitle, product.metaDescription);
}

/** Every product a visitor can enquire about or register interest in. */
const ENQUIRY_OPTIONS = PRODUCTS.filter((p) => p.status !== "available").map((p) => p.name);

export default async function ProductPage({ params }: Props) {
  const { category: categoryId, product: slug } = await params;
  const product = getPagedProduct(categoryId, slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const industries = industriesFor(product);
  const path = productPath(product);
  const status = STATUS_META[product.status];
  const interest = product.status === "in-development";
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  ).slice(0, 4);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name: product.name,
        description: product.metaDescription,
        url: `${SITE_URL}${path}`,
        serviceType: category.label,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumbList([
        ["Solutions", SOLUTIONS_PATH],
        [category.label, categoryPath(category.id)],
        [product.name, path],
      ]),
      ...(product.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: product.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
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
        <section aria-labelledby="product-title" className="pt-32 pb-16 sm:pt-40 lg:pb-24">
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                <li><Link href="/" className="rounded hover:text-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={SOLUTIONS_PATH} className="rounded hover:text-ink">Solutions</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={categoryPath(category.id)} className="rounded hover:text-ink">{category.label}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-2">{product.name}</li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
                  <NodeIcon id={product.icon} active className="size-4" />
                  {category.label}
                </p>
                <h1
                  id="product-title"
                  className="mt-5 text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
                >
                  {product.name}
                </h1>
                <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-ink sm:text-2xl">{product.summary}</p>
                <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">{product.description}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="#enquire" size="lg" icon={false}>
                    {status.cta}
                  </Button>
                  <Button href={BOOKING_URL} variant="secondary" size="lg" icon={false}>
                    Book a free automation check
                  </Button>
                </div>
              </div>

              <aside className="rounded-2xl border border-line bg-surface p-6 sm:p-7 lg:col-span-5">
                <p className="text-xs font-semibold text-ink-3">Availability</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <StatusBadge status={product.status} />
                  <span className="text-sm text-ink-2">{status.note}</span>
                </div>
                <p className="mt-6 text-xs font-semibold text-ink">Can connect to</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {product.integrations.map((tool) => (
                    <li key={tool} className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-ink-2">
                      {tool}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-5 text-ink-3">
                  Examples. We confirm what your own tools allow during discovery.
                </p>
                {industries.length > 0 && (
                  <>
                    <p className="mt-6 text-xs font-semibold text-ink">Good fit for</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {industries.map((i) => (
                        <li key={i.slug}>
                          <Link
                            href={industryPath(i)}
                            className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                          >
                            {i.name}
                          </Link>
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
              <SectionHeading id="problems-title" eyebrow="The problem" title="What it solves." />
            </div>
            <ul className="grid gap-4 lg:col-span-7">
              {product.problems.map((p) => (
                <li key={p} className="border-t-2 border-ink pt-4 text-pretty text-lg leading-relaxed text-ink-2">
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="features-title" className="border-t border-line py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading id="features-title" eyebrow="Key features" title="What's included." />
              <ul className="mt-10 grid gap-3">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-pretty leading-relaxed text-ink-2">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-action" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading id="benefits-title" eyebrow="Benefits" title="What changes for you." />
              <ul className="mt-10 grid gap-4">
                {product.benefits.map((b) => (
                  <li key={b} className="border-t border-line pt-4 text-pretty leading-relaxed text-ink-2">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section aria-labelledby="workflow-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="workflow-title" eyebrow="Example workflow" title="How it could work in your business." />
            <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {product.workflow.map((step, i) => (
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
              Every build is shaped around your process during discovery, so the steps above are an
              example. We test it on real scenarios before launch, then monitor and improve it each
              month.{" "}
              <Link href="/#how-it-works" className="font-medium text-action-ink underline decoration-action/30 underline-offset-4 hover:decoration-action">
                See how we work
              </Link>
              .
            </p>
          </Container>
        </section>

        {product.faqs?.length ? <FaqSection items={product.faqs} title={`${product.name} questions.`} /> : null}

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="border-t border-line py-20 lg:py-28">
            <Container>
              <SectionHeading id="related-title" eyebrow={category.label} title="Related automations." />
              <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {related.map((p) => (
                  <li key={p.slug}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-24 border-t border-line bg-paper-alt/50 py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-action-ink">{status.label}</p>
              <h2
                id="enquire-title"
                className="mt-4 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
              >
                {interest ? `Register interest in ${product.name}.` : `Enquire about ${product.name}.`}
              </h2>
              <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-2">
                {interest
                  ? "It isn't available yet. Leave your details and we'll tell you when it's ready to try."
                  : "Tell us a little about your business and what you need. We'll reply personally with how we'd build it and what it would cost."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm intent={interest ? "interest" : "enquiry"} automation={product.name} options={ENQUIRY_OPTIONS} />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
