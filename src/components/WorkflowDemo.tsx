"use client";

import { useMemo } from "react";
import { NodeIcon } from "./ui/workflow-icons";
import { Check } from "./ui/icons";
import { DEMO_EASE, DemoChip, DemoFrame, DemoTrigger } from "./DemoFrame";
import { useDemoTimeline } from "@/lib/useDemoTimeline";
import type { WorkflowDemoConfig } from "@/lib/category-demos";
import { cn } from "@/lib/utils";

/* An example workflow, one step at a time: the trigger arrives, then each
 * step appears, works and completes in turn, with a person's approval as one
 * of the steps. Phase 0 is the trigger alone, phase i + 1 is step i at work,
 * and the last phase shows every step done. */
export function WorkflowDemo({ demo }: { demo: WorkflowDemoConfig }) {
  const durations = useMemo(
    () => [1200, ...demo.steps.map((s) => (s.human ? 1900 : 1500)), 3400],
    [demo.steps],
  );
  const timeline = useDemoTimeline(durations);
  const { phase, done } = timeline;
  const status = done ? demo.finalLabel : phase === 0 ? demo.trigger.label : demo.steps[phase - 1].title;

  return (
    <DemoFrame timeline={timeline} title={demo.title} status={status} summary={demo.summary} caption={demo.caption}>
      <DemoTrigger meta={demo.trigger.meta} text={demo.trigger.text} />
      <ol className="space-y-2">
        {demo.steps.map((step, i) => {
          const shown = phase >= i + 1;
          const active = phase === i + 1;
          return (
            <li
              key={step.title}
              className={cn(
                "flex gap-3 rounded-xl border bg-paper/60 px-3.5 py-2.5 transition-[opacity,transform,border-color] duration-600",
                DEMO_EASE,
                shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                active ? (step.human ? "border-edge-strong" : "border-action/40") : "border-line",
              )}
            >
              <NodeIcon id={step.icon} active className="mt-0.5 size-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="relative h-5">
                  <p className="text-xs font-semibold text-ink">{step.title}</p>
                  <DemoChip show={active} tone={step.human ? "human" : "action"}>
                    {step.human ? "Waiting for you" : "Working"}
                  </DemoChip>
                  <DemoChip show={phase > i + 1} tone="green">
                    <Check className="size-3" />
                    {step.doneLabel}
                  </DemoChip>
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-2">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </DemoFrame>
  );
}
