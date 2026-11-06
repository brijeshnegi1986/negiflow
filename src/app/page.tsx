import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { ProductVideo } from "@/components/ProductVideo";
import { AudienceStack } from "@/components/AudienceStack";
import { DiscoverySection } from "@/components/DiscoverySection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rise } from "@/components/ui/Rise";
import { Check } from "@/components/ui/icons";
import { AUTOMATIONS } from "@/lib/offerings";
import { CATEGORIES, serviceInfo, servicePath, servicesInCategory } from "@/lib/services";
import { FAQS } from "@/lib/faq";
import { productBySlug } from "@/lib/products";
import { BOOKING_URL, CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const product = productBySlug("automated-social-posts")!;

/* The homepage leads with the automation work, which is the business.
 * Automated Social Post is one product inside it and gets a spotlight
 * here plus its own page, rather than taking over the front door. */

/* The three kinds of work, read from the service catalogue so the cards
 * and the solution pages cannot drift apart. Showing categories rather
 * than the six core automations is what puts the chatbots and the agents
 * on the homepage: the receptionist answers calls, so voice is in here
 * too, under AI agents. */
const CATEGORY_CARDS = CATEGORIES.map((c) => ({
  who: c.label,
  line: c.description,
  points: servicesInCategory(c.id)
    .slice(0, 4)
    .map((s) => serviceInfo(s).name),
  href: `/services#${c.id}`,
}));

const STAGES = [
  {
    n: "01",
    title: "We learn your process",
    cost: "Before you commit",
    description:
      "We find the repetitive work worth automating, and what should stay with your team.",
    youDo: "Walk us through how the work gets done today.",
  },
  {
    n: "02",
    title: "We build it for you",
    cost: "One-time setup",
    description: "We design the workflow, connect it to your tools and test it on real scenarios.",
    youDo: "Approve the design and give us access to your tools.",
  },
  {
    n: "03",
    title: "We keep it running",
    cost: "Monthly plan",
    description: "It goes live, and we monitor, support and improve it every month.",
    youDo: "Approve anything the workflow flags for a person.",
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
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-on-dark.svg` },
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
      areaServed: { "@type": "Country", name: "Australia" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Automation services",
        itemListElement: AUTOMATIONS.map((a) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: a.name,
            description: a.summary,
            url: `${SITE_URL}${servicePath(a.id)}`,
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
                Stop doing work that AI can handle.
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl lg:mx-0 lg:text-lg">
                NegiFlow designs and implements practical AI agents and automated workflows around
                the way your business already runs. People stay in charge of the decisions that
                matter.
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
                  className="w-full border-white/20 bg-white/5 text-ink hover:border-white/30 hover:bg-white/10 sm:w-auto"
                >
                  Book a discovery call
                </Button>
              </div>
            </Rise>

            {/* The intro film, looping. To roll back to the animated workflow,
                see the hero-workflow-before-video git tag. */}
            <Rise as="figure" delay={0.3} y={28} className="relative mx-auto w-full max-w-5xl lg:col-span-7">
              <div className="overflow-hidden rounded-3xl p-1.5 ring-1 shadow-[0_48px_120px_-36px_rgba(0,0,0,0.95)] ring-white/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,white_14%,transparent),color-mix(in_srgb,white_3%,transparent))]">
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

        {/* What we automate */}
        <section
          id="automations"
          aria-labelledby="automations-title"
          className="scroll-mt-24 border-t border-line py-24 lg:py-32"
        >
          <Container>
            <SectionHeading
              id="automations-title"
              eyebrow="What we automate"
              title="The work that repeats, handled."
              intro={
                <p>
                  Each one is designed around your process and connected to the tools you already
                  use. Start with one and add more as you find them.
                </p>
              }
              split
            />
            <AudienceStack audiences={CATEGORY_CARDS} />
            <div className="mt-12">
              <Button href="/services" variant="tertiary" icon={false}>
                See all solutions
              </Button>
            </div>
          </Container>
        </section>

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
                  Not every business wants a custom build. This one you run yourself: it writes your
                  social posts in your own voice, for every channel you connect, and publishes
                  nothing until you approve it.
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
                <div className="overflow-hidden rounded-2xl p-1 ring-1 shadow-[0_40px_100px_-32px_rgba(0,0,0,0.9)] ring-white/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,white_14%,transparent),color-mix(in_srgb,white_3%,transparent))]">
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
              title="Three stages, and you know the cost at each."
              split
            />
            <ol className="mt-16 grid gap-6 lg:grid-cols-3">
              {STAGES.map((stage, i) => (
                <Rise key={stage.n} as="li" delay={i * 0.06}>
                  <div className="glass h-full rounded-2xl border border-white/10 p-7 transition-colors duration-300 hover:border-white/20">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-sm font-semibold tracking-wider text-action-ink tabular-nums">
                        {stage.n}
                      </span>
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium text-ink-3">
                        {stage.cost}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-ink">{stage.title}</h3>
                    <p className="mt-3 text-pretty leading-relaxed text-ink-2">
                      {stage.description}
                    </p>
                    <p className="mt-5 border-t border-white/10 pt-4 text-sm text-ink-3">
                      <span className="font-medium text-ink-2">You do:</span> {stage.youDo}
                    </p>
                  </div>
                </Rise>
              ))}
            </ol>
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
                "Built around the tools you already run.",
                "Important decisions stay with your team.",
                "We're plain about what automation can and can't do.",
                "Built in Australia, priced in Australian dollars.",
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
              is the first.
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
