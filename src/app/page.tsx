import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/Navigation";
import { HeroSequence } from "@/components/HeroSequence";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCT_FAQS } from "@/lib/productFaq";
import { productBySlug } from "@/lib/products";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const product = productBySlug("automated-social-posts")!;

/* The homepage spotlights the product and hands off to its page for the
 * detail, rather than repeating it section by section. A second product
 * gets its own spotlight here without the page needing a redesign. */

const STEPS = [
  {
    n: "1",
    title: "Set up your brand",
    body: "Who's speaking, who you're talking to, and what you post about.",
  },
  {
    n: "2",
    title: "Give it an idea",
    body: "A line is enough. You get a post for each channel, sized for that channel.",
  },
  {
    n: "3",
    title: "Approve and schedule",
    body: "Change whatever you like, approve it, then pick when it goes out.",
  },
];

const PRINCIPLES = [
  "You approve everything before it goes anywhere.",
  "It writes in your voice, not a generic one.",
  "We're plain about what it can and can't do yet.",
  "Built in Australia, priced in Australian dollars.",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/logo-mark-light.svg`,
      },
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
      description:
        "NegiFlow makes AI products for small businesses. The AI does the busywork, and the customer approves what matters.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: product.fullName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/${product.slug}`,
      description: product.tagline,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: PRODUCT_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action"
      >
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />

      <main id="main">
        <div id="top" />

        {/* Product spotlight */}
        <section aria-labelledby="hero-title" className="pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              {product.fullName}
            </p>
            <h1
              id="hero-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4rem]"
            >
              One idea. A post for every channel. You approve it.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              NegiFlow writes your social posts for LinkedIn, Facebook and Instagram in your
              business&rsquo;s own voice. Nothing publishes until you&rsquo;ve read it and said yes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={product.signUpUrl} size="lg">
                Start free
              </Button>
              <Button href={`/${product.slug}`} variant="secondary" size="lg" icon={false}>
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-sm text-ink-3">Free plan. No card needed.</p>

            {/* The product's own review screen, not a mock-up of one. It
                carries the whole idea in a single frame: a draft, the claim
                check that ran against the brand, and the approve button that
                is the only way it goes anywhere. */}
            <div className="mt-14 lg:mt-16">
              <HeroSequence />
            </div>
          </Container>
        </section>

        {/* Three steps, then hand off to the product page */}
        <section
          id="how-it-works"
          aria-labelledby="steps-title"
          className="scroll-mt-24 border-t border-line py-20 lg:py-28"
        >
          <Container>
            <SectionHeading
              id="steps-title"
              eyebrow="How it works"
              title="Set it up once, then it&rsquo;s a sentence and a read-through."
              split
            />
            <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
              {STEPS.map((step) => (
                <Reveal key={step.n} y={8} as="li">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-paper-alt font-mono text-sm font-semibold text-ink tabular-nums">
                    {step.n}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-2">{step.body}</p>
                </Reveal>
              ))}
            </ol>
            {/* The real thing, after the explanation of it. */}
            <figure className="mt-16">
              <div className="overflow-hidden rounded-2xl border border-navy/15 shadow-[0_40px_80px_-48px_rgba(15,23,43,0.6)]">
                <Image
                  src="/product/post-in-review.png"
                  alt="The NegiFlow posts board. Two posts sit in a To review column, one open beside it showing the full LinkedIn draft written as Harbour Lane Bakery, with Reject and Approve buttons at the bottom."
                  width={1280}
                  height={900}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-sm text-ink-3">
                Example. Posts waiting to be read, and the one open for approval.
              </figcaption>
            </figure>
            <div className="mt-12">
              <Button href={`/${product.slug}`} variant="tertiary" icon={false}>
                See the full tour
              </Button>
            </div>
          </Container>
        </section>

        {/* The company's one idea, shown through the product */}
        <section aria-labelledby="control-title" className="on-dark bg-navy py-20 text-ink lg:py-28">
          <Container>
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-3">You stay in charge</p>
              <h2
                id="control-title"
                className="mt-3 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl"
              >
                AI that asks before it acts.
              </h2>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-ink-2">
                Most AI tools sell you the version where you stop paying attention. This one waits.
                Every post sits until you&rsquo;ve read it, claims it can&rsquo;t back up get
                flagged before you can approve them, and nothing you write here trains anyone&rsquo;s
                model.
              </p>
              <div className="mt-9">
                <Button href={`/${product.slug}`} variant="secondary" icon={false}>
                  How that works
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Pricing teaser. Figures live on the console, never typed here. */}
        <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 py-20 lg:py-28">
          <Container>
            <SectionHeading
              id="pricing-title"
              eyebrow="Pricing"
              title="Start on the free plan."
              intro={
                <p>
                  No card, and no end date. Paid plans add more brands, more channels and your own
                  AI key. Prices are in Australian dollars, and there&rsquo;s no GST.
                </p>
              }
              split
            />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={product.signUpUrl} size="lg">
                Start free
              </Button>
              <Button href="https://console.negiflow.com/pricing" variant="secondary" size="lg">
                See the plans
              </Button>
            </div>
          </Container>
        </section>

        {/* Company band */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="scroll-mt-24 border-t border-line py-20 lg:py-28"
        >
          <Container>
            <SectionHeading
              id="about-title"
              eyebrow="NegiFlow"
              title="AI products for small businesses."
              intro={
                <p>
                  The AI does the busywork; you make the calls. Automated Social Post is the first
                  product, and the way it behaves is how the rest will behave.
                </p>
              }
              split
            />
            <ul className="mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((line) => (
                <li key={line} className="text-pretty leading-relaxed text-ink-2">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-pretty leading-relaxed text-ink-2">
              We also build custom automations for businesses with repetitive manual work, scoped
              and quoted one at a time.{" "}
              <Link
                href="/services"
                className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
              >
                See what that involves
              </Link>
              .
            </p>
          </Container>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Before you start." />
            <div className="mt-12 max-w-3xl">
              {PRODUCT_FAQS.map((faq) => (
                <details key={faq.q} className="group border-b border-line py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-semibold text-ink">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-ink-2">{faq.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* Final call to action */}
        <section aria-labelledby="cta-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <div className="max-w-3xl">
              <h2
                id="cta-title"
                className="text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Write your first post today.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
                Set your brand up, give it an idea, and read what comes back. Whether it goes
                anywhere is up to you.
              </p>
              <div className="mt-9">
                <Button href={product.signUpUrl} size="lg">
                  Start free
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
