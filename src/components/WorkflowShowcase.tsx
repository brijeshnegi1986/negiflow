"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, type MotionValue } from "framer-motion";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type DiagramNode = {
  id: string;
  label: string;
  icon: NodeIconId;
  angle: number; // degrees, SVG convention: 0=E, 90=S, 180=W, 270=N
};

type DiagramStep = {
  agentStatus: string;
  active: { nodeId: string; direction: "toNode" | "toAgent" }[];
  nodeStatus: string | null;
  celebrate?: boolean;
};

type Workflow = {
  agent: string;
  title: string;
  description: string;
  outcome: string;
  nodes: DiagramNode[];
  steps: DiagramStep[];
};

const WORKFLOWS: Workflow[] = [
  {
    agent: "AI Lead Agent",
    title: "Never miss a lead.",
    description: "Qualify new enquiries and update your CRM automatically.",
    outcome: "Qualified lead, ready for sales.",
    nodes: [
      { id: "gmail", label: "Gmail", icon: "gmail", angle: 180 },
      { id: "search", label: "Web Search", icon: "search", angle: 270 },
      { id: "hubspot", label: "HubSpot", icon: "hubspot", angle: 0 },
      { id: "slack", label: "Slack", icon: "slack", angle: 90 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "Calling Gmail", active: [{ nodeId: "gmail", direction: "toNode" }], nodeStatus: "Reading enquiry…" },
      { agentStatus: "Processing response", active: [{ nodeId: "gmail", direction: "toAgent" }], nodeStatus: "New lead found" },
      { agentStatus: "Researching company", active: [{ nodeId: "search", direction: "toNode" }], nodeStatus: "Searching…" },
      { agentStatus: "Processing response", active: [{ nodeId: "search", direction: "toAgent" }], nodeStatus: "Info found" },
      { agentStatus: "Updating CRM", active: [{ nodeId: "hubspot", direction: "toNode" }], nodeStatus: "Updating lead…" },
      { agentStatus: "Processing response", active: [{ nodeId: "hubspot", direction: "toAgent" }], nodeStatus: "Lead updated" },
      { agentStatus: "Notifying team", active: [{ nodeId: "slack", direction: "toNode" }], nodeStatus: "Sending message…" },
      { agentStatus: "Done", active: [{ nodeId: "slack", direction: "toAgent" }], nodeStatus: "Message sent", celebrate: true },
    ],
  },
  {
    agent: "AI Support Agent",
    title: "Turn emails into answers.",
    description: "Understand customer requests, find answers and escalate when needed.",
    outcome: "Faster support.",
    nodes: [
      { id: "gmail", label: "Gmail", icon: "gmail", angle: 180 },
      { id: "knowledge", label: "Knowledge Base", icon: "knowledge", angle: 320 },
      { id: "approval", label: "Human Approval", icon: "check", angle: 40 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "Calling Gmail", active: [{ nodeId: "gmail", direction: "toNode" }], nodeStatus: "Reading request…" },
      { agentStatus: "Processing response", active: [{ nodeId: "gmail", direction: "toAgent" }], nodeStatus: "Question identified" },
      { agentStatus: "Searching knowledge base", active: [{ nodeId: "knowledge", direction: "toNode" }], nodeStatus: "Looking up answer…" },
      { agentStatus: "Processing response", active: [{ nodeId: "knowledge", direction: "toAgent" }], nodeStatus: "Answer found" },
      { agentStatus: "Requesting approval", active: [{ nodeId: "approval", direction: "toNode" }], nodeStatus: "Awaiting review…" },
      { agentStatus: "Done", active: [{ nodeId: "approval", direction: "toAgent" }], nodeStatus: "Approved", celebrate: true },
    ],
  },
  {
    agent: "AI Social Agent",
    title: "From idea to published.",
    description: "Research, create, check and publish approved social content.",
    outcome: "Content without the busywork.",
    nodes: [
      { id: "search", label: "Research", icon: "search", angle: 180 },
      { id: "claude", label: "Claude", icon: "claude", angle: 270 },
      { id: "approval", label: "Approval", icon: "check", angle: 90 },
      { id: "instagram", label: "Instagram", icon: "instagram", angle: 320 },
      { id: "linkedin", label: "LinkedIn", icon: "linkedin", angle: 40 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "Gathering research", active: [{ nodeId: "search", direction: "toNode" }], nodeStatus: "Collecting trends…" },
      { agentStatus: "Processing response", active: [{ nodeId: "search", direction: "toAgent" }], nodeStatus: "Insights found" },
      { agentStatus: "Drafting with Claude", active: [{ nodeId: "claude", direction: "toNode" }], nodeStatus: "Writing draft…" },
      { agentStatus: "Processing response", active: [{ nodeId: "claude", direction: "toAgent" }], nodeStatus: "Draft ready" },
      { agentStatus: "Requesting approval", active: [{ nodeId: "approval", direction: "toNode" }], nodeStatus: "Awaiting review…" },
      { agentStatus: "Processing response", active: [{ nodeId: "approval", direction: "toAgent" }], nodeStatus: "Approved" },
      {
        agentStatus: "Publishing",
        active: [
          { nodeId: "instagram", direction: "toNode" },
          { nodeId: "linkedin", direction: "toNode" },
        ],
        nodeStatus: "Publishing…",
      },
      {
        agentStatus: "Done",
        active: [
          { nodeId: "instagram", direction: "toAgent" },
          { nodeId: "linkedin", direction: "toAgent" },
        ],
        nodeStatus: "Posted",
        celebrate: true,
      },
    ],
  },
  {
    agent: "AI Research Agent",
    title: "Research while you work.",
    description: "Search, analyse and turn information into a useful brief.",
    outcome: "Research, ready to review.",
    nodes: [
      { id: "question", label: "Question", icon: "question", angle: 180 },
      { id: "web", label: "Web", icon: "globe", angle: 270 },
      { id: "analysis", label: "Analysis", icon: "chart", angle: 0 },
      { id: "report", label: "Report", icon: "report", angle: 90 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "Reading question", active: [{ nodeId: "question", direction: "toNode" }], nodeStatus: "Reading question…" },
      { agentStatus: "Processing response", active: [{ nodeId: "question", direction: "toAgent" }], nodeStatus: "Scope defined" },
      { agentStatus: "Searching the web", active: [{ nodeId: "web", direction: "toNode" }], nodeStatus: "Searching…" },
      { agentStatus: "Processing response", active: [{ nodeId: "web", direction: "toAgent" }], nodeStatus: "Sources found" },
      { agentStatus: "Analysing sources", active: [{ nodeId: "analysis", direction: "toNode" }], nodeStatus: "Analysing…" },
      { agentStatus: "Processing response", active: [{ nodeId: "analysis", direction: "toAgent" }], nodeStatus: "Patterns found" },
      { agentStatus: "Writing report", active: [{ nodeId: "report", direction: "toNode" }], nodeStatus: "Writing…" },
      { agentStatus: "Done", active: [{ nodeId: "report", direction: "toAgent" }], nodeStatus: "Report ready", celebrate: true },
    ],
  },
  {
    agent: "AI Product Agent",
    title: "Turn feedback into insights.",
    description: "Find patterns across reviews, surveys and customer feedback.",
    outcome: "Clearer product decisions.",
    nodes: [
      { id: "feedback", label: "Feedback", icon: "chat", angle: 180 },
      { id: "analyse", label: "Analyse", icon: "chart", angle: 90 },
      { id: "insights", label: "Insights", icon: "bulb", angle: 0 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "Reading feedback", active: [{ nodeId: "feedback", direction: "toNode" }], nodeStatus: "Reading feedback…" },
      { agentStatus: "Processing response", active: [{ nodeId: "feedback", direction: "toAgent" }], nodeStatus: "Themes found" },
      { agentStatus: "Analysing patterns", active: [{ nodeId: "analyse", direction: "toNode" }], nodeStatus: "Analysing…" },
      { agentStatus: "Processing response", active: [{ nodeId: "analyse", direction: "toAgent" }], nodeStatus: "Patterns confirmed" },
      { agentStatus: "Compiling insights", active: [{ nodeId: "insights", direction: "toNode" }], nodeStatus: "Compiling…" },
      { agentStatus: "Done", active: [{ nodeId: "insights", direction: "toAgent" }], nodeStatus: "Insights ready", celebrate: true },
    ],
  },
  {
    agent: "AI Document Agent",
    title: "Let documents do the data entry.",
    description: "Extract information from documents and send it where it needs to go.",
    outcome: "Less manual work.",
    nodes: [
      { id: "email", label: "Email", icon: "envelope", angle: 180 },
      { id: "document", label: "Document", icon: "report", angle: 270 },
      { id: "extract", label: "Extract", icon: "extract", angle: 0 },
      { id: "database", label: "Database", icon: "database", angle: 90 },
    ],
    steps: [
      { agentStatus: "Ready", active: [], nodeStatus: null },
      { agentStatus: "New email received", active: [{ nodeId: "email", direction: "toNode" }], nodeStatus: "Reading email…" },
      { agentStatus: "Processing response", active: [{ nodeId: "email", direction: "toAgent" }], nodeStatus: "Attachment found" },
      { agentStatus: "Opening document", active: [{ nodeId: "document", direction: "toNode" }], nodeStatus: "Opening…" },
      { agentStatus: "Processing response", active: [{ nodeId: "document", direction: "toAgent" }], nodeStatus: "Document read" },
      { agentStatus: "Extracting data", active: [{ nodeId: "extract", direction: "toNode" }], nodeStatus: "Extracting…" },
      { agentStatus: "Processing response", active: [{ nodeId: "extract", direction: "toAgent" }], nodeStatus: "Data extracted" },
      { agentStatus: "Writing to database", active: [{ nodeId: "database", direction: "toNode" }], nodeStatus: "Saving…" },
      { agentStatus: "Done", active: [{ nodeId: "database", direction: "toAgent" }], nodeStatus: "Saved", celebrate: true },
    ],
  },
];

