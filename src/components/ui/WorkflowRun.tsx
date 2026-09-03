"use client";

import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import { NodeIcon, type NodeIconId } from "./workflow-icons";

export type WorkflowStepKind = "trigger" | "agent" | "decision" | "tool" | "human";

export type WorkflowStep = {
  id: string;
  kind: WorkflowStepKind;
  label: string;
  detail: string;
  icon: NodeIconId;
};

type Status = "waiting" | "processing" | "completed";

const KIND_LABEL: Record<WorkflowStepKind, string> = {
  trigger: "Trigger",
  agent: "AI Agent",
  decision: "Decision",
  tool: "Tool",
  human: "Human",
};

function statusOf(index: number, activeIndex: number, total: number): Status {
  if (activeIndex >= total) return "completed";
  if (index < activeIndex) return "completed";
  if (index === activeIndex) return "processing";
  return "waiting";
}

function statusLabel(status: Status) {
  if (status === "completed") return "Completed";
  if (status === "processing") return "Processing";
  return "Waiting";
}

// Drives a slow, deterministic loop through each step so the panel reads as
// a system actually running rather than a static diagram: waiting -> each
// step processes in turn -> a hold at "all completed" -> restart. Reduced
// motion gets the settled end state with no timers at all.
function useActiveIndex(total: number) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(prefersReducedMotion ? total : -1);

  useEffect(() => {
    if (prefersReducedMotion || total === 0) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;
    let i = -1;

    function step() {
      if (cancelled) return;
      setActiveIndex(i);
      const duration = i === -1 ? 500 : i >= total ? 2200 : 900;
      timeoutId = setTimeout(() => {
        i = i >= total ? -1 : i + 1;
        step();
      }, duration);
    }

    step();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [total, prefersReducedMotion]);

  return activeIndex;
}

function KindTag({ kind }: { kind: WorkflowStepKind }) {
  return (
    <span
      className={cn(
        "font-mono text-[0.625rem] font-semibold tracking-wide uppercase",
        kind === "agent" && "text-blue-ink",
        kind === "decision" && "text-amber",
        (kind === "trigger" || kind === "tool" || kind === "human") && "text-ink-3",
      )}
    >
      {KIND_LABEL[kind]}
    </span>
  );
}

export function WorkflowRun({ steps }: { steps: WorkflowStep[] }) {
  const activeIndex = useActiveIndex(steps.length);
  const statuses = useMemo(
    () => steps.map((_, i) => statusOf(i, activeIndex, steps.length)),
    [steps, activeIndex],
  );

  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-2">
      <div className="flex items-stretch gap-0 sm:gap-0">
        {steps.map((step, i) => {
          const status = statuses[i];
          const prevStatus = i > 0 ? statuses[i - 1] : null;
          return (
            <div key={step.id} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-1 h-px w-6 shrink-0 transition-colors duration-500 sm:mx-2 sm:w-8",
                    prevStatus === "waiting" ? "bg-line-strong" : "bg-blue/50",
                  )}
                />
              )}
              <div
                className={cn(
                  "flex w-40 shrink-0 flex-col gap-3 rounded-xl border p-4 transition-colors duration-500 sm:w-44",
                  status === "processing" && "border-blue bg-blue-tint",
                  status === "completed" && "border-line-strong bg-surface",
                  status === "waiting" && "border-line bg-surface/60",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-500",
                      status === "waiting" ? "border-line bg-transparent" : "border-line-strong bg-paper-alt",
                    )}
                  >
                    <NodeIcon id={step.icon} active={status !== "waiting"} className="size-4.5" />
                  </span>
                  <KindTag kind={step.kind} />
                </div>

                <div>
                  <p className="text-sm leading-snug font-semibold text-ink">{step.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-3">{step.detail}</p>
                </div>

                <div className="mt-auto flex items-center gap-1.5 pt-1">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      status === "completed" && "bg-green",
                      status === "processing" && "bg-blue animate-pulse-node",
                      status === "waiting" && "bg-ink-4",
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-[0.625rem] uppercase tracking-wide",
                      status === "completed" && "text-green-ink",
                      status === "processing" && "text-blue-ink",
                      status === "waiting" && "text-ink-3",
                    )}
                  >
                    {statusLabel(status)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
