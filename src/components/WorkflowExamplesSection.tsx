"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { Check, RotateCcw } from "./ui/icons";
import { buttonStyles } from "./ui/Button";
import { useStepCycle } from "@/lib/useStepCycle";
import { cn } from "@/lib/utils";

type Kind = "trigger" | "ai" | "rules" | "system" | "human" | "outcome";

type Step = { label: string; detail: string; kind: Kind; icon: NodeIconId };

type Example = {
  id: string;
  title: string;
  summary: string;
  humanNote: string;
  steps: Step[];
};

const KIND_LABEL: Record<Kind, string> = {
  trigger: "Trigger",
  ai: "AI",
  rules: "Rules",
  system: "System",
  human: "Human",
  outcome: "Outcome",
};

const EXAMPLES: Example[] = [
  {
    id: "booking",
    title: "Automated Booking System",
    summary:
      "A booking request arrives by email or web form. The details are pulled out, checked against how the business operates, and the booking is confirmed. A person steps in only when something doesn't fit.",
    humanNote: "Unusual requests or missing details go to a person before anything is confirmed.",
    steps: [
      { label: "Customer enquiry", detail: "A booking request arrives by email or web form.", kind: "trigger", icon: "envelope" },
      { label: "AI reads the request", detail: "Understands what the customer is asking for.", kind: "ai", icon: "bulb" },
      { label: "Extracts booking details", detail: "Service, date, time and customer details.", kind: "ai", icon: "extract" },
      { label: "Checks business rules", detail: "Opening hours, notice period, service type.", kind: "rules", icon: "decision" },
      { label: "Checks calendar", detail: "Confirms staff and resource availability.", kind: "system", icon: "calendar" },
      { label: "Identifies missing information", detail: "Asks the customer for anything that's unclear.", kind: "ai", icon: "question" },
      { label: "Human approval if needed", detail: "Anything unusual is flagged to your team.", kind: "human", icon: "person" },
      { label: "Calendar updated", detail: "The booking is added to the schedule.", kind: "system", icon: "calendar" },
      { label: "Customer confirmation", detail: "A clear confirmation is sent to the customer.", kind: "outcome", icon: "check" },
    ],
  },
  {
    id: "leads",
    title: "Lead Management",
    summary:
      "A new enquiry is qualified and logged straight away, so the sales team spends its time on conversations instead of data entry.",
    humanNote: "Your sales team decides what happens with every qualified lead.",
    steps: [
      { label: "New enquiry", detail: "From your website, email or ads.", kind: "trigger", icon: "envelope" },
      { label: "AI qualifies enquiry", detail: "Compared against the customers you want.", kind: "ai", icon: "bulb" },
      { label: "Extracts requirements", detail: "Budget, timing and what they need.", kind: "ai", icon: "extract" },
      { label: "Updates CRM", detail: "Contact and notes logged automatically.", kind: "system", icon: "hubspot" },
      { label: "Notifies sales team", detail: "A summary lands where your team works.", kind: "human", icon: "slack" },
      { label: "Schedules follow-up", detail: "A reminder is set at the right time.", kind: "outcome", icon: "calendar" },
    ],
  },
  {
    id: "content",
    title: "Content Workflow",
    summary:
      "Your business strategy becomes a steady stream of on-brand content. Nothing is published until a person has approved it.",
    humanNote: "Every piece is approved by a person before it's published.",
    steps: [
      { label: "Business strategy", detail: "Your goals, audience and brand voice.", kind: "trigger", icon: "knowledge" },
      { label: "AI generates content", detail: "Drafts written to your guidelines.", kind: "ai", icon: "bulb" },
      { label: "Quality control", detail: "Checked for accuracy, tone and brand rules.", kind: "rules", icon: "shield" },
      { label: "Human approval", detail: "You approve, edit or reject each draft.", kind: "human", icon: "person" },
      { label: "Scheduled publishing", detail: "Posted to your channels on schedule.", kind: "system", icon: "calendar" },
      { label: "Performance monitoring", detail: "Results tracked to improve the next round.", kind: "outcome", icon: "chart" },
    ],
  },
];

