import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { IconLayout, IconSpark, IconFlow } from "./ui/icons";

type Capability = {
  title: string;
  description: string;
  items: string[];
  icon: typeof IconLayout;
};

const CAPABILITIES: Capability[] = [
  {
    title: "Product Experience",
    description: "Research-led design work that makes digital products clearer to use.",
    items: ["UX/UI", "Product Design", "Design Systems"],
    icon: IconLayout,
  },
  {
    title: "AI Experiences",
    description: "Interfaces and assistants that make software feel intelligent.",
    items: ["AI Interfaces", "AI Assistants", "Intelligent Products"],
    icon: IconSpark,
  },
  {
    title: "AI Workflows",
    description: "Agents and automation that connect to how the business runs.",
    items: ["AI Agents", "Automation", "Business Processes"],
    icon: IconFlow,
  },
];

export function ServiceArchitecture() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">What we build</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Design, intelligence and flow.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              Three connected capabilities, not three unrelated services. Each
              one feeds the next.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 lg:mt-16">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-9 -z-10 hidden w-full lg:block"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 100 2"
          >
            <line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              className="animate-flow-slow stroke-blue/50"
              strokeWidth="1"
              strokeDasharray="1.2 3.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <RevealGroup className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CAPABILITIES.map((capability, i) => {
              const Icon = capability.icon;
              return (
                <Reveal key={capability.title} y={16} delay={i * 0.06}>
                  <div className="h-full rounded-2xl bg-linear-to-br from-blue/80 via-line-strong to-amber/80 p-px">
                    <div className="h-full rounded-[15px] bg-surface p-8 sm:p-9">
                      <div className="flex size-12 items-center justify-center rounded-full border border-line-strong bg-paper-alt">
                        <Icon className="size-5 text-blue" />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                        {capability.title}
                      </h3>
                      <p className="mt-3 text-pretty leading-relaxed text-ink-2">
                        {capability.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {capability.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-line-strong px-3 py-1 text-xs text-ink-2"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
