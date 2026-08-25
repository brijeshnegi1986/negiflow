import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { ProjectCard, type Project } from "./ProjectCard";
import {
  ExperimentsVisual,
  GrowthManagerVisual,
  StakeMateVisual,
} from "./project-visuals";

const PROJECTS: Project[] = [
  {
    name: "AI Growth Manager",
    label: "AI Workflow / Agent",
    description:
      "A system that turns research and insights into platform-specific content opportunities and drafts, from ingesting source material to flagging what's worth publishing.",
    tags: [
      "Research ingestion",
      "Opportunity detection",
      "Content generation",
      "Quality control",
      "Platform workflows",
    ],
    visual: <GrowthManagerVisual />,
    size: "large",
  },
  {
    name: "StakeMate",
    label: "Product / UX / Mobile",
    description:
      "A mobile product for poker players to track bankrolls, sessions and staking partnerships, built end to end from UX research to a working product.",
    visual: <StakeMateVisual />,
  },
  {
    name: "AI Workflow Experiments",
    label: "Experiments",
    description:
      "An ongoing set of small experiments testing how AI can support research, content and everyday decision-making. Kept small on purpose.",
    visual: <ExperimentsVisual />,
  },
];

export function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Example work</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Things we&rsquo;re building.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              A mix of AI systems, experiments and products, shared as they
              take shape rather than dressed up as polished case studies.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2">
          <Reveal y={16} className="lg:col-span-2">
            <ProjectCard project={PROJECTS[0]} />
          </Reveal>
          {PROJECTS.slice(1).map((project) => (
            <Reveal key={project.name} y={16}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.08em] text-ink-3">
            More detail on each of these is on its way.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
