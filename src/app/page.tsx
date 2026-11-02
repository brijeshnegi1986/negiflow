import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/Navigation";
import { ChannelRail } from "@/components/ChannelRail";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Rise } from "@/components/ui/Rise";
import { Check } from "@/components/ui/icons";
import { PRODUCT_FAQS } from "@/lib/productFaq";
import { productBySlug } from "@/lib/products";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const product = productBySlug("automated-social-posts")!;

const STEPS = [
  {
    n: "01",
    title: "Set up your brand",
    body: "Who's speaking, who you're talking to, and what you post about. It reads that every time it writes.",
  },
  {
    n: "02",
    title: "Give it an idea",
    body: "A line is enough. You get a post for every channel you've connected, written to suit each one.",
  },
  {
    n: "03",
    title: "Approve and schedule",
    body: "Change whatever you like, approve it, then post now or drop it on the calendar.",
  },
];

const CONTROL = [
  {
    title: "Nothing goes out unapproved",
    body: "Every post sits and waits for you to read it. Approving is the only thing that sends it anywhere.",
  },
  {
    title: "Claims checked against your brand",
    body: "If an AI draft says something your brand details don't support, it's flagged before you can approve it.",
  },
  {
    title: "Drafts say they're AI-written",
    body: "In the app, an AI draft carries a line asking you to check it first, because it can get things wrong.",
  },
  {
    title: "Your content isn't training data",
    body: "Neither NegiFlow nor the AI providers behind it train models on what you write here.",
  },
];

/* Each line below points at something shipped: brand voice, a version per
 * channel, approval, the claim check, the calendar, brands on paid plans.
 * Nothing here is an outcome claim, because none of them are measured. */
