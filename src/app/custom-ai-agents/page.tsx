import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { FaqSection } from "@/components/FaqSection";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { SOLUTIONS_PATH, CATEGORIES, categoryPath } from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { BOOKING_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/custom-ai-agents",
  "Custom AI Agents and Automation Services",
  "NegiFlow finds where AI fits in your business, then designs, builds and runs custom AI agents and workflows around the tools you already use.",
);

const WHAT_WE_DO = [
  {
    title: "Find where AI fits",
    body: "We look at how the work moves through your business and point out the repetitive steps worth automating, and the ones that should stay with your team.",
  },
  {
    title: "Design the workflow",
    body: "We map each step, decide where AI helps and where a person approves, and agree the design with you before we build anything.",
  },
  {
    title: "Build and connect",
    body: "We build the agents and workflows, connect them to the tools you already run, and test them on real scenarios.",
  },
  {
    title: "Run and improve",
    body: "Once it's live we monitor it, fix what breaks and improve it each month.",
  },
];

// Examples, not a fixed catalogue (AGENTS.md section 6).
const EXAMPLES = [
  "AI receptionists",
  "Virtual assistants for the owner",
  "Research and market summaries",
  "Daily planning and reminders",
  "Agents for one specific process",
  "Workflows across several tools",
  "Internal knowledge workflows",
  "Business process automation",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Custom AI agents", "/custom-ai-agents"]]),
    {
      "@type": "Service",
      "@id": `${SITE_URL}/custom-ai-agents#service`,
      name: "Custom AI agents and automation",
      serviceType: "Business process automation",
      url: `${SITE_URL}/services`,
      provider: { "@id": `${SITE_URL}/#organization` },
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
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              Custom AI agents
            </p>
            <h1
              id="services-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Custom AI agents and workflows, built around your business.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              When the work you want to automate isn&rsquo;t in our catalogue, or runs across several
              parts of the business, we build it for you. We find where AI would help, design and
              build the agents and workflows, and keep them running.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#discovery-form" size="lg" icon={false}>
                Describe your workflow
              </Button>
              <Button href={BOOKING_URL} variant="secondary" size="lg" icon={false}>
                Book a free automation check
              </Button>
            </div>
          </Container>
        </section>

        <section aria-labelledby="what-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="what-title" eyebrow="What we do" title="From the first conversation to running it every month." />
            <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {WHAT_WE_DO.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
                  <span className="flex size-7 items-center justify-center rounded-full border border-line-strong bg-paper text-xs font-semibold text-ink tabular-nums">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="examples-title" className="border-t border-line py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading id="examples-title" eyebrow="Examples" title="The kind of work we build." />
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
                These are examples. If the work repeats and follows rules you could explain to a new
                starter, it&rsquo;s worth talking about.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="flex flex-wrap gap-2">
                {EXAMPLES.map((e) => (
                  <li key={e} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink-2">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-sm font-semibold text-ink">Or start from our solutions</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={categoryPath(c.id)}
                      className="inline-flex items-center gap-1 text-[0.9375rem] font-medium text-action-ink hover:underline"
                    >
                      {c.label}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={SOLUTIONS_PATH} className="mt-4 inline-block text-sm text-ink-3 underline underline-offset-4 hover:text-ink">
                See all solutions
              </Link>
            </div>
          </Container>
        </section>

        <section className="border-t border-line py-12">
          <Container>
            <p className="max-w-3xl text-pretty text-base leading-relaxed text-ink-3">
              Custom work is scoped and quoted one job at a time, after a discovery call, because
              what it takes depends on the tools you already run and how the work moves through them.
              Not sure what fits? Describe the work below and we&rsquo;ll tell you what we&rsquo;d
              suggest.
            </p>
          </Container>
        </section>

        <FaqSection />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
