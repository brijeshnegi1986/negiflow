import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { cn } from "@/lib/utils";

type Stage = {
  n: string;
  title: string;
  cost: string;
  tone: "neutral" | "amber" | "blue";
  steps: { n: string; title: string; description: string }[];
  youDo: string;
  youGet: string;
};

// The brief's six steps, grouped into the three stages a business owner
// actually experiences, each tied to what they do, what they get, and how
// it maps to the pricing model (nothing / one-time / monthly).
const STAGES: Stage[] = [
  {
    n: "1",
    title: "We learn your process",
    cost: "Before anything is built",
    tone: "neutral",
    steps: [
      { n: "01", title: "Understand", description: "We learn how your business currently works." },
      { n: "02", title: "Identify", description: "We find repetitive processes where automation can help." },
    ],
    youDo: "Walk us through how the work gets done today, on a call or through the form.",
    youGet: "A clear view of what's worth automating, and what should stay with your team.",
  },
  {
    n: "2",
    title: "We build it for you",
    cost: "One-time implementation",
    tone: "amber",
    steps: [
      { n: "03", title: "Design", description: "We map the workflow and decide where AI, automation and human approval belong." },
      { n: "04", title: "Implement", description: "We build and connect the systems." },
      { n: "05", title: "Test", description: "We test real scenarios, edge cases and failure paths." },
    ],
    youDo: "Approve the workflow design and give us access to the tools it connects to.",
    youGet: "A tested automation connected to the tools you already use.",
  },
  {
    n: "3",
    title: "We keep it running",
    cost: "Monthly subscription",
    tone: "blue",
    steps: [
      {
        n: "06",
        title: "Launch",
        description: "Your workflow goes live and NegiFlow continues monitoring it according to your plan.",
      },
    ],
    youDo: "Approve anything the workflow flags for a person to decide.",
    youGet: "Monitoring, support and ongoing improvements, without managing any of it yourself.",
  },
];

const TONE = {
  neutral: { tag: "border-line-strong bg-paper text-ink-2", badge: "bg-paper-alt text-ink" },
  amber: { tag: "border-amber/30 bg-amber-tint text-amber-ink", badge: "bg-amber-tint text-amber-ink" },
  blue: { tag: "border-blue/25 bg-blue-tint text-blue-ink", badge: "bg-blue-tint text-blue-ink" },
};

export function ProcessSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="how-title"
            eyebrow="How it works"
            title="From manual process to working automation."
            intro={<p>Three stages. We do the technical work in every one of them.</p>}
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm rounded-xl border border-blue/20 bg-blue-tint px-5 py-4 text-pretty text-[0.9375rem] leading-relaxed text-ink">
              <strong className="font-semibold">You don&rsquo;t need to become an AI expert.</strong>{" "}
              We handle the implementation.
            </p>
          </Reveal>
        </div>

        <RevealGroup as="ol" className="mt-14 grid gap-5 lg:grid-cols-3" stagger={0.1}>
          {STAGES.map((stage, i) => (
            <Reveal key={stage.n} as="li" y={14} className="relative">
              <article
                aria-labelledby={`stage-${stage.n}`}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <header className="border-b border-line p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-lg text-sm font-bold",
                        TONE[stage.tone].badge,
                      )}
                    >
                      {stage.n}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                        TONE[stage.tone].tag,
                      )}
                    >
                      {stage.cost}
                    </span>
                  </div>
                  <h3 id={`stage-${stage.n}`} className="mt-4 text-xl font-semibold text-ink">
                    {stage.title}
                  </h3>
                </header>

                <ol className="flex flex-col gap-4 p-6">
                  {stage.steps.map((step) => (
                    <li key={step.n} className="flex gap-3">
                      <span className="w-6 shrink-0 pt-0.5 text-xs font-semibold text-blue-ink tabular-nums">
                        {step.n}
                      </span>
                      <div>
                        <p className="text-[0.9375rem] font-semibold text-ink">{step.title}</p>
                        <p className="mt-0.5 text-pretty text-sm leading-6 text-ink-2">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <dl className="mt-auto grid gap-4 border-t border-dashed border-line-strong bg-paper p-6 text-sm leading-6">
                  <div>
                    <dt className="text-xs font-semibold text-ink-3">What you do</dt>
                    <dd className="mt-1 text-pretty text-ink-2">{stage.youDo}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-3">What you get</dt>
                    <dd className="mt-1 text-pretty font-medium text-ink">{stage.youGet}</dd>
                  </div>
                </dl>
              </article>

              {i < STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-4 z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-sm text-ink-3 lg:flex"
                >
                  →
                </span>
              )}
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
