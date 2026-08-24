import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { AgentPipelineVisual } from "./AgentPipelineVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="eyebrow text-ink-3">
                AI agents &amp; automation studio
              </span>
            </div>
          </Reveal>

          <h1 className="font-display text-[3rem] leading-[0.98] font-medium tracking-tight text-balance sm:text-[4rem] lg:text-[4.55rem]">
            <Reveal as="span" className="block" delay={0.05}>
              AI Agents.
            </Reveal>
            <Reveal as="span" className="block" delay={0.14}>
              Automation.
            </Reveal>
            <Reveal as="span" className="block" delay={0.23}>
              <em className="font-display italic text-blue">
                Intelligent
              </em>{" "}
              workflows.
            </Reveal>
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-5 font-display text-xl text-ink-2 sm:text-2xl">
              Built around the way your business works.
            </p>
          </Reveal>

          <Reveal delay={0.38}>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-ink-2">
              If you can describe the work you want done, we can explore how
              an AI agent or automated workflow could help do it.
            </p>
          </Reveal>

          <Reveal delay={0.46}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="#contact" variant="primary">
                Build an AI agent
              </Button>
              <Button href="#use-cases" variant="secondary">
                Explore what we can build
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.2} y={16}>
            <AgentPipelineVisual />
            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-widest text-ink-3">
              <span>Input</span>
              <span aria-hidden="true" className="text-ink-4">→</span>
              <span>AI agent</span>
              <span aria-hidden="true" className="text-ink-4">→</span>
              <span>Research</span>
              <span aria-hidden="true" className="text-ink-4">→</span>
              <span>Decision</span>
              <span aria-hidden="true" className="text-ink-4">→</span>
              <span>Action</span>
              <span aria-hidden="true" className="text-ink-4">→</span>
              <span>Result</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
