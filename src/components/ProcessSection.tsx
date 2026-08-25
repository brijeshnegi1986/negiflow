import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";

const AGENT_ROLE = [
  "receive",
  "understand",
  "access",
  "decide",
  "generate",
  "trigger",
  "hand back to a human",
];

type Step = {
  index: string;
  title: string;
  description: string;
  chips?: string[];
};

const STEPS: Step[] = [
  {
    index: "01",
    title: "Understand the work",
    description:
      "We look at the task, workflow, people involved, systems and desired outcome.",
  },
  {
    index: "02",
    title: "Design the agent",
    description: "We define what the AI should:",
    chips: AGENT_ROLE,
  },
  {
    index: "03",
    title: "Build the workflow",
    description:
      "We connect the AI agent with the tools, data and systems the workflow needs.",
  },
  {
    index: "04",
    title: "Test and improve",
    description:
      "We test the workflow using real scenarios and improve it before expanding further.",
  },
];

function LoopDiagram() {
  return (
    <svg
      viewBox="0 0 1000 90"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className="h-16 w-full sm:h-20"
    >
      <line
        x1="60"
        y1="30"
        x2="940"
        y2="30"
        className="stroke-line-strong"
        strokeWidth="1.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      <path
        d="M940 30C940 68 60 68 60 30"
        className="stroke-amber animate-flow-slow"
        strokeWidth="1.5"
        strokeDasharray="4 7"
        strokeLinecap="round"
      />
      {[60, 353, 647, 940].map((x) => (
        <circle key={x} cx={x} cy="30" r="5.5" className="fill-blue" />
      ))}
    </svg>
  );
}

export function ProcessSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">How it works</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              From idea to intelligent workflow.
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
          {STEPS.map((step, i) => (
            <Reveal
              key={step.index}
              y={16}
              className={
                i > 0 ? "lg:border-l lg:border-line lg:pl-8" : undefined
              }
            >
              <span className="font-mono text-sm text-blue">
                {step.index}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
                {step.description}
              </p>
              {step.chips && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {step.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-line-strong px-2 py-0.5 text-xs text-ink-3"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-16 lg:mt-20">
            <LoopDiagram />
            <p className="mt-4 max-w-lg text-pretty font-mono text-xs uppercase tracking-[0.08em] text-ink-3">
              A loop, not a line — we come back to understanding the work as
              new information changes the picture.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
