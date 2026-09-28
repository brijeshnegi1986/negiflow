import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";

const PRINCIPLES: { title: string; description: string; icon: NodeIconId }[] = [
  { title: "Practical", description: "We automate work where it actually creates value.", icon: "check" },
  { title: "Human-aware", description: "Important decisions can remain with your team.", icon: "person" },
  {
    title: "Built around your business",
    description: "We adapt the workflow to the way you already operate.",
    icon: "layout",
  },
  {
    title: "Implemented for you",
    description: "We handle the technical setup, integrations and deployment.",
    icon: "bolt",
  },
];

export function WhySection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="on-dark scroll-mt-24 bg-navy py-20 text-ink lg:py-28"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />
              Why NegiFlow
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="about-title"
              className="mt-4 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
            >
              Start with the business problem, not the technology.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-ink-2">
              We don&rsquo;t just recommend AI. We implement it. NegiFlow looks
              at how your business works first, then decides where AI and
              automation genuinely help, and where they don&rsquo;t.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-ink-3">
              Built for startups, growing and established businesses, and teams
              without an in-house AI team.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          {PRINCIPLES.map((p) => (
            <Reveal key={p.title} y={10} className="bg-navy p-6 sm:p-8">
              <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface">
                <NodeIcon id={p.icon} active className="size-5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{p.description}</p>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
