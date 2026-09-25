import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { cn } from "@/lib/utils";

type Step = { label: string; tag?: string; tone?: "ai" | "human" | "done" };

const BEFORE: Step[] = [
  { label: "Customer email" },
  { label: "Employee reads it" },
  { label: "Copies information" },
  { label: "Checks another system" },
  { label: "Updates spreadsheet" },
  { label: "Writes response" },
  { label: "Tells colleague" },
];

const AFTER: Step[] = [
  { label: "Customer email", tag: "Trigger" },
  { label: "NegiFlow", tag: "Workflow" },
  { label: "AI understands request", tag: "AI", tone: "ai" },
  { label: "Checks business rules", tag: "Rules" },
  { label: "Updates connected systems", tag: "Your tools" },
  { label: "Human approval where required", tag: "Human", tone: "human" },
  { label: "Customer receives response", tag: "Done", tone: "done" },
];

function FlowColumn({
  title,
  caption,
  steps,
  variant,
}: {
  title: string;
  caption: string;
  steps: Step[];
  variant: "before" | "after";
}) {
  const after = variant === "after";
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-2xl border p-5 sm:p-7",
        after ? "border-blue/25 bg-surface shadow-[0_24px_48px_-32px_rgba(26,111,212,0.35)]" : "border-line bg-paper-alt/60",
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className={cn("eyebrow", after ? "text-blue-ink" : "text-ink-3")}>{title}</h3>
        <span className="text-xs text-ink-3">{caption}</span>
      </div>

      <RevealGroup className="mt-6 flex flex-col" stagger={0.07}>
        {steps.map((step, i) => (
          <Reveal key={step.label} y={8} as="div">
            <div className="flex items-stretch gap-3.5">
              <div className="flex w-5 flex-col items-center">
                <span
                  className={cn(
                    "mt-3 size-2.5 shrink-0 rounded-full border-2",
                    after ? "border-blue bg-surface" : "border-ink-4 bg-paper-alt",
                    step.tone === "human" && "border-amber",
                    step.tone === "done" && "border-green bg-green",
                  )}
                />
                {i < steps.length - 1 && (
                  <span
                    className={cn(
                      "w-px flex-1",
                      after ? "bg-blue/40" : "border-l border-dashed border-ink-4",
                    )}
                  />
                )}
              </div>
              <div
                className={cn(
                  "mb-2 flex flex-1 items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5",
                  after ? "border-line bg-surface" : "border-line/80 bg-surface/60",
                  step.label === "NegiFlow" && "border-blue bg-blue text-on-brand",
                )}
              >
                <span
                  className={cn(
                    "text-sm font-medium",
                    step.label === "NegiFlow" ? "text-on-brand" : after ? "text-ink" : "text-ink-2",
                  )}
                >
                  {step.label}
                </span>
                {step.tag ? (
                  <span
                    className={cn(
                      "shrink-0 text-xs font-semibold",
                      step.label === "NegiFlow" ? "text-on-brand/80" : "text-ink-3",
                      step.tone === "ai" && "text-blue-ink",
                      step.tone === "human" && "text-amber-ink",
                      step.tone === "done" && "text-green-ink",
                    )}
                  >
                    {step.tag}
                  </span>
                ) : (
                  <span className="shrink-0 text-xs font-semibold text-ink-3">
                    Manual
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </RevealGroup>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="scroll-mt-24 border-t border-line bg-surface py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="problem-title"
            eyebrow="The problem"
            title="Your business already has a workflow. We make it work smarter."
            intro={
              <>
                <p>
                  Most businesses have repetitive work hiding inside everyday
                  operations — reading emails, copying information, updating
                  spreadsheets, checking calendars, sending follow-ups and
                  creating reports.
                </p>
                <p>
                  NegiFlow finds those repetitive processes and determines where
                  AI and automation can safely take the work off your
                  team&rsquo;s plate.
                </p>
              </>
            }
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <FlowColumn title="Before" caption="Every step by hand" steps={BEFORE} variant="before" />
          <FlowColumn title="After" caption="People step in only when needed" steps={AFTER} variant="after" />
        </div>
      </Container>
    </section>
  );
}