const STEP_DURATION = 1400;
const TRAVEL_DURATION = 950;

function deg2rad(d: number) {
  return (d * Math.PI) / 180;
}

const AGENT_R = 34;
const NODE_R = 118;
const NODE_W = 108;
const NODE_H = 44;
const VB_W = 380;
const VB_H = 320;
const CX = VB_W / 2;
const CY = VB_H / 2;

function MiniWorkflowDiagram({ workflow, active }: { workflow: Workflow; active: boolean }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const currentStepRef = useRef(0);
  const dotRefA = useRef<SVGCircleElement>(null);
  const dotRefB = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !active) return;
    let rafId = 0;
    let running = true;
    const start = performance.now();
    // Force the first tick to sync step state back to 0 — ensures the story
    // always starts fresh (Gmail lighting up first) each time this card
    // becomes active, rather than resuming wherever a prior run left off.
    currentStepRef.current = -1;

    function tick(now: number) {
      if (!running) return;
      const elapsed = Math.max(0, now - start);
      const stepIdx = Math.floor(elapsed / STEP_DURATION) % workflow.steps.length;
      const stepElapsed = elapsed % STEP_DURATION;

      if (stepIdx !== currentStepRef.current) {
        currentStepRef.current = stepIdx;
        setStep(stepIdx);
      }

      const current = workflow.steps[stepIdx];
      const travelT = Math.min(stepElapsed / TRAVEL_DURATION, 1);

      [dotRefA, dotRefB].forEach((ref, i) => {
        const call = current.active[i];
        if (!call || !ref.current) {
          ref.current?.setAttribute("opacity", "0");
          return;
        }
        const node = workflow.nodes.find((n) => n.id === call.nodeId);
        if (!node) return;
        const cos = Math.cos(deg2rad(node.angle));
        const sin = Math.sin(deg2rad(node.angle));
        const start2 = { x: CX + AGENT_R * cos, y: CY + AGENT_R * sin };
        const end2 = { x: CX + (NODE_R - 46) * cos, y: CY + (NODE_R - 46) * sin };
        const t = call.direction === "toNode" ? travelT : 1 - travelT;
        ref.current.setAttribute("cx", (start2.x + (end2.x - start2.x) * t).toFixed(1));
        ref.current.setAttribute("cy", (start2.y + (end2.y - start2.y) * t).toFixed(1));
        ref.current.setAttribute("opacity", "1");
      });

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, active, workflow]);

  const activeStep = prefersReducedMotion ? workflow.steps[1] : active ? workflow.steps[step] : workflow.steps[0];
  const activeIds = new Set(activeStep.active.map((a) => a.nodeId));
  const diagramLabel = `Workflow diagram: AI agent connects to ${workflow.nodes.map((n) => n.label).join(", ")}.`;

  return (
    <div role="img" aria-label={diagramLabel} className="w-full">
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} fill="none" aria-hidden="true" className="h-auto w-full text-ink">
      <defs>
        <filter id={`glow-${workflow.agent}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <circle cx={CX} cy={CY} r={140} className="fill-blue" opacity="0.05" filter={`url(#glow-${workflow.agent})`} />

      {workflow.nodes.map((node) => {
        const cos = Math.cos(deg2rad(node.angle));
        const sin = Math.sin(deg2rad(node.angle));
        const isActive = activeIds.has(node.id);
        return (
          <line
            key={node.id}
            x1={CX + AGENT_R * cos}
            y1={CY + AGENT_R * sin}
            x2={CX + (NODE_R - 46) * cos}
            y2={CY + (NODE_R - 46) * sin}
            className={isActive ? "stroke-blue" : "stroke-line-strong"}
            strokeWidth={isActive ? 2 : 1.25}
            strokeDasharray={isActive ? "5 6" : "1 6"}
            strokeLinecap="round"
            style={{ transition: "stroke 0.4s ease, stroke-width 0.4s ease" }}
          />
        );
      })}

      <circle ref={dotRefA} r="4" className={activeStep.active[0]?.direction === "toAgent" ? "fill-amber" : "fill-blue"} opacity="0" style={{ transition: "opacity 0.2s ease" }} />
      <circle ref={dotRefB} r="4" className={activeStep.active[1]?.direction === "toAgent" ? "fill-amber" : "fill-blue"} opacity="0" style={{ transition: "opacity 0.2s ease" }} />

      {workflow.nodes.map((node) => {
        const cos = Math.cos(deg2rad(node.angle));
        const sin = Math.sin(deg2rad(node.angle));
        const nx = CX + NODE_R * cos;
        const ny = CY + NODE_R * sin;
        const isActive = activeIds.has(node.id);
        return (
          <g key={node.id} style={{ transition: "opacity 0.4s ease" }}>
            <rect
              x={nx - NODE_W / 2}
              y={ny - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx="13"
              className={isActive ? "fill-blue/10 stroke-blue" : "fill-surface stroke-line-strong"}
              strokeWidth={isActive ? 1.6 : 1.1}
              style={{ transition: "fill 0.4s ease, stroke 0.4s ease" }}
            />
            <foreignObject x={nx - NODE_W / 2 + 9} y={ny - 8} width="16" height="16">
              <NodeIcon id={node.icon} active={isActive} className="size-4" />
            </foreignObject>
            <text
              x={nx - NODE_W / 2 + 31}
              y={ny + 4}
              className={isActive ? "fill-ink" : "fill-ink-2"}
              style={{ fontFamily: "var(--font-sans)", fontSize: "11.5px", fontWeight: isActive ? 700 : 600, transition: "fill 0.4s ease" }}
            >
              {node.label}
            </text>
          </g>
        );
      })}

      <g>
        <circle cx={CX} cy={CY} r={AGENT_R} className="fill-blue" />
        <circle cx={CX} cy={CY} r="10" className="stroke-ink/60 animate-spin-slow" strokeWidth="1" strokeDasharray="1 3" fill="none" />
        <circle cx={CX} cy={CY} r="3.4" className="fill-ink" />
        <circle cx={CX} cy={CY} r="12" className={activeStep.celebrate ? "stroke-amber animate-radar" : "stroke-ink animate-radar"} strokeWidth="1.5" fill="none" />
      </g>

      <text
        key={activeStep.agentStatus}
        x={CX}
        y={VB_H - 10}
        textAnchor="middle"
        className="animate-fade-in fill-ink-3 font-mono text-[10px] uppercase tracking-wide"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {activeStep.agentStatus}
        {activeStep.nodeStatus ? ` — ${activeStep.nodeStatus}` : ""}
      </text>
    </svg>
    </div>
  );
}

function interpolateClamped(x: number, input: number[], output: number[]) {
  if (x <= input[0]) return output[0];
  const last = input.length - 1;
  if (x >= input[last]) return output[last];
  for (let i = 0; i < last; i++) {
    if (x >= input[i] && x <= input[i + 1]) {
      const t = (x - input[i]) / (input[i + 1] - input[i]);
      return output[i] + (output[i + 1] - output[i]) * t;
    }
  }
  return output[last];
}

type CardStyle = { scale: number; y: number; opacity: number };

// Fraction of each card's own scroll segment spent transitioning out at the
// end (and, symmetrically, transitioning in for the next card). Kept small
// so most of the segment is a dead-flat "plateau" — the card holds at
// scale=1/opacity=1 with zero interpolation for a wide scroll range, rather
// than that state being a single knife-edge point a user has to fight the
// scroll to land on.
const EXIT_FRACTION = 0.35;

// Note: this deliberately avoids `useTransform` chained directly off
// `useScroll`'s scrollYProgress. With many overlapping narrow ranges
// (one per stacked card) sharing a single scroll source, Framer Motion's
// automatic native ScrollTimeline/WAAPI acceleration renders stale,
// non-monotonic values to the DOM even though the underlying MotionValue
// itself computes correctly — confirmed by comparing motionValue.get()
// against the rendered computed style. Interpolating manually here and
// pushing plain numbers through React state sidesteps that native path
// entirely and renders reliably.
function useCardTransform(scrollYProgress: MotionValue<number>, index: number, total: number, isLast: boolean): CardStyle {
  const step = 1 / total;
  // Raw breakpoints (in units of `step`) — entrance points below 0 are
  // unreachable since scrollYProgress never goes negative, and are dropped
  // (rather than clamped to 0) to keep breakpoints strictly increasing.
  // A leading (index-3) breakpoint at fully-invisible values is included so
  // that clamping below the range holds at 0 — without it, every card three
  // or more slots away would clamp to the *same* "far peek" value as the
  // card exactly two slots away, since both fall below their own range.
  // The (index) -> (index + 1 - EXIT_FRACTION) pair holds identical "active"
  // values, which is what creates the plateau.
  const plateauEnd = index + 1 - EXIT_FRACTION;
  const rawPoints = isLast
    ? [index - 3, index - 2, index - 1, index, plateauEnd]
    : [index - 3, index - 2, index - 1, index, plateauEnd, index + 1];
  const keepAt = rawPoints.map((p) => p * step >= 0);
  const buildRange = (values: number[]) => {
    const input: number[] = [];
    const output: number[] = [];
    rawPoints.forEach((p, i) => {
      if (!keepAt[i]) return;
      input.push(Math.min(1, p * step));
      output.push(values[i]);
    });
    return { input, output };
  };

  // Exactly two cards behind the active one are partially visible: the
  // immediate next card (near) and the one behind it (far). Anything
  // further back is fully invisible (0), matching a real physical deck.
  // No blur — background cards stay crisp; the active card physically
  // occludes them, which is what reads as "stacked" rather than any
  // depth-of-field effect.
  const scaleRange = buildRange(isLast ? [0.68, 0.76, 0.87, 1, 1] : [0.68, 0.76, 0.87, 1, 1, 0.94]);
  const yRange = buildRange(isLast ? [190, 140, 62, 0, 0] : [190, 140, 62, 0, 0, -40]);
  const opacityRange = buildRange(isLast ? [0, 0.2, 0.5, 1, 1] : [0, 0.2, 0.5, 1, 1, 0]);

  const compute = (p: number): CardStyle => ({
    scale: interpolateClamped(p, scaleRange.input, scaleRange.output),
    y: interpolateClamped(p, yRange.input, yRange.output),
    opacity: interpolateClamped(p, opacityRange.input, opacityRange.output),
  });

  const [style, setStyle] = useState<CardStyle>(() => compute(scrollYProgress.get()));
  useMotionValueEvent(scrollYProgress, "change", (latest) => setStyle(compute(latest)));
  return style;
}

function WorkflowCard({ workflow, active }: { workflow: Workflow; active: boolean }) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-3xl border border-line-strong bg-surface p-7 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-12">
      <div>
        <span className="text-sm text-ink-3">{workflow.agent}</span>
        <h3 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {workflow.title}
        </h3>
        <p className="mt-4 text-pretty text-base leading-relaxed text-ink-2 sm:text-lg">
          {workflow.description}
        </p>
        <div className="mt-7 border-l-2 border-amber pl-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-4">Outcome</span>
          <p className="mt-1 text-lg font-semibold text-balance text-ink sm:text-xl">{workflow.outcome}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-paper-alt p-2 sm:p-4">
        <MiniWorkflowDiagram workflow={workflow} active={active} />
      </div>
    </div>
  );
}

