import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { cn } from "@/lib/utils";

type Stage = {
  n: string;
  title: string;
  cost: string;
  tone: "neutral" | "setup" | "ongoing";
  description: string;
  youDo: string;
};

// The three stages a business owner actually experiences, each tied to how
// it's paid for (nothing / one-time / monthly) - the same split the pricing
// section below uses, so the two read as one story. Detail per step lives
// on each solution's own page.
const STAGES: Stage[] = [
  {
    n: "1",
    title: "We learn your process",
    cost: "Before you commit",
    tone: "neutral",
    description: "We find the repetitive work worth automating, and what should stay with your team.",
    youDo: "Walk us through how the work gets done today.",
  },
  {
    n: "2",
    title: "We build it for you",
    cost: "One-time setup",
    tone: "setup",
    description: "We design the workflow, connect it to your tools and test it on real scenarios.",
    youDo: "Approve the design and give us access to your tools.",
  },
  {
    n: "3",
    title: "We keep it running",
    cost: "Monthly plan",
    tone: "ongoing",
    description: "It goes live, and we monitor, support and improve it every month.",
    youDo: "Approve anything the workflow flags for a person.",
  },
];

const TONE = {
  neutral: { tag: "border-line-strong bg-paper text-ink-2", badge: "bg-paper-alt text-ink" },
  // The one-time stage is told apart by weight rather than a second
  // accent colour: the cost line beside it already says which is which.
  setup: { tag: "border-ink-4 bg-paper-alt text-ink", badge: "bg-paper-alt text-ink" },
  ongoing: { tag: "border-action/25 bg-action-tint text-action-ink", badge: "bg-action-tint text-action-ink" },
};

export function ProcessSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          id="how-title"
          split
          eyebrow="How it works"
          title="From manual process to working automation."
          intro={<p>You don&rsquo;t need to become an AI expert. We do the technical work at every stage.</p>}
        />

        <RevealGroup as="ol" className="mt-12 grid gap-5 lg:grid-cols-3" stagger={0.1}>
          {STAGES.map((stage) => (
            <Reveal key={stage.n} as="li" y={14}>
              <article
                aria-labelledby={`stage-${stage.n}`}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg text-sm font-bold",
                      TONE[stage.tone].badge,
                    )}
                  >
                    {stage.n}
                  </span>
                  <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[stage.tone].tag)}>
                    {stage.cost}
                  </span>
                </div>
                <h3 id={`stage-${stage.n}`} className="mt-4 text-xl font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{stage.description}</p>
                <p className="mt-5 border-t border-line pt-4 text-pretty text-sm leading-6 text-ink-3">
                  <span className="font-semibold text-ink-2">You:</span> {stage.youDo}
                </p>
              </article>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
