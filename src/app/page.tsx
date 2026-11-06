import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { ProductVideo } from "@/components/ProductVideo";
import { AudienceStack, type Audience } from "@/components/AudienceStack";
import { SocialPostFlow } from "@/components/SocialPostFlow";
import { WorkflowDemo } from "@/components/WorkflowDemo";
import { CATEGORY_DEMOS } from "@/lib/category-demos";
import { DiscoverySection } from "@/components/DiscoverySection";
import { FaqSection } from "@/components/FaqSection";
import { IndustryGrid } from "@/components/catalogue";
import { CaseStudySection } from "@/components/CaseStudySection";
import { CLINIC_BOOKINGS } from "@/lib/case-studies";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/ui/Rise";
import { Check } from "@/components/ui/icons";
import {
  SOLUTIONS_PATH,
  CATEGORIES,
  INDUSTRIES,
  PRODUCTS,
  categoryPath,
  productPath,
  productsInCategory,
  type CategoryId,
} from "@/lib/catalogue";
import { FAQS } from "@/lib/faq";
import { productBySlug } from "@/lib/products";
import { BOOKING_URL, CONTACT_EMAIL, CUSTOM_PRICING, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const product = productBySlug("automated-social-posts")!;

/* The homepage leads with the automation work, which is the business.
 * Automated Social Post is one product inside it and gets a spotlight
 * here plus its own page, rather than taking over the front door. */

/* The four solution groups, read from the catalogue so the cards and
 * the automation pages cannot drift apart. Each card has a short explainer
 * animation: Get found shows the shipped product it leads with, and the
 * others show an example custom-built workflow. */
function categoryVisual(id: CategoryId): Audience["visual"] {
  if (id === "get-found") return <SocialPostFlow key={id} />;
  const demo = CATEGORY_DEMOS[id];
  return demo ? <WorkflowDemo key={id} demo={demo} /> : undefined;
}

const CATEGORY_CARDS = CATEGORIES.map((c) => ({
  who: c.label,
  line: c.description,
  points: productsInCategory(c.id)
    .slice(0, 4)
    .map((p) => p.name),
  href: categoryPath(c.id),
  visual: categoryVisual(c.id),
}));

const AUDIENCES = [
  { who: "Sole traders", line: "who are the receptionist, accountant and marketer all at once." },
  { who: "Clinics, salons and studios", line: "juggling bookings and no-shows." },
  { who: "Tradies", line: "who can't answer the phone up a ladder." },
  { who: "Startups", line: "that need to look bigger than they are." },
  { who: "Agencies and consultants", line: "who want to spend time on clients, not admin." },
];

const STAGES = [
  {
    n: "01",
    title: "Pick an automation",
    cost: "Before you commit",
    description: "Start with the one that's costing you the most time or money. We'll help you find it.",
    youDo: "Tell us where your week goes.",
  },
  {
    n: "02",
    title: "Connect your tools",
    cost: "One-time setup",
    description:
      "Gmail, Google Calendar, Xero, Facebook, Instagram, LinkedIn and more. We set it up and test it, with no code on your side.",
    youDo: "Give us access to the tools you already use.",
  },
  {
    n: "03",
    title: "Let it run",
    cost: "Monthly plan",
    description:
      "It works in the background, around the clock, and tells you when something needs a human. We monitor and improve it every month.",
    youDo: "Step in when it flags something for you.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-on-light.svg` },
      sameAs: SOCIAL_LINKS.map((l) => l.href),
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
      description:
        "NegiFlow designs and implements practical AI agents and automated workflows around the way a business already runs, and builds AI products for small businesses.",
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
      "@type": "Service",
      name: "AI automation and implementation for businesses",
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: "Business process automation",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "NegiFlow automations",
        itemListElement: PRODUCTS.map((p) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: p.name,
            description: p.summary,
            url: `${SITE_URL}${productPath(p)}`,
          },
        })),
      },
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
      mainEntity: FAQS.map((f) => ({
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

        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pt-40 lg:pb-28"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-[-22rem] left-1/2 h-[46rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,105,0,0.22),rgba(255,105,0,0)_68%)] blur-3xl" />
          </div>

          <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
            <Rise className="mx-auto max-w-4xl text-center lg:col-span-5 lg:mx-0 lg:text-left" y={20}>
              <h1
                id="hero-title"
                className="text-balance text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] text-ink sm:text-6xl lg:text-[3.5rem] xl:text-6xl"
              >
                Your business, on autopilot.
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl lg:mx-0 lg:text-lg">
                NegiFlow builds simple automations that handle the busywork for small businesses,
                sole traders and startups. Posting, bookings, follow-ups, reminders. We set it up for
                you, and you get your week back.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                <Button href="#automations" size="lg" icon={false} className="w-full sm:w-auto">
                  See what we automate
                </Button>
                <Button
                  href={BOOKING_URL}
                  variant="secondary"
                  size="lg"
                  icon={false}
                  className="w-full border-ink/20 bg-ink/5 text-ink hover:border-ink/30 hover:bg-ink/10 sm:w-auto"
                >
                  Book a free automation check
                </Button>
              </div>
            </Rise>

            {/* The intro film, looping. To roll back to the animated workflow,
                see the hero-workflow-before-video git tag. */}
            <Rise as="figure" delay={0.3} y={28} className="relative mx-auto w-full max-w-5xl lg:col-span-7">
              <div className="overflow-hidden rounded-3xl p-1.5 ring-1 shadow-[0_48px_120px_-36px_var(--shadow-deep)] ring-ink/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,var(--ink)_14%,transparent),color-mix(in_srgb,var(--ink)_3%,transparent))]">
                <div className="overflow-hidden rounded-[1.125rem] bg-black">
                  <ProductVideo
                    label="A 35-second intro to NegiFlow: the enquiries and bookings that pile up, the automations, AI agents and AI bots we build, Automated Social Post, and how we learn your process, build the workflow and keep it running."
                    src="/video/NegiFlow-Intro-v2.mp4"
                    poster="/video/negiflow-intro-end.webp"
                    finalFrame="/video/negiflow-intro-end.webp"
                    width={1920}
                    height={1080}
                    plays={Infinity}
                    sound
                  />
                </div>
              </div>
            </Rise>
          </Container>
        </section>

        {/* The problem */}
        <section
          id="problem"
          aria-labelledby="problem-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="problem-title"
              eyebrow="The problem"
              title="You didn't start a business to do admin."
              intro={
                <>
                  <p>
                    But here you are. Replying to the same emails. Chasing invoices. Rescheduling
                    appointments. Forgetting to post for two weeks. Missing a call from a customer
                    who then rang someone else.
                  </p>
                  <p>
                    None of it is hard. It just never stops. That&rsquo;s exactly the kind of work a
                    computer should be doing.
                  </p>
                </>
              }
              split
            />
          </Container>
        </section>

        {/* How the work goes */}
        <section
          id="how-it-works"
          aria-labelledby="stages-title"
          className="scroll-mt-24 border-t border-line bg-paper-alt/40 py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="stages-title"
              eyebrow="How it works"
              title="Pick it, connect it, let it run."
              split
            />
            <ol className="mt-16 grid gap-6 lg:grid-cols-3">
              {STAGES.map((stage, i) => (
                <Rise key={stage.n} as="li" delay={i * 0.06}>
                  <div className="glass h-full rounded-2xl border border-ink/10 p-7 transition-colors duration-300 hover:border-ink/20">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-sm font-semibold tracking-wider text-action-ink tabular-nums">
                        {stage.n}
                      </span>
                      <span className="rounded-full border border-ink/10 px-2.5 py-0.5 text-xs font-medium text-ink-3">
                        {stage.cost}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-ink">{stage.title}</h3>
                    <p className="mt-3 text-pretty leading-relaxed text-ink-2">
                      {stage.description}
                    </p>
                    <p className="mt-5 border-t border-ink/10 pt-4 text-sm text-ink-3">
                      <span className="font-medium text-ink-2">You do:</span> {stage.youDo}
                    </p>
                  </div>
                </Rise>
              ))}
            </ol>
            <p className="mt-10 max-w-3xl text-pretty leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">{CUSTOM_PRICING.summary}</span>{" "}
              {CUSTOM_PRICING.terms} The exact price depends on your tools and how the work runs,
              and we quote it before you commit.{" "}
              <Link
                href="/automated-social-posts#pricing"
                className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
              >
                Automated Social Post has its own plans
              </Link>
              , including a free one.
            </p>
          </Container>
        </section>

        {/* What we automate */}
        <section
          id="automations"
          aria-labelledby="automations-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="automations-title"
              eyebrow="Automations"
              title="Pick what you need. Add more as you grow."
              intro={
                <p>
                  Each automation is built around your process and connected to the tools you
                  already use. Start with the one costing you the most, and add more later.
                </p>
              }
              split
            />
            <AudienceStack audiences={CATEGORY_CARDS} />
            <div className="mt-12">
              <Button href={SOLUTIONS_PATH} variant="tertiary" icon={false}>
                See all solutions
              </Button>
            </div>
          </Container>
        </section>

        {/* Who it's for */}
        <section
          id="industries"
          aria-labelledby="industries-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="industries-title"
              eyebrow="Who it's for"
              title="Built for the way your business works."
              intro={
                <p>
                  If the admin never stops and there&rsquo;s no one else to hand it to, this is for
                  you. Find your industry to see examples from your kind of business.
                </p>
              }
              split
            />
            <ul className="mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
              {AUDIENCES.map((a) => (
                <li key={a.who} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
                  >
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-pretty leading-relaxed text-ink-2">
                    <span className="font-semibold text-ink">{a.who}</span> {a.line}
                  </span>
                </li>
              ))}
            </ul>
            <IndustryGrid industries={INDUSTRIES} />
          </Container>
        </section>

        <CaseStudySection study={CLINIC_BOOKINGS} />

        {/* The product */}
        <section
          id="product"
          aria-labelledby="product-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="product-title"
              eyebrow="Our product"
              title="NegiFlow Automated Social Post."
              intro={
                <p>
                  Not every business wants a custom build. This one you run yourself. Tell it what
                  you want to say and it writes a version for each channel you connect, in your own
                  voice. Nothing goes out until you approve it.
                </p>
              }
              split
            />

            <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Rise className="lg:col-span-5">
                <ul className="space-y-4">
                  {[
                    "A free plan that needs no card.",
                    "One idea becomes a post for each channel.",
                    "Every post waits for your approval.",
                    "Claims your brand details don't support are flagged.",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
                      >
                        <Check className="size-3.5" />
                      </span>
                      <span className="text-pretty leading-relaxed text-ink-2">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button href={product.signUpUrl} size="lg" icon={false}>
                    Start free
                  </Button>
                  <Button href={`/${product.slug}`} variant="secondary" size="lg" icon={false}>
                    See the product
                  </Button>
                </div>
              </Rise>

              <Rise as="figure" delay={0.1} className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl p-1 ring-1 shadow-[0_40px_100px_-32px_var(--shadow-deep)] ring-ink/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,var(--ink)_14%,transparent),color-mix(in_srgb,var(--ink)_3%,transparent))]">
                  <div className="overflow-hidden rounded-xl">
                    <ProductVideo label="A short clip of NegiFlow: writing a post, adding an image, scheduling it and seeing it on the calendar." />
                  </div>
                </div>
                <figcaption className="mt-4 text-sm text-ink-3">
                  Example. From an idea to a post on the calendar.
                </figcaption>
              </Rise>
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
              eyebrow="Why NegiFlow"
              title="Not AI for the sake of AI."
              intro={
                <p>
                  We only bring in AI where it saves your team time. The rest stays as it is, and
                  anything that needs judgement stays with a person.
                </p>
              }
              split
            />
            <ul className="mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
              {[
                "Built by a designer, not just a developer. 15 years in UX means these tools are easy to use.",
                "Made for small business. Month-to-month plans, no lock-in contracts.",
                "You stay in control. Everything can be paused, edited or approved before it goes out.",
                "Based in Australia, working with businesses anywhere. Prices are in Australian dollars.",
              ].map((line) => (
                <li key={line} className="text-pretty leading-relaxed text-ink-2">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-pretty leading-relaxed text-ink-2">
              Alongside the custom work, we build our own products.{" "}
              <Link
                href={`/${product.slug}`}
                className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
              >
                Automated Social Post
              </Link>{" "}
              is the first.{" "}
              <Link
                href="/about"
                className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
              >
                More about NegiFlow
              </Link>
              .
            </p>
          </Container>
        </section>

        <FaqSection />

        {/* Final call to action */}
        <section aria-labelledby="final-cta-title" className="border-t border-line py-16 lg:py-20">
          <Container className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                id="final-cta-title"
                className="text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
              >
                What would you do with 10 extra hours a week?
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
                Start with one automation. Add more once you see it working.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Button href="#discovery-form" size="lg" icon={false}>
                Tell us what you need
              </Button>
              <Button href={BOOKING_URL} variant="secondary" size="lg" icon={false}>
                Book a free automation check
              </Button>
            </div>
          </Container>
        </section>

        <DiscoverySection />
      </main>

      <Footer />
    </>
  );
}