function FinalCard() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center rounded-3xl bg-blue p-8 text-ink shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:p-12 lg:p-16">
      <h3 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        What would you automate?
      </h3>
      <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-ink/75">
        Every business has different workflows. Tell us what takes too much
        time and we&rsquo;ll explore what an AI agent could handle.
      </p>
      <div className="mt-8">
        <Button href="#contact" variant="outline" className="border-ink/30 text-ink hover:border-ink/60">
          Tell us what you want to automate
        </Button>
      </div>
    </div>
  );
}

function useActiveIndex(scrollYProgress: MotionValue<number>, total: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.max(0, Math.min(total - 1, Math.round(latest * total)));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });
  return activeIndex;
}

export function WorkflowShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const total = WORKFLOWS.length + 1;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const activeIndex = useActiveIndex(scrollYProgress, total);

  return (
    <section id="use-cases" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">What we build</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              AI agents for real work.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              See how AI agents can connect to the tools your business
              already uses.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-sm text-ink-4">
              Examples of workflows we design and build — not a fixed
              catalogue, and not an official partnership with the tools shown.
            </p>
          </Reveal>
        </div>
      </Container>

      {prefersReducedMotion ? (
        <Container className="mt-14 flex flex-col gap-6 lg:mt-16">
          {WORKFLOWS.map((workflow) => (
            <WorkflowCard key={workflow.agent} workflow={workflow} active={false} />
          ))}
          <FinalCard />
        </Container>
      ) : (
        <div ref={containerRef} className="relative mt-14 lg:mt-16" style={{ height: `${total * 65}vh` }}>
          <div className="sticky top-[9vh] flex h-[82vh] items-center overflow-hidden">
            <Container className="relative h-full w-full">
              {WORKFLOWS.map((workflow, i) => (
                <StackedCard
                  key={workflow.agent}
                  index={i}
                  total={total}
                  scrollYProgress={scrollYProgress}
                  isLast={false}
                >
                  <WorkflowCard workflow={workflow} active={i === activeIndex} />
                </StackedCard>
              ))}
              <StackedCard index={WORKFLOWS.length} total={total} scrollYProgress={scrollYProgress} isLast>
                <FinalCard />
              </StackedCard>
            </Container>
            <div className="pointer-events-none absolute right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
              {Array.from({ length: total }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i === activeIndex
                      ? "h-5 w-1.5 rounded-full bg-blue transition-all duration-300"
                      : "h-1.5 w-1.5 rounded-full bg-ink-4 transition-all duration-300"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function StackedCard({
  index,
  total,
  scrollYProgress,
  isLast,
  children,
}: {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isLast: boolean;
  children: React.ReactNode;
}) {
  const { scale, y, opacity } = useCardTransform(scrollYProgress, index, total, isLast);
  // `inert` (not just pointer-events) keeps background cards' links out of
  // both the tab order and the accessibility tree while they're faded out
  // behind the active card — a pointer-events guard alone still lets keyboard
  // focus land on an invisible control.
  const isBackground = opacity < 0.5;
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        transform: `translateY(${y.toFixed(1)}px) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex: total - index,
      }}
      inert={isBackground}
    >
      <div className="max-h-full w-full overflow-y-auto">{children}</div>
    </div>
  );
}
