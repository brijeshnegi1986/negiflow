import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { productBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

const product = productBySlug("automated-social-posts")!;

export const metadata: Metadata = pageMetadata(
  "/automated-social-posts",
  "Automated Social Post: AI social posts for small businesses",
  "NegiFlow writes your social posts for LinkedIn, Facebook and Instagram in your business's own voice. Nothing goes out until you approve it. Free plan, no card needed.",
);

const STEPS = [
  {
    n: "1",
    title: "Tell it about your business",
    body: "Who's speaking, who you want to reach, and what you post about. It uses that every time it writes, so the posts sound like you rather than like software.",
  },
  {
    n: "2",
    title: "Give it an idea",
    body: "Type a line, or pick one of the suggestions from your topics. You get a version written for each channel, at the length that channel suits.",
  },
  {
    n: "3",
    title: "Approve and schedule",
    body: "Edit anything you want to change, approve it, then post now or drop it on the calendar for later.",
  },
];

const CONTROL = [
  {
    title: "Nothing goes out until you approve it",
    body: "Every post waits for you. There's no mode where it publishes on your behalf before you've read it.",
  },
  {
    title: "Claims get checked against your brand",
    body: "If an AI-written draft says something your brand details don't support, it's flagged before you can approve it.",
  },
  {
    title: "AI writing is labelled as AI writing",
    body: "Drafts are marked as written with AI, with a reminder to check them. It can get things wrong, and it says so.",
  },
  {
    title: "Your content isn't training data",
    body: "Neither NegiFlow nor its AI providers train models on what you write here.",
  },
];

const INCLUDED = [
  { title: "Your brand's voice", body: "Person or business, what you do, who you're talking to, and the topics you post about." },
  { title: "A version per channel", body: "One idea becomes a post written for each channel, not the same text pasted three times." },
  { title: "Tone and length", body: "Pick how it sounds and how long it runs before it writes." },
  { title: "Write it yourself", body: "Use the AI, or type the post and keep the scheduling." },
  { title: "Images, cropped per channel", body: "Add an image while you're reviewing, and crop it to the size each channel wants." },
  { title: "A calendar", body: "Drag a post onto a time, move it later, and see the week in your own time zone." },
  { title: "More than one brand", body: "Run separate brands with their own voice and channels, on the paid plans." },
  { title: "Your own AI key", body: "Bring your own provider key on the paid plans if you'd rather use it." },
];

const NOT_YET = [
  "LinkedIn Company Pages. Your own personal profile only for now.",
  "Personal Facebook profiles. Facebook Pages only.",
  "Images on LinkedIn. LinkedIn posts go out as text.",
  "Team members. One login per account at the moment.",
];

const FAQS = [
  {
    q: "Do I need a credit card to start?",
    a: "No. The free plan doesn't ask for one, and it doesn't run out after a trial period.",
  },
  {
    q: "Which channels does it post to?",
    a: "Your own LinkedIn profile, Facebook Pages, and Instagram professional accounts. Each post is written for the channel it's going to. More channels are on the way.",
  },
  {
    q: "Will it post without me?",
    a: "Never before you've approved it. After that it depends on the channel and your account, and the app tells you which applies to each of yours: either it publishes at the time you picked, or we email you then so you can send it yourself.",
  },
  {
    q: "Is it obvious that a post was written by AI?",
    a: "Inside the app, yes. Drafts are labelled as written with AI and ask you to check them before approving. What you publish is your own post, in your own voice.",
  },
  {
    q: "What happens to my content?",
    a: "It's used to write and publish your posts, and that's it. NegiFlow and its AI providers don't train models on it.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([["Automated Social Post", "/automated-social-posts"]]),
    {
      "@type": "SoftwareApplication",
      name: product.fullName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/automated-social-posts`,
      description: product.tagline,
      publisher: { "@type": "Organization", name: "NegiFlow", url: SITE_URL },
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

export default function AutomatedSocialPostsPage() {
  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />

      <main id="main">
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
              Tell NegiFlow what you want to say. It writes a version for LinkedIn, Facebook and
              Instagram in your brand&rsquo;s voice, and nothing goes out until you&rsquo;ve approved it.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={product.signUpUrl} size="lg">
                Start free
              </Button>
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
                <Reveal key={step.n} y={8} as="li">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-paper-alt font-mono text-sm font-semibold text-ink tabular-nums">
                    {step.n}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-ink-2">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        {/* You stay in charge — the one dark band on the page */}
        <section aria-labelledby="control-title" className="on-dark bg-navy py-20 text-ink lg:py-28">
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
                <Reveal key={item.title} y={8} as="div">
                  <dt className="text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-2.5 text-pretty leading-relaxed text-ink-2">{item.body}</dd>
                </Reveal>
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
                    A post that works on LinkedIn reads badly on Instagram. Each channel gets its own
                    version, at a length that suits it, from the same idea.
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
                <Reveal key={item.title} y={8} as="div">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-2 text-pretty text-sm leading-relaxed text-ink-2">{item.body}</dd>
                </Reveal>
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
        <section aria-labelledby="pricing-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading
              id="pricing-title"
              eyebrow="Pricing"
              title="Start on the free plan."
              intro={
                <p>
                  No card, and no end date. Paid plans add more brands, more channels and your own
                  AI key. Prices are in Australian dollars.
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

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="border-t border-line py-20 lg:py-28">
          <Container>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Before you start." />
            <div className="mt-12 max-w-3xl">
              {FAQS.map((faq) => (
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
                Set your brand up, give it an idea, and see what it writes. You can decide whether to
                publish it afterwards.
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
