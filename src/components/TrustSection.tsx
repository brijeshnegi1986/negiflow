import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { HeroBackground } from "./HeroBackground";

const FLOW_STAGES = ["Business systems", "AI workflow", "Human oversight", "Business outcome"];

const TECHNOLOGIES = ["AI", "Automation", "APIs", "Integrations", "n8n"];

function ImplementationFlow() {
  return (
    <div className="flex flex-col items-start">
      {FLOW_STAGES.map((stage, i) => (
        <div key={stage} className="flex flex-col items-start">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-xl font-semibold text-ink sm:text-2xl">{stage}</span>
          </div>
          {i < FLOW_STAGES.length - 1 && (
            <svg aria-hidden="true" viewBox="0 0 2 44" width="2" height="44" className="my-1.5 ml-0.75">
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="44"
                className="stroke-blue/50"
                strokeWidth="2"
                strokeDasharray="1 6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export function TrustSection() {
  return (
    <section
      id="about"
      className="on-dark relative isolate scroll-mt-24 overflow-hidden bg-navy py-24 text-ink lg:py-32"
    >
      <HeroBackground theme="dark" className="absolute inset-0 -z-20 h-full w-full blur-[3px]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/55" />

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="eyebrow text-ink-3">How we work</span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-balance font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-[3.75rem]">
              We don&rsquo;t just recommend AI. We implement it.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-ink-2">
              From workflow design to integrations and deployment, NegiFlow
              turns practical AI opportunities into working systems.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-8 font-mono text-xs tracking-wide text-ink-3">
              {TECHNOLOGIES.join(" · ")}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pt-2">
          <Reveal delay={0.2} y={16}>
            <ImplementationFlow />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
