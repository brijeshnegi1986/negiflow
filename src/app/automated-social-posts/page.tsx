import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { breadcrumbList, pageMetadata, faqPage } from "@/lib/seo";
import { SOCIAL_POST_PRODUCT } from "@/lib/self-serve";
import { CONSOLE_PRICING_URL, SOCIAL_POST_PATH } from "@/lib/routes";
import { SignUpButton } from "@/components/SignUpButton";
import { PRODUCT_FAQS } from "@/lib/productFaq";
import { FaqSection } from "@/components/FaqSection";
import { CONTROL, INCLUDED, NOT_YET, STEPS } from "@/lib/content/social-posts";
import { SITE_URL } from "@/lib/site";

const product = SOCIAL_POST_PRODUCT;

export const metadata: Metadata = pageMetadata(
  SOCIAL_POST_PATH,
  "Automated Social Post: AI social posts for small businesses",
  "NegiFlow writes your social posts in your business's own voice, one version for every channel you connect. Nothing goes out until you approve it. Free plan, no card needed.",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Automated Social Post", SOCIAL_POST_PATH]]),
    {
      "@type": "SoftwareApplication",
      name: product.fullName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}${SOCIAL_POST_PATH}`,
      description: product.tagline,
      publisher: { "@type": "Organization", name: "NegiFlow", url: SITE_URL },
    },
    faqPage(PRODUCT_FAQS),
  ],
};

export default function AutomatedSocialPostsPage() {
  return (
    <PageShell structuredData={structuredData}>
        {/* Hero */}
        <section aria-labelledby="product-title" className="pt-32 pb-16 sm:pt-40 lg:pb-20">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              {product.fullName}
            </p>
            <h1
              id="product-title"
              className="mt-5 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              Your social posts, in your voice. Out when you say so.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Tell NegiFlow what you want to say. It writes a version for every channel you&rsquo;ve
              connected, in your brand&rsquo;s voice, and nothing goes out until you&rsquo;ve approved it.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SignUpButton href={product.signUpUrl} size="lg">
                Start free
              </SignUpButton>
              <Button href="#how-it-works" variant="secondary" size="lg" icon={false}>
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-sm text-ink-3">Free plan. No card needed.</p>
          </Container>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="scroll-mt-24 border-t border-line py-20 lg:py-28"
        >
          <Container>
            <SectionHeading
              id="how-title"
              eyebrow="How it works"
              title="Three steps, and you&rsquo;re posting."
              intro={
                <p>
                  Set your brand up once. After that, most posts are a sentence, a read-through and
                  an approval.
                </p>
              }
              split
            />
            <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
              {STEPS.map((step) => (
                <li key={step.n}>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-paper-alt font-mono text-sm font-semibold text-ink tabular-nums">
                    {step.n}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-2">{step.body}</p>
                </li>
              ))}
            </ol>

            {/* Step one, shown in the product rather than described. */}
            <figure className="mt-16">
              <div className="overflow-hidden rounded-2xl border border-navy/15 shadow-[0_40px_80px_-48px_rgba(15,23,43,0.6)]">
                <Image
                  src="/product/brand-voice.png"
                  alt="Setting a brand up in NegiFlow: who is speaking, the name the posts are written as, the role, and a sentence describing the business, with a panel beside it showing who the posts are written for."
                  width={1280}
                  height={900}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-sm text-ink-3">
                Example. Setting up the brand the posts are written as.
              </figcaption>
            </figure>
          </Container>
        </section>

        {/* You stay in charge — the one dark band on the page */}
        <section aria-labelledby="control-title" className="bg-navy py-20 text-ink lg:py-28">
          <Container>
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-3">You stay in charge</p>
              <h2
                id="control-title"
                className="mt-3 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl"
              >
                It writes the drafts. You decide what gets published.
              </h2>
            </div>
            <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {CONTROL.map((item) => (
                <div key={item.title}>
                  <dt className="text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-2.5 text-pretty leading-relaxed text-ink-2">{item.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Written for each channel */}
        <section aria-labelledby="channels-title" className="py-20 lg:py-28">
          <Container>
            <SectionHeading
              id="channels-title"
              eyebrow="Made for each channel"
              title="One idea, written three ways."
              intro={
                <>
                  <p>
                    A post that works on LinkedIn reads badly on Instagram. One idea becomes a
                    separate post for each channel, at a length that channel suits.
                  </p>
                  <p>
                    Images are cropped to what each channel expects, so nothing important gets cut
                    off in the square.
                  </p>
                </>
              }
              split
            />
            <div className="mt-14 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink">When a scheduled post goes out</h3>
              <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-ink-2">
                Once you&rsquo;ve approved a post and put it on the calendar, the app tells you
                exactly what will happen to it on each of your channels: whether it publishes at
                that time on its own, or whether we email you so you can send it yourself. It says
                so per channel, before the time comes, so nothing about it is a surprise.
              </p>
            </div>
          </Container>
        </section>

        {/* What's included */}
        <section aria-labelledby="included-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading
              id="included-title"
              eyebrow="What you get"
              title="The parts that do the work."
            />
            <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED.map((item) => (
                <div key={item.title}>
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-2 text-pretty text-sm leading-relaxed text-ink-2">{item.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Honest limits */}
        <section aria-labelledby="limits-title" className="pb-20 lg:pb-28">
          <Container>
            <div className="rounded-2xl border border-line bg-paper-alt p-6 sm:p-8">
              <h2 id="limits-title" className="text-lg font-semibold text-ink">
                What it doesn&rsquo;t do yet
              </h2>
              <ul className="mt-4 grid gap-2.5 text-pretty leading-relaxed text-ink-2 sm:grid-cols-3 sm:gap-6">
                {NOT_YET.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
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
              <SignUpButton href={product.signUpUrl} size="lg">
                Start free
              </SignUpButton>
              <Button href={CONSOLE_PRICING_URL} variant="secondary" size="lg">
                See the plans
              </Button>
            </div>
          </Container>
        </section>

        <FaqSection items={PRODUCT_FAQS} eyebrow="Questions" title="Before you start." />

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
                <SignUpButton href={product.signUpUrl} size="lg">
                  Start free
                </SignUpButton>
              </div>
            </div>
          </Container>
        </section>
    </PageShell>
  );
}
