import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";

type Capability = {
  index: string;
  title: string;
  description: string;
  items: string[];
};

const CAPABILITIES: Capability[] = [
  {
    index: "01",
    title: "Digital Experience",
    description:
      "Research-led UX, product design and design systems that make digital products clearer to use.",
    items: ["UX", "Product Design", "UI", "Design Systems"],
  },
  {
    index: "02",
    title: "AI & Automation",
    description:
      "AI agents and automated workflows that connect to the tools your business already uses.",
    items: ["AI Agents", "AI Workflows", "Automation", "AI-powered tools"],
  },
];

export function TwoCapabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">What we do</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Two capabilities, one practice.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              Most problems need both good design thinking and the right
              technology. We start with the problem, not the technology.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2">
          {CAPABILITIES.map((capability) => (
            <Reveal key={capability.title} y={16}>
              <div className="h-full rounded-2xl border border-line-strong bg-surface p-8 sm:p-10">
                <span className="font-mono text-sm text-blue">{capability.index}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-[1.75rem]">
                  {capability.title}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-ink-2">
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
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
