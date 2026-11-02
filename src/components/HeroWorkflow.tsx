"use client";

import { cn } from "@/lib/utils";
import { useStepCycle, type StepStatus } from "@/lib/useStepCycle";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { Check } from "./ui/icons";

type Node = {
  id: string;
  tag: string;
  label: string;
  icon: NodeIconId;
  tone?: "ai" | "human";
  detail: React.ReactNode;
};

function Chip({ children, tone }: { children: React.ReactNode; tone?: "blue" | "human" | "green" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs leading-4 font-medium",
        !tone && "border-line bg-paper text-ink-2",
        tone === "blue" && "border-action/20 bg-action-tint text-action-ink",
        // A person's step reads as the solid one rather than a second
        // accent colour: stronger edge and full-strength ink.
        tone === "human" && "border-edge-strong bg-surface text-ink",
        tone === "green" && "border-green/25 bg-green-tint text-green-ink",
      )}
    >
      {children}
    </span>
  );
}

const NODES: Node[] = [
  {
    id: "enquiry",
    tag: "Trigger",
    label: "Customer enquiry arrives",
    icon: "gmail",
    detail: <span className="italic">&ldquo;Can I book an appointment for Friday at 9am?&rdquo;</span>,
  },
  {
    id: "understand",
    tag: "AI",
    tone: "ai",
    label: "AI understands the request",
    icon: "bulb",
    detail: (
      <span className="flex flex-wrap gap-1">
        <Chip tone="blue">Booking request</Chip>
        <Chip>Fri 9:00am</Chip>
        <Chip>1 hour</Chip>
      </span>
    ),
  },
  {
    id: "rules",
    tag: "Rules",
    label: "Checks your business rules",
    icon: "decision",
    detail: (
      <span className="flex flex-wrap gap-1">
        <Chip>Opening hours ✓</Chip>
        <Chip>Notice period ✓</Chip>
      </span>
    ),
  },
  {
    id: "systems",
    tag: "Your tools",
    label: "Calendar, CRM & email updated",
    icon: "calendar",
    detail: (
      <span className="flex items-center gap-1.5">
        <NodeIcon id="calendar" active className="size-3.5" />
        <NodeIcon id="hubspot" active className="size-3.5" />
        <NodeIcon id="gmail" active className="size-3.5" />
        <span className="ml-1">Existing tools, no new software</span>
      </span>
    ),
  },
  {
    id: "approval",
    tag: "Human",
    tone: "human",
    label: "Your approval, when required",
    icon: "person",
    detail: <Chip tone="human">Waits for a person on anything unusual</Chip>,
  },
  {
    id: "response",
    tag: "Done",
    label: "Customer receives a response",
    icon: "envelope",
    detail: <Chip tone="green">Confirmation sent</Chip>,
  },
];

function StatusDot({ status }: { status: StepStatus }) {
  if (status === "done") {
    return (
      <span className="flex size-4 items-center justify-center rounded-full bg-green text-on-action">
        <Check className="size-2.5" />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "size-2 rounded-full",
        status === "active" ? "animate-pulse-node bg-action" : "bg-line-strong",
      )}
    />
  );
}

/**
 * The hero's product-style visual: one enquiry moving through a workflow
 * that sits between the tools a business already uses, with a human
 * approval step in the loop. Illustrative, not a live customer system.
 */
export function HeroWorkflow() {
  const { activeIndex, statusOf } = useStepCycle(NODES.length);
  const complete = activeIndex >= NODES.length;

  return (
    <figure
      aria-label="Example workflow: a customer enquiry is understood by AI, checked against business rules, updates calendar, CRM and email, waits for human approval when required, and the customer receives a response."
      className="relative"
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_2px_rgba(30,34,53,0.04),0_24px_48px_-24px_rgba(30,34,53,0.18)]">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
              <span className="size-2.5 rounded-full bg-line-strong" />
            </span>
            <span className="truncate text-xs font-medium text-ink-2">
              Booking enquiry workflow
            </span>
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium transition-colors duration-300",
              complete
                ? "border-green/25 bg-green-tint text-green-ink"
                : "border-action/20 bg-action-tint text-action-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", complete ? "bg-green" : "animate-pulse-node bg-action")}
            />
            {complete ? "Completed" : "Running"}
          </span>
        </div>

        <ol className="relative px-4 py-5 sm:px-6 sm:py-6">
          {NODES.map((node, i) => {
            const status = statusOf(i);
            const last = i === NODES.length - 1;
            return (
              <li key={node.id} className="relative flex gap-3.5 sm:gap-4">
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute top-10 bottom-0 left-[1.1875rem] w-px bg-line"
                  >
                    <span
                      className={cn(
                        "absolute inset-x-0 top-0 bg-action transition-[height] duration-700 ease-out",
                        status === "done" ? "h-full" : "h-0",
                      )}
                    />
                  </span>
                )}
                <span
                  className={cn(
                    "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500",
                    status === "active" && "border-action bg-action-tint",
                    status === "done" && "border-line-strong bg-surface",
                    status === "waiting" && "border-line bg-paper",
                  )}
                >
                  <NodeIcon id={node.icon} active={status !== "waiting"} className="size-[1.125rem]" />
                </span>

                <div
                  className={cn(
                    "min-w-0 flex-1 pb-4 transition-opacity duration-500",
                    last && "pb-0",
                    status === "waiting" && "opacity-55",
                  )}
                >
                  <div className="flex items-center justify-between gap-3 pt-0.5">
                    <p className="min-w-0 text-sm font-semibold text-ink">{node.label}</p>
                    <StatusDot status={status} />
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs leading-5 text-ink-3">
                    <span
                      className={cn(
                        "hidden shrink-0 text-xs font-semibold sm:inline",
                        node.tone === "ai" && "text-action-ink",
                        node.tone === "human" && "text-ink",
                      )}
                    >
                      {node.tag}
                    </span>
                    <span className="min-w-0">{node.detail}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-3">
        Example workflow. NegiFlow connects the work between the tools you already use.
      </figcaption>
    </figure>
  );
}