function WorkflowRunner({ example, runKey }: { example: Example; runKey: number }) {
  const { statusOf } = useStepCycle(example.steps.length, { stepMs: 850, runKey });

  return (
    <ol className="relative flex flex-col" aria-label={`${example.title} workflow steps`}>
      {example.steps.map((step, i) => {
        const status = statusOf(i);
        const last = i === example.steps.length - 1;
        return (
          <li key={step.label} className="relative flex gap-3.5">
            {!last && (
              <span aria-hidden="true" className="absolute top-10 bottom-0 left-[1.1875rem] w-px bg-line">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 bg-blue transition-[height] duration-500 ease-out",
                    status === "done" ? "h-full" : "h-0",
                  )}
                />
              </span>
            )}
            <span
              className={cn(
                "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-400",
                status === "active" && "border-blue bg-blue-tint",
                status === "done" && "border-line-strong bg-surface",
                status === "waiting" && "border-line bg-paper",
                step.kind === "human" && status !== "waiting" && "border-amber/50 bg-amber-tint",
              )}
            >
              <NodeIcon id={step.icon} active={status !== "waiting"} className="size-[1.125rem]" />
            </span>
            <div
              className={cn(
                "min-w-0 flex-1 pb-5 transition-opacity duration-400",
                last && "pb-0",
                status === "waiting" && "opacity-50",
              )}
            >
              <div className="flex items-center gap-2 pt-0.5">
                <p className="text-[0.9375rem] font-semibold text-ink">{step.label}</p>
                <span
                  className={cn(
                    "rounded border px-1.5 text-xs leading-5 font-semibold",
                    step.kind === "ai" ? "border-blue/20 bg-blue-tint text-blue-ink" : "border-line text-ink-3",
                    step.kind === "human" && "border-amber/30 bg-amber-tint text-amber-ink",
                    step.kind === "outcome" && "border-green/25 bg-green-tint text-green-ink",
                  )}
                >
                  {KIND_LABEL[step.kind]}
                </span>
                {status === "done" && (
                  <Check aria-hidden="true" className="ml-auto size-4 shrink-0 text-green" />
                )}
              </div>
              <p className="mt-0.5 text-sm leading-6 text-ink-3">{step.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function WorkflowExamplesSection() {
  const [activeId, setActiveId] = useState(EXAMPLES[0].id);
  const [runKey, setRunKey] = useState(0);
  const baseId = useId();
  const active = EXAMPLES.find((e) => e.id === activeId) ?? EXAMPLES[0];

  function select(index: number, focus = false) {
    const next = EXAMPLES[(index + EXAMPLES.length) % EXAMPLES.length];
    setActiveId(next.id);
    setRunKey((k) => k + 1);
    if (focus) document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: EXAMPLES.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key], true);
    }
  }

  return (
    <section id="examples" aria-labelledby="examples-title" className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28">
      <Container>
        <SectionHeading
          id="examples-title"
          split
          eyebrow="Workflow examples"
          title="See what automation looks like in the real world."
          intro={
            <p>
              Pick an example to watch it run, step by step. These are
              illustrative workflows showing the kind of thing we build. They
              aren&rsquo;t customer case studies.
            </p>
          }
        />

        <Reveal delay={0.1} y={16}>
          <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-4">
              <div
                role="tablist"
                aria-label="Workflow examples"
                aria-orientation="vertical"
                className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible"
              >
                {EXAMPLES.map((example, i) => {
                  const selected = example.id === activeId;
                  return (
                    <button
                      key={example.id}
                      id={`${baseId}-tab-${example.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className={cn(
                        "flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-200 lg:py-4",
                        selected
                          ? "border-blue bg-blue-tint"
                          : "border-line bg-paper hover:border-line-strong",
                      )}
                    >
                      <span className="text-sm font-semibold whitespace-nowrap text-ink lg:text-base">
                        {example.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 hidden lg:block">
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{active.summary}</p>
                <p className="mt-5 flex gap-2.5 rounded-xl border border-amber/25 bg-amber-tint px-4 py-3 text-sm leading-6 text-ink-2">
                  <NodeIcon id="person" active className="mt-0.5 size-4 shrink-0" />
                  {active.humanNote}
                </p>
              </div>
            </div>

            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active.id}`}
              className="min-w-0 rounded-2xl border border-line bg-paper p-5 sm:p-7 lg:col-span-8"
            >
              <div className="mb-6 lg:hidden">
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{active.summary}</p>
                <p className="mt-4 flex gap-2.5 rounded-xl border border-amber/25 bg-amber-tint px-4 py-3 text-sm leading-6 text-ink-2">
                  <NodeIcon id="person" active className="mt-0.5 size-4 shrink-0" />
                  {active.humanNote}
                </p>
              </div>

              <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4">
                <p className="text-sm font-semibold text-ink">
                  {active.title}
                  <span className="ml-2 font-normal text-ink-3">· {active.steps.length} steps</span>
                </p>
                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  className={buttonStyles({ variant: "tertiary", size: "sm" })}
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Replay
                </button>
              </div>

              <WorkflowRunner key={`${active.id}-${runKey}`} example={active} runKey={runKey} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
