import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { DiscoveryForm } from "./DiscoveryForm";
import { ArrowUpRight } from "./ui/icons";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site";
import { PRODUCTS } from "@/lib/catalogue";

const INTEREST_OPTIONS = PRODUCTS.map((p) => p.name);

const NEXT_STEPS = [
  { title: "You describe the work", body: "How it runs today, in plain language. No technical detail needed." },
  { title: "We map where automation fits", body: "We look at which steps AI and automation can take on, and which should stay with your team." },
  { title: "We reply within 1 business day", body: "Personally, with a practical suggestion and a free 30-minute automation check if it's worth talking through." },
];

export function DiscoverySection() {
  return (
    <section id="discovery" aria-labelledby="discovery-title" className="scroll-mt-24 border-t border-line bg-paper-alt/50 py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-action-ink">Workflow discovery</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="discovery-title"
              className="mt-4 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              Have a process that&rsquo;s eating up your time?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-2">
              Tell us how it works, and we&rsquo;ll tell you where AI and
              automation could fit.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#discovery-form" size="lg">
                Describe my workflow
              </Button>
              <Button href={BOOKING_URL} variant="secondary" size="lg">
                Book a free automation check
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <ol className="mt-12 flex flex-col gap-6 border-t border-line pt-8">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-xs font-semibold text-ink tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[0.9375rem] font-semibold text-ink">{step.title}</p>
                    <p className="mt-1 text-pretty text-sm leading-6 text-ink-2">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-sm text-ink-3">Prefer email?</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group mt-1 inline-flex items-center gap-2 text-lg font-semibold text-ink transition-colors duration-200 hover:text-action-ink"
              >
                {CONTACT_EMAIL}
                <ArrowUpRight className="size-4 text-ink-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1} y={16}>
            <DiscoveryForm interestOptions={INTEREST_OPTIONS} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