const AUDIENCES = [
  {
    who: "Creators",
    line: "You are the brand, so it has to sound like you.",
    points: [
      "It writes from the way you describe yourself and what you post about.",
      "One idea comes back as a post for each channel, sized for each one.",
      "You read every post before it goes out.",
    ],
  },
  {
    who: "Content publishers",
    line: "A lot going out, and all of it somewhere you can see.",
    points: [
      "The calendar holds the week, so you can see what's queued and move it.",
      "Separate brands on the paid plans, each with its own voice and channels.",
      "Anything half-written stays in review until you're happy with it.",
    ],
  },
  {
    who: "Marketing",
    line: "Nothing reaches a feed without someone signing it off.",
    points: [
      "Claims your brand details don't support are flagged before approval.",
      "Every post waits for a person; there is no unattended mode.",
      "One login per account today, so sign-off happens in one place.",
    ],
  },
  {
    who: "Small business owners",
    line: "No marketing team, and the posting keeps slipping.",
    points: [
      "Describe the business once, and it writes from that every time.",
      "A sentence is enough to get a draft back.",
      "The free plan needs no card, so you can see what it writes before you pay.",
    ],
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
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-mark-light.svg` },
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

        {/* Hero. Dark, so the product's own dark interface sits in the page
            rather than on top of it, and so the one orange element on screen
            is the thing to click. */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden bg-navy pt-28 pb-20 text-ink sm:pt-36 lg:pt-40 lg:pb-28"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-[-22rem] left-1/2 h-[46rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,105,0,0.22),rgba(255,105,0,0)_68%)] blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(to_bottom,transparent,rgba(248,250,252,0.06))]" />
          </div>

          <Container>
            <Rise className="mx-auto max-w-4xl text-center" y={20}>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink-2 backdrop-blur">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-action" />
                {product.fullName}
              </p>
              <h1
                id="hero-title"
                className="mt-7 text-balance text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl"
              >
                One idea. A post for every channel. You approve it.
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
                NegiFlow writes your social posts in your business&rsquo;s own voice, one version for
                every channel you connect, and publishes nothing until you&rsquo;ve said yes.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href={product.signUpUrl} size="lg" icon={false} className="w-full sm:w-auto">
                  Start free
                </Button>
                <Button
                  href={`/${product.slug}`}
                  variant="secondary"
                  size="lg"
                  icon={false}
                  className="w-full border-white/20 bg-white/5 text-ink hover:border-white/30 hover:bg-white/10 sm:w-auto"
                >
                  See how it works
                </Button>
              </div>
              <p className="mt-5 text-sm text-ink-3">Free plan. No card needed.</p>
            </Rise>

            <ChannelRail className="mt-14" />

            {/* The real product, lifted off the page. */}
            <Rise as="figure" delay={0.3} y={28} className="relative mx-auto mt-16 max-w-5xl lg:mt-20">
              {/* A pool of brand light under the frame, so the dark
                  interface lifts off a dark page instead of merging with it. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 -top-6 bottom-8 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,105,0,0.35),rgba(255,105,0,0)_70%)] blur-3xl"
              />
              <div className="overflow-hidden rounded-xl p-1 ring-1 shadow-[0_48px_140px_-24px_rgba(0,0,0,0.9)] ring-white/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,white_14%,transparent),color-mix(in_srgb,white_3%,transparent))] sm:rounded-2xl">
                <div className="overflow-hidden rounded-lg sm:rounded-xl">
                <Image
                  src="/product/post-in-review.png"
                  alt="The NegiFlow posts board. Two posts sit in a To review column, one open beside it showing the full LinkedIn draft written as Harbour Lane Bakery, with Reject and Approve buttons at the bottom."
                  width={2560}
                  height={1800}
                  priority
                  sizes="(min-width: 1024px) 1024px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <figcaption className="mt-5 text-center text-sm text-ink-3">
                Example. Posts waiting to be read, and the one open for approval.
              </figcaption>
            </Rise>
          </Container>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="steps-title" className="scroll-mt-24 py-24 lg:py-32">
          <Container>
            <SectionHeading
              id="steps-title"
              eyebrow="How it works"
              title="Set it up once, then it&rsquo;s a sentence and a read-through."
              split
            />
            <ol className="mt-16 grid gap-6 lg:grid-cols-3">
              {STEPS.map((step) => (
                <Reveal key={step.n} as="li">
                  <div className="glass h-full rounded-2xl border border-white/10 p-7 transition-colors duration-300 hover:border-white/20">
                    <span className="font-mono text-sm font-semibold tracking-wider text-action-ink tabular-nums">
                      {step.n}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-ink">{step.title}</h3>
                    <p className="mt-3 text-pretty leading-relaxed text-ink-2">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        {/* Who it's for */}
        <section
          id="who-its-for"
          aria-labelledby="audiences-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="audiences-title"
              eyebrow="Who it's for"
              title="Who gets the most out of it."
              intro={
                <p>Posting steadily takes more time than anyone plans for.</p>
              }
              split
            />
            <ul className="mt-16 grid gap-6 md:grid-cols-2">
              {AUDIENCES.map((audience, i) => (
                <Rise key={audience.who} as="li" delay={i * 0.06}>
                  <div className="glass h-full rounded-2xl border border-white/10 p-7 transition-colors duration-300 hover:border-white/20 lg:p-8">
                    <h3 className="text-xl font-semibold text-ink">{audience.who}</h3>
                    <p className="mt-2 text-pretty leading-relaxed text-ink-2">{audience.line}</p>
                    <ul className="mt-6 space-y-3">
                      {audience.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
                          >
                            <Check className="size-3.5" />
                          </span>
                          <span className="text-pretty text-sm leading-relaxed text-ink-2">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Rise>
              ))}
            </ul>
          </Container>
        </section>

        {/* Staying in charge */}
        <section
          aria-labelledby="control-title"
          className="border-y border-line bg-paper-alt/60 py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="control-title"
              eyebrow="You stay in charge"
              title="AI that asks before it acts."
              intro={
                <p>
                  Most AI tools sell you the version where you stop paying attention. This one waits
                  for you, every time.
                </p>
              }
              split
            />
            <dl className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {CONTROL.map((item) => (
                <Reveal key={item.title} as="div">
                  <dt className="flex items-start gap-3 text-lg font-semibold text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
                    >
                      <Check className="size-3.5" />
                    </span>
                    {item.title}
                  </dt>
                  <dd className="mt-2.5 pl-8 text-pretty leading-relaxed text-ink-2">{item.body}</dd>
                </Reveal>
              ))}
            </dl>
          </Container>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 py-24 lg:py-32">
          <Container>
            <SectionHeading
              id="pricing-title"
              eyebrow="Pricing"
              title="Start on the free plan."
              intro={
                <p>
                  No card, and no end date. Paid plans add more brands, more channels and your own AI
                  key. Prices are in Australian dollars, and there&rsquo;s no GST.
                </p>
              }
              split
            />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={product.signUpUrl} size="lg" icon={false}>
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
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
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
            <ul className="mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((line) => (
                <li key={line} className="text-pretty leading-relaxed text-ink-2">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-pretty leading-relaxed text-ink-2">
              We also build custom automations for businesses with repetitive manual work, scoped and
              quoted one at a time.{" "}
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
        <section aria-labelledby="faq-title" className="border-t border-line py-24 lg:py-32">
          <Container>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Before you start." />
            <div className="mt-14 max-w-3xl">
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

        {/* Closing action, bookending the dark hero */}
        <section
          aria-labelledby="cta-title"
          className="relative isolate overflow-hidden bg-navy py-24 text-ink lg:py-32"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute bottom-[-20rem] left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,105,0,0.2),rgba(255,105,0,0)_68%)] blur-3xl" />
          </div>
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="cta-title"
                className="text-balance text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-5xl"
              >
                Write your first post today.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
                Set your brand up, give it an idea, and read what comes back. Whether it goes
                anywhere is up to you.
              </p>
              <div className="mt-10">
                <Button href={product.signUpUrl} size="lg" icon={false}>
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
