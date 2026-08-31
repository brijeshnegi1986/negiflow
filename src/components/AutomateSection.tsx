"use client";

import { useMemo, useState } from "react";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { Check } from "./ui/icons";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  label: string;
  icon: NodeIconId;
  /** Verb phrase used to compose the live summary sentence below. */
  verb: string;
};

const TASKS: Task[] = [
  { id: "email", label: "Email", icon: "envelope", verb: "manage your inbox" },
  { id: "social", label: "Social", icon: "chat", verb: "keep your channels active" },
  { id: "lead-research", label: "Lead research", icon: "search", verb: "research new leads" },
  { id: "reporting", label: "Reporting", icon: "chart", verb: "pull your reports together" },
  { id: "data-entry", label: "Data entry", icon: "extract", verb: "handle data entry" },
  { id: "follow-up", label: "Customer follow-up", icon: "person", verb: "follow up with customers" },
  { id: "documents", label: "Document processing", icon: "knowledge", verb: "process your documents" },
];

function composeSummary(verbs: string[]) {
  if (verbs.length === 0) {
    return "Select what takes up your time — we’ll show what an AI agent could take over instead.";
  }
  const list =
    verbs.length === 1
      ? verbs[0]
      : `${verbs.slice(0, -1).join(", ")} and ${verbs[verbs.length - 1]}`;
  return `Your AI agent could ${list}.`;
}

// Evenly spaced around the hub, starting at the top and moving clockwise.
function radialPosition(index: number, total: number, radius: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) };
}

function Hub({
  selected,
  onToggle,
}: {
  selected: Set<string>;
  onToggle: (id: string) => void;
}) {
  const radius = 40;
  return (
    <div className="relative mx-auto hidden aspect-square w-full max-w-lg md:block">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {TASKS.map((task, i) => {
          const pos = radialPosition(i, TASKS.length, radius);
          const isOn = selected.has(task.id);
          return (
            <line
              key={task.id}
              x1="50"
              y1="50"
              x2={pos.x}
              y2={pos.y}
              vectorEffect="non-scaling-stroke"
              className={cn("transition-all duration-300", isOn ? "stroke-blue" : "stroke-line-strong")}
              strokeWidth={isOn ? 1.5 : 1}
            />
          );
        })}
      </svg>

      <div className="absolute top-1/2 left-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-line-strong bg-surface text-center shadow-[0_20px_50px_-24px_rgba(18,20,28,0.35)] lg:size-28">
        <span className="font-display text-2xl font-extrabold text-ink lg:text-3xl">{selected.size}</span>
        <span className="eyebrow text-ink-3">selected</span>
      </div>

      {TASKS.map((task, i) => {
        const pos = radialPosition(i, TASKS.length, radius);
        const isOn = selected.has(task.id);
        return (
          <button
            key={task.id}
            type="button"
            aria-pressed={isOn}
            onClick={() => onToggle(task.id)}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            className={cn(
              "absolute flex w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-xl border bg-surface px-2 py-2.5 text-center transition-all duration-300",
              isOn
                ? "border-blue shadow-[0_12px_30px_-16px_rgba(26,111,212,0.5)]"
                : "border-line-strong opacity-70 hover:opacity-100",
            )}
          >
            <NodeIcon id={task.icon} active={isOn} className="size-4 shrink-0" />
            <span className="text-[0.6875rem] leading-tight font-medium text-ink-2">{task.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function TaskList({
  selected,
  onToggle,
}: {
  selected: Set<string>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="flex flex-col divide-y divide-line md:hidden">
      {TASKS.map((task) => {
        const isOn = selected.has(task.id);
        return (
          <button
            key={task.id}
            type="button"
            aria-pressed={isOn}
            onClick={() => onToggle(task.id)}
            className="flex items-center justify-between gap-4 py-4 text-left"
          >
            <span className="flex items-center gap-3">
              <NodeIcon id={task.icon} active={isOn} className="size-4 shrink-0" />
              <span className={cn("text-[0.9375rem] font-medium", isOn ? "text-ink" : "text-ink-2")}>
                {task.label}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                isOn ? "border-blue bg-blue" : "border-line-strong",
              )}
            >
              {isOn && <Check className="size-3 text-on-brand" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function AutomateSection() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const summary = useMemo(() => {
    const verbs = TASKS.filter((t) => selected.has(t.id)).map((t) => t.verb);
    return composeSummary(verbs);
  }, [selected]);

  return (
    <section id="automate" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Tell us what&rsquo;s slow</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              What would you automate?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              Select the tasks that take too much of your time — watch them
              connect to the system that could take them over.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <Hub selected={selected} onToggle={toggle} />
              <TaskList selected={selected} onToggle={toggle} />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.16}>
              <div className="rounded-2xl border border-line-strong bg-surface p-8">
                <span className="eyebrow text-ink-3">Your AI agent</span>
                <p
                  key={summary}
                  className="mt-4 text-pretty font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {summary}
                </p>
                <div className="mt-7">
                  <Button href="#contact" variant="secondary">
                    Tell us what you want to automate
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
