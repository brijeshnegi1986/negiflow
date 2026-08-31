"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { Play, RotateCcw } from "./ui/icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type NodeKind = "input" | "agent" | "process" | "output";

type WorkflowNode = {
  id: string;
  label: string;
  icon: NodeIconId;
  kind: NodeKind;
  /** Hover/focus tooltip — what this step actually does. */
  description: string;
  /** Shown while/after this node runs during a click or Run sequence. */
  status: string;
};

type Scenario = {
  id: string;
  index: string;
  label: string;
  nodes: WorkflowNode[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "sales",
    index: "01",
    label: "Sales",
    nodes: [
      { id: "lead", label: "New Lead", icon: "bolt", kind: "input", description: "A new enquiry lands from your website, form or inbox.", status: "New enquiry" },
      { id: "research", label: "Research", icon: "search", kind: "agent", description: "AI researches the company, role and recent activity.", status: "Company researched" },
      { id: "qualify", label: "Qualify", icon: "decision", kind: "process", description: "AI scores the lead against how your business qualifies fit.", status: "High intent" },
      { id: "draft", label: "Draft Follow-up", icon: "envelope", kind: "process", description: "AI drafts a personalised follow-up, ready for your review.", status: "Response prepared" },
      { id: "review", label: "Review", icon: "shield", kind: "process", description: "You check the draft before anything goes out.", status: "Ready to send" },
      { id: "crm", label: "CRM Updated", icon: "database", kind: "output", description: "The lead, notes and next step are logged automatically.", status: "Lead updated ✓" },
    ],
  },
  {
    id: "marketing",
    index: "02",
    label: "Marketing",
    nodes: [
      { id: "idea", label: "Content Idea", icon: "bulb", kind: "input", description: "A campaign idea comes in from your team or calendar.", status: "New campaign idea" },
      { id: "ai-research", label: "AI Research", icon: "search", kind: "agent", description: "AI gathers relevant angles, data and examples.", status: "Finding relevant insights" },
      { id: "generate", label: "Generate", icon: "layout", kind: "process", description: "AI drafts the content in your voice and format.", status: "Draft created" },
      { id: "review", label: "Review", icon: "shield", kind: "process", description: "You approve or adjust before anything goes live.", status: "Ready for approval" },
      { id: "publish", label: "Publish", icon: "globe", kind: "process", description: "The content is published to the right channel.", status: "Published" },
      { id: "analyse", label: "Analyse", icon: "chart", kind: "output", description: "AI tracks performance and feeds insights back in.", status: "Performance captured" },
    ],
  },
  {
    id: "operations",
    index: "03",
    label: "Operations",
    nodes: [
      { id: "email", label: "Incoming Email", icon: "envelope", kind: "input", description: "A request or document arrives in your inbox.", status: "New request received" },
      { id: "ai-reads", label: "AI Reads", icon: "chat", kind: "agent", description: "AI reads and understands what's being asked.", status: "Understanding request" },
      { id: "extract", label: "Extract Data", icon: "extract", kind: "process", description: "AI pulls the specific fields your process needs.", status: "4 fields identified" },
      { id: "process", label: "Process", icon: "decision", kind: "process", description: "Your business rules are applied automatically.", status: "Applying workflow" },
      { id: "update", label: "Update System", icon: "database", kind: "process", description: "The right system of record is updated.", status: "Record updated" },
      { id: "notify", label: "Notify Team", icon: "check", kind: "output", description: "The right person is notified the work is done.", status: "Team notified ✓" },
    ],
  },
];

type RunState = "idle" | "processing" | "complete";

const STEP_MS = 550;
const SETTLE_MS = 220;

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// ---------------------------------------------------------------- node ui -

function shapeClasses(kind: NodeKind) {
  switch (kind) {
    case "input":
      return "size-12 rounded-full";
    case "agent":
      return "size-20 rounded-2xl";
    case "output":
      return "size-16 rounded-full";
    default:
      return "size-14 rounded-xl";
  }
}

