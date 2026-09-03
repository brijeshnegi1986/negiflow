import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { HeroBackground } from "./HeroBackground";
import { WorkflowStrip } from "./ui/WorkflowStrip";

const DEMO_URL = "https://app.negiflow.com/get-started";

function WorkflowConsole() {
  return (
    <div
      aria-hidden="true"
      className="on-dark relative overflow-hidden rounded-3xl border border-line bg-navy shadow-[0_50px_120px_-50px_rgba(18,20,28,0.35)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <HeroBackground theme="dark" className="h-full w-full opacity-60" showHub={false} />
      </div>

      <div className="relative flex items-center gap-3 border-b border-line px-6 py-4 sm:px-8">
        <span className="size-1.5 rounded-full bg-green" />
        <span className="eyebrow text-ink-3">Your workflow</span>
        <span className="eyebrow ml-auto text-ink-4">app.negiflow.com</span>
      </div>

      <div className="relative flex flex-col gap-6 p-6 sm:p-8">
        <div className="rounded-2xl border border-line bg-paper-alt p-5">
          <span className="eyebrow text-ink-4">Tell us about your business</span>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-2 sm:text-base">
            &ldquo;We&rsquo;re a small agency — most of our week goes into
            client reporting and chasing follow-ups.&rdquo;
          </p>
        </div>

        <WorkflowStrip steps={["Business input", "AI agent", "Reports", "Follow-ups", "Status updates"]} />
      </div>
    </div>
  );
}

export function DemoSection() {
  return (
    <section id="demo" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow text-blue">See it in action</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
                See what AI could do for your business.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
                Tell us about your business and explore how a workflow could
                be configured around your goals, audience and processes.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-8">
                <Button href={DEMO_URL} variant="primary" target="_blank">
                  Get started
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12} y={16}>
              <WorkflowConsole />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
