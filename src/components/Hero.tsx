import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { AnimatedWordCycle } from "./ui/AnimatedWordCycle";
import { HeroBackground } from "./HeroBackground";
import { ShaderBackground } from "./ui/shader-background";
import { WorkflowStrip } from "./ui/WorkflowStrip";

export function Hero() {
  return (
    <section className="on-dark sticky top-0 z-0 isolate overflow-hidden bg-navy pt-32 pb-20 text-ink lg:pt-44 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-208"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
        }}
      >
        <ShaderBackground className="h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-208"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
        }}
      >
        <HeroBackground className="h-full w-full opacity-80" showHub={false} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] -z-10 h-144 w-xl rounded-full bg-blue/6 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full max-w-4xl"
        style={{
          background:
            "linear-gradient(to right, var(--paper) 0%, var(--paper) 55%, transparent 100%)",
        }}
      />

      <Container>
        <div className="max-w-4xl">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="eyebrow text-ink-3">AI workflows for your business</span>
            </div>
          </Reveal>

          <h1 className="font-display text-[3.25rem] leading-[0.96] font-extrabold tracking-tight text-balance sm:text-[4.75rem] lg:text-[5.75rem]">
            <Reveal as="span" className="block" delay={0.05}>
              Stop doing work
            </Reveal>
            <Reveal as="span" className="block" delay={0.14}>
              that{" "}
              <AnimatedWordCycle
                words={["automation", "AI agents", "workflows", "bots"]}
              />{" "}
              can handle.
            </Reveal>
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              Build smarter workflows, AI agents and bots that take
              repetitive work off your plate.
            </p>
          </Reveal>

          <Reveal delay={0.46}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="#automate" variant="primary">
                What would you automate?
              </Button>
              <Button href="#how-it-works" variant="secondary">
                See how it works
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.58}>
            <div className="mt-14 max-w-sm">
              <span className="eyebrow mb-3 block text-ink-3">
                A real workflow, running now
              </span>
              <WorkflowStrip steps={["Lead in", "AI qualifies", "CRM updated", "Follow-up sent"]} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
