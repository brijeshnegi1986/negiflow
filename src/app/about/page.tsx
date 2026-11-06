import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check } from "@/components/ui/icons";
import { SOLUTIONS_PATH } from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { BOOKING_URL, CUSTOM_PRICING, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About NegiFlow",
  "NegiFlow is a small Australian business that builds practical automations for small businesses, founded by UX designer Jesh Negi.",
);

const PRINCIPLES = [
  {
    title: "Built around what you already use",
    body: "Your inbox, calendar, accounts and social channels. We connect to them rather than asking you to switch.",
  },
  {
    title: "You stay in control",
    body: "Anything can be paused, edited or approved before it goes out. Decisions that need judgement stay with you.",
  },
  {
    title: "Plain speech",
    body: "We tell you what automation can and can't do for your business, including when it isn't worth it.",
  },
  {
    title: "Fair, simple pricing",
    body: `${CUSTOM_PRICING.summary} ${CUSTOM_PRICING.terms} ${CUSTOM_PRICING.socialNote}`,
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["About", "/about"]]),
    {
      "@type": "AboutPage",
      url: `${SITE_URL}/about`,
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Person",
      name: "Jesh Negi",
      jobTitle: "Founder",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      url: "https://jeshnegi.com",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="about-title" className="pt-32 pb-16 sm:pt-40 lg:pb-24">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              About
            </p>
            <h1
              id="about-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Hi, I&rsquo;m Jesh. I build the automations behind NegiFlow.
            </h1>
            {/* Photo: add a portrait here once there's one in /public (for
                example /public/about/jesh.jpg) using next/image. */}
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              NegiFlow is a small Australian business. When you work with NegiFlow, you work
              directly with me: I design, build and look after every automation, so you always know
              who to talk to.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={BOOKING_URL} size="lg" icon={false}>
                Book a free automation check
              </Button>
              <Button href={SOLUTIONS_PATH} variant="secondary" size="lg" icon={false}>
                See what we automate
              </Button>
            </div>
          </Container>
        </section>

        <section aria-labelledby="background-title" className="border-t border-line py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading id="background-title" eyebrow="Background" title="15 years of making complicated things simple." />
            </div>
            <div className="grid gap-5 text-pretty text-lg leading-relaxed text-ink-2 lg:col-span-7">
              <p>
                I&rsquo;ve spent 15 years as a UX designer, working across e-commerce, fintech and
                banking, startups and enterprise software. The job is always the same: take
                something complicated and make it feel simple for the people using it.
              </p>
              <p>
                NegiFlow brings that to automation for small businesses. The technology is the easy
                part. What matters is that it fits how you already work, that you can see what
                it&rsquo;s doing, and that it actually saves you time rather than adding
                another tool to manage.
              </p>
              <p>
                Alongside the custom work, NegiFlow builds its own products.{" "}
                <Link
                  href="/automated-social-posts"
                  className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
                >
                  Automated Social Post
                </Link>{" "}
                is the first.
              </p>
              <p className="text-base text-ink-3">
                More about my design work at{" "}
                <a
                  href="https://jeshnegi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4"
                >
                  jeshnegi.com
                </a>
                .
              </p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="principles-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="principles-title" eyebrow="How we work" title="Not AI for the sake of AI." />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
              {PRINCIPLES.map((p) => (
                <li key={p.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                  <p className="flex items-center gap-3 text-lg font-semibold text-ink">
                    <Check aria-hidden="true" className="size-4 shrink-0 text-action" />
                    {p.title}
                  </p>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