function NodeButton({
  node,
  state,
  isHovered,
  onHoverChange,
  onActivate,
  disabled,
}: {
  node: WorkflowNode;
  state: RunState;
  isHovered: boolean;
  onHoverChange: (hovered: boolean) => void;
  onActivate: () => void;
  disabled: boolean;
}) {
  const isAgent = node.kind === "agent";
  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {isHovered && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute bottom-full z-10 mb-3 w-44 rounded-xl border border-line-strong bg-surface p-3 text-center shadow-[0_20px_40px_-20px_rgba(18,20,28,0.35)]"
          >
            <p className="text-pretty text-xs leading-relaxed text-ink-2">{node.description}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        title={node.description}
        aria-label={`${node.label}${state !== "idle" ? `, ${node.status}` : ""}`}
        disabled={disabled}
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
        onFocus={() => onHoverChange(true)}
        onBlur={() => onHoverChange(false)}
        onClick={onActivate}
        className={cn(
          "relative flex shrink-0 items-center justify-center border bg-surface transition-all duration-300 disabled:cursor-default",
          shapeClasses(node.kind),
          isAgent && "border-blue/30 bg-blue-tint",
          !isAgent && "border-line-strong",
          isHovered && "scale-[1.08] shadow-[0_16px_32px_-18px_rgba(18,20,28,0.3)]",
          state === "processing" && "border-blue",
          state === "complete" && "border-green",
        )}
      >
        {state === "processing" ? (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-blue/25 border-t-blue"
          />
        ) : (
          <NodeIcon
            id={node.icon}
            active={state === "complete" || isAgent}
            className={isAgent ? "size-7" : "size-5"}
          />
        )}

        {state === "complete" && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex size-4.5 items-center justify-center rounded-full border border-line-strong bg-surface text-green"
          >
            <svg viewBox="0 0 16 16" className="size-2.5" fill="none">
              <path d="M3 8.5L6.2 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </button>

      <span
        className={cn(
          "mt-3 max-w-24 text-center text-xs leading-tight font-semibold transition-colors duration-300",
          state === "idle" ? "text-ink-3" : "text-ink",
        )}
      >
        {node.label}
      </span>
      <span
        className={cn(
          "mt-1 h-3.5 text-center font-mono text-[0.625rem] leading-none tracking-wide transition-colors duration-300",
          state === "complete" ? "text-green-ink" : "text-blue",
        )}
      >
        {state !== "idle" ? node.status : ""}
      </span>
    </div>
  );
}

// ------------------------------------------------------------- desktop row -

const DESKTOP_VB = { w: 920, h: 170 };

function xFor(i: number, total: number) {
  const margin = 64;
  return margin + (i / (total - 1)) * (DESKTOP_VB.w - margin * 2);
}

function DesktopFlow({
  nodes,
  states,
  hoveredId,
  onHoverChange,
  onActivate,
  signal,
  disabled,
  reducedMotion,
}: {
  nodes: WorkflowNode[];
  states: Record<string, RunState>;
  hoveredId: string | null;
  onHoverChange: (id: string | null) => void;
  onActivate: (node: WorkflowNode) => void;
  signal: { from: string; to: string } | null;
  disabled: boolean;
  reducedMotion: boolean;
}) {
  const positions = nodes.map((_, i) => xFor(i, nodes.length));

  return (
    <div className="relative w-full" style={{ aspectRatio: `${DESKTOP_VB.w} / ${DESKTOP_VB.h}` }}>
      <svg
        viewBox={`0 0 ${DESKTOP_VB.w} ${DESKTOP_VB.h}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        fill="none"
      >
        {nodes.slice(1).map((node, idx) => {
          const i = idx + 1;
          const prev = nodes[i - 1];
          const isCarrying = signal && signal.from === prev.id && signal.to === node.id;
          const isSettled = states[node.id] === "complete" || states[node.id] === "processing";
          return (
            <line
              key={node.id}
              x1={positions[i - 1]}
              y1={DESKTOP_VB.h / 2}
              x2={positions[i]}
              y2={DESKTOP_VB.h / 2}
              strokeWidth={isCarrying ? 2 : 1.5}
              strokeLinecap="round"
              className={cn(
                "transition-colors duration-300",
                isCarrying ? "stroke-blue" : isSettled ? "stroke-blue/35" : "stroke-line-strong",
              )}
            />
          );
        })}

        {signal &&
          !reducedMotion &&
          (() => {
            const fromIdx = nodes.findIndex((n) => n.id === signal.from);
            const toIdx = nodes.findIndex((n) => n.id === signal.to);
            if (fromIdx === -1 || toIdx === -1) return null;
            return (
              <motion.circle
                key={`${signal.from}-${signal.to}`}
                r={5}
                className="fill-blue"
                initial={{ cx: positions[fromIdx], cy: DESKTOP_VB.h / 2, opacity: 0 }}
                animate={{ cx: positions[toIdx], cy: DESKTOP_VB.h / 2, opacity: 1 }}
                transition={{ duration: STEP_MS / 1000, ease: "easeInOut" }}
              />
            );
          })()}
      </svg>

      {nodes.map((node, i) => (
        <div
          key={node.id}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(positions[i] / DESKTOP_VB.w) * 100}%` }}
        >
          <NodeButton
            node={node}
            state={states[node.id] ?? "idle"}
            isHovered={hoveredId === node.id}
            onHoverChange={(hovered) => onHoverChange(hovered ? node.id : null)}
            onActivate={() => onActivate(node)}
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
}

// -------------------------------------------------------------- mobile list -

function MobileFlow({
  nodes,
  states,
  onActivate,
  disabled,
}: {
  nodes: WorkflowNode[];
  states: Record<string, RunState>;
  onActivate: (node: WorkflowNode) => void;
  disabled: boolean;
}) {
  return (
    <div className="relative flex flex-col">
      {nodes.map((node, i) => {
        const state = states[node.id] ?? "idle";
        const isAgent = node.kind === "agent";
        return (
          <div key={node.id} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <button
                type="button"
                title={node.description}
                aria-label={`${node.label}${state !== "idle" ? `, ${node.status}` : ""}`}
                disabled={disabled}
                onClick={() => onActivate(node)}
                className={cn(
                  "relative flex size-12 shrink-0 items-center justify-center rounded-full border bg-surface transition-colors duration-300 disabled:cursor-default",
                  isAgent && "border-blue/30 bg-blue-tint",
                  !isAgent && "border-line-strong",
                  state === "processing" && "border-blue",
                  state === "complete" && "border-green",
                )}
              >
                {state === "processing" ? (
                  <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-blue/25 border-t-blue" />
                ) : (
                  <NodeIcon id={node.icon} active={state === "complete" || isAgent} className="size-5" />
                )}
                {state === "complete" && (
                  <span aria-hidden="true" className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full border border-line-strong bg-surface text-green">
                    <svg viewBox="0 0 16 16" className="size-2.5" fill="none">
                      <path d="M3 8.5L6.2 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </button>
              {i < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "my-1 w-px flex-1 transition-colors duration-300",
                    state === "complete" ? "bg-blue/35" : "bg-line-strong",
                  )}
                />
              )}
            </div>
            <div className="flex flex-col pb-6">
              <span className={cn("text-sm font-semibold transition-colors duration-300", state === "idle" ? "text-ink-3" : "text-ink")}>
                {node.label}
              </span>
              <span className="mt-0.5 text-xs leading-relaxed text-ink-2">{node.description}</span>
              <span className={cn("mt-1 h-4 font-mono text-[0.6875rem] tracking-wide", state === "complete" ? "text-green-ink" : "text-blue")}>
                {state !== "idle" ? node.status : ""}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// --------------------------------------------------------------- top level -

export function InteractiveWorkflow() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const scenarioRef = useRef(scenario);

  const prefersReducedMotion = usePrefersReducedMotion();
  const baseId = useId();
  const runId = useRef(0);

  const [states, setStates] = useState<Record<string, RunState>>({});
  const [playing, setPlaying] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [signal, setSignal] = useState<{ from: string; to: string } | null>(null);
  const [liveMessage, setLiveMessage] = useState("");

  const allComplete = scenario.nodes.every((n) => states[n.id] === "complete");

  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);

  // Selecting a scenario resets the diagram's transient state — done here,
  // in the event handler, rather than in an effect keyed on scenarioId,
  // so it happens exactly once per click instead of as a reactive side
  // effect of the state it itself just set.
  function selectScenario(id: string) {
    runId.current += 1;
    setScenarioId(id);
    setPlaying(false);
    setStates({});
    setSignal(null);
    setHoveredId(null);
  }

  async function runWorkflow() {
    const myRun = ++runId.current;
    setPlaying(true);
    setStates({});
    setSignal(null);

    if (prefersReducedMotion) {
      const complete: Record<string, RunState> = {};
      scenarioRef.current.nodes.forEach((n) => (complete[n.id] = "complete"));
      setStates(complete);
      setLiveMessage(`${scenarioRef.current.label} workflow complete.`);
      setPlaying(false);
      return;
    }

    for (let i = 0; i < scenarioRef.current.nodes.length; i++) {
      if (runId.current !== myRun) return;
      const node = scenarioRef.current.nodes[i];
      const prev = scenarioRef.current.nodes[i - 1];
      if (prev) setSignal({ from: prev.id, to: node.id });
      setStates((s) => ({ ...s, [node.id]: "processing" }));
      setLiveMessage(`${node.label}: ${node.status}`);
      await sleep(STEP_MS);
      if (runId.current !== myRun) return;
      setSignal(null);
      setStates((s) => ({ ...s, [node.id]: "complete" }));
      await sleep(SETTLE_MS);
    }
    if (runId.current !== myRun) return;
    setLiveMessage(`${scenarioRef.current.label} workflow complete.`);
    setPlaying(false);
  }

  // A single, subtle autoplay on first load — never repeats, and never
  // runs at all under reduced motion.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setTimeout(() => {
      runWorkflow();
    }, 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function focusScenarioTab(index: number) {
    const target = SCENARIOS[index];
    if (!target) return;
    selectScenario(target.id);
    document.getElementById(`${baseId}-tab-${target.id}`)?.focus();
  }

  function handleScenarioKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusScenarioTab((index + 1) % SCENARIOS.length);
        return;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusScenarioTab((index - 1 + SCENARIOS.length) % SCENARIOS.length);
        return;
      case "Home":
        event.preventDefault();
        focusScenarioTab(0);
        return;
      case "End":
        event.preventDefault();
        focusScenarioTab(SCENARIOS.length - 1);
        return;
      default:
        return;
    }
  }

  function handleNodeActivate(node: WorkflowNode) {
    if (playing) return;
    const myRun = ++runId.current;
    setStates((s) => ({ ...s, [node.id]: "processing" }));
    setLiveMessage(`${node.label}: ${node.status}`);
    if (prefersReducedMotion) {
      setStates((s) => ({ ...s, [node.id]: "complete" }));
      return;
    }
    setTimeout(() => {
      if (runId.current !== myRun) return;
      setStates((s) => ({ ...s, [node.id]: "complete" }));
    }, 700);
  }

  return (
    <div className="rounded-3xl border border-line-strong bg-surface shadow-[0_40px_100px_-56px_rgba(18,20,28,0.28)]">
      <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div role="tablist" aria-label="Workflow scenario" className="-mx-1 flex items-center gap-1 overflow-x-auto px-1">
          {SCENARIOS.map((s, i) => {
            const isActive = scenarioId === s.id;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={isActive}
                id={`${baseId}-tab-${s.id}`}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectScenario(s.id)}
                onKeyDown={(event) => handleScenarioKeyDown(event, i)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200",
                  isActive ? "text-ink" : "text-ink-3 hover:text-ink-2",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="workflow-scenario-pill"
                    className="absolute inset-0 rounded-full bg-blue-tint"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <span className={cn("font-mono text-[0.6875rem]", isActive ? "text-blue" : "text-ink-3")}>
                    {s.index}
                  </span>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={runWorkflow}
          disabled={playing}
          className={cn(
            "inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 sm:self-auto",
            playing
              ? "border-line-strong text-ink-3"
              : "border-blue text-blue hover:bg-blue-tint",
          )}
        >
          {playing ? (
            <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-blue/25 border-t-blue" />
          ) : allComplete ? (
            <RotateCcw className="size-3.5" />
          ) : (
            <Play className="size-3.5" />
          )}
          {playing ? "Processing…" : allComplete ? "Run again" : "Run workflow"}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {liveMessage}
      </p>

      <div className="px-6 py-12 sm:px-8 lg:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${scenario.id}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hidden lg:block">
              <DesktopFlow
                nodes={scenario.nodes}
                states={states}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                onActivate={handleNodeActivate}
                signal={signal}
                disabled={playing}
                reducedMotion={prefersReducedMotion}
              />
            </div>
            <div className="lg:hidden">
              <MobileFlow nodes={scenario.nodes} states={states} onActivate={handleNodeActivate} disabled={playing} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
