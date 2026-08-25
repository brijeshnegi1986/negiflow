"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

// A workflow is modelled as a real agent pipeline — input, the agent
// itself, the context it consults, the decision it makes, the action it
// takes and the output that's produced — rather than a hub of tools
// orbiting the agent. The agent is always stage index 1; the other five
// stages carry the workflow's specific tools/concepts.
type PipelineStage = {
  id: string;
  kind: "input" | "agent" | "context" | "decision" | "action" | "output";
  label: string;
  icon: NodeIconId;
};

type DiagramStep = {
  agentStatus: string;
  // Index (0-4) of the connector currently carrying the data pulse, i.e.
  // the line between stage[segment] and stage[segment+1]. null while no
  // pulse is in transit.
  activeSegment: number | null;
  // Index (0-5) of the single stage currently executing (green pulsing
  // border). null once the run has settled (celebrate) or before it starts.
  executingIdx: number | null;
  // Stages 0..completedUpTo are already finished (green tick, dim border).
  // -1 means nothing has completed yet.
  completedUpTo: number;
  stageStatus: string | null;
  celebrate?: boolean;
};

type Workflow = {
  agent: string;
  title: string;
  description: string;
  outcome: string;
  stages: PipelineStage[]; // exactly 6: input, agent, context, decision, action, output
  steps: DiagramStep[];
};

function pipeline(
  input: [string, NodeIconId],
  context: [string, NodeIconId],
  decision: [string, NodeIconId],
  action: [string, NodeIconId],
  output: [string, NodeIconId],
): PipelineStage[] {
  return [
    { id: "input", kind: "input", label: input[0], icon: input[1] },
    { id: "agent", kind: "agent", label: "AI Agent", icon: "chat" },
    { id: "context", kind: "context", label: context[0], icon: context[1] },
    { id: "decision", kind: "decision", label: decision[0], icon: decision[1] },
    { id: "action", kind: "action", label: action[0], icon: action[1] },
    { id: "output", kind: "output", label: output[0], icon: output[1] },
  ];
}

// One stage executes per step, strictly left to right — input, then agent,
// then context, then decision, then action, then output — each becoming
// "completed" (ticked) the instant the next one starts executing. A final
// rest step shows the whole pipeline settled/ticked before it loops.
function pipelineSteps(labels: {
  toAgent: string;
  toContext: string;
  toDecision: string;
  toAction: string;
  toOutput: string;
  contextStatus: string;
  decisionStatus: string;
  actionStatus: string;
  outputStatus: string;
}): DiagramStep[] {
  return [
    { agentStatus: "Workflow triggered", activeSegment: null, executingIdx: 0, completedUpTo: -1, stageStatus: null },
    { agentStatus: labels.toAgent, activeSegment: 0, executingIdx: 1, completedUpTo: 0, stageStatus: null },
    { agentStatus: labels.toContext, activeSegment: 1, executingIdx: 2, completedUpTo: 1, stageStatus: labels.contextStatus },
    { agentStatus: labels.toDecision, activeSegment: 2, executingIdx: 3, completedUpTo: 2, stageStatus: labels.decisionStatus },
    { agentStatus: labels.toAction, activeSegment: 3, executingIdx: 4, completedUpTo: 3, stageStatus: labels.actionStatus },
    { agentStatus: labels.toOutput, activeSegment: 4, executingIdx: 5, completedUpTo: 4, stageStatus: labels.outputStatus },
    { agentStatus: "Complete", activeSegment: null, executingIdx: null, completedUpTo: 5, stageStatus: labels.outputStatus, celebrate: true },
  ];
}

const WORKFLOWS: Workflow[] = [
  {
    agent: "AI Lead Agent",
    title: "Never miss a lead.",
    description: "Qualify new enquiries and update your CRM automatically.",
    outcome: "Qualified lead, ready for sales.",
    stages: pipeline(
      ["Gmail", "gmail"],
      ["Web Search", "search"],
      ["Qualify", "decision"],
      ["HubSpot", "hubspot"],
      ["Slack", "slack"],
    ),
    steps: pipelineSteps({
      toAgent: "Reading enquiry",
      toContext: "Researching company",
      toDecision: "Qualifying lead",
      toAction: "Updating CRM",
      toOutput: "Notifying team",
      contextStatus: "Company found",
      decisionStatus: "Meets criteria",
      actionStatus: "Lead updated",
      outputStatus: "Team notified",
    }),
  },
  {
    agent: "AI Support Agent",
    title: "Turn emails into answers.",
    description: "Understand customer requests, find answers and escalate when needed.",
    outcome: "Faster support.",
    stages: pipeline(
      ["Gmail", "gmail"],
      ["Knowledge Base", "knowledge"],
      ["Needs approval?", "decision"],
      ["Human Approval", "check"],
      ["Customer", "person"],
    ),
    steps: pipelineSteps({
      toAgent: "Reading request",
      toContext: "Searching knowledge base",
      toDecision: "Checking confidence",
      toAction: "Requesting approval",
      toOutput: "Sending reply",
      contextStatus: "Answer found",
      decisionStatus: "Needs review",
      actionStatus: "Approved",
      outputStatus: "Reply sent",
    }),
  },
  {
    agent: "AI Social Agent",
    title: "From idea to published.",
    description: "Research, create, check and publish approved social content.",
    outcome: "Content without the busywork.",
    stages: pipeline(
      ["Research", "search"],
      ["Claude", "claude"],
      ["Approval", "decision"],
      ["Instagram", "instagram"],
      ["Published", "globe"],
    ),
    steps: pipelineSteps({
      toAgent: "Gathering research",
      toContext: "Drafting with Claude",
      toDecision: "Requesting approval",
      toAction: "Publishing",
      toOutput: "Going live",
      contextStatus: "Draft ready",
      decisionStatus: "Approved",
      actionStatus: "Posted",
      outputStatus: "Live",
    }),
  },
  {
    agent: "AI Research Agent",
    title: "Research while you work.",
    description: "Search, analyse and turn information into a useful brief.",
    outcome: "Research, ready to review.",
    stages: pipeline(
      ["Question", "question"],
      ["Web", "globe"],
      ["Analysis", "chart"],
      ["Report", "report"],
      ["Ready", "check"],
    ),
    steps: pipelineSteps({
      toAgent: "Reading question",
      toContext: "Searching the web",
      toDecision: "Analysing sources",
      toAction: "Writing report",
      toOutput: "Finalising",
      contextStatus: "Sources found",
      decisionStatus: "Patterns found",
      actionStatus: "Report written",
      outputStatus: "Ready to review",
    }),
  },
  {
    agent: "AI Product Agent",
    title: "Turn feedback into insights.",
    description: "Find patterns across reviews, surveys and customer feedback.",
    outcome: "Clearer product decisions.",
    stages: pipeline(
      ["Feedback", "chat"],
      ["Analyse", "chart"],
      ["Patterns", "decision"],
      ["Compile", "report"],
      ["Insights", "bulb"],
    ),
    steps: pipelineSteps({
      toAgent: "Reading feedback",
      toContext: "Analysing patterns",
      toDecision: "Confirming patterns",
      toAction: "Compiling report",
      toOutput: "Sharing insights",
      contextStatus: "Themes found",
      decisionStatus: "Confirmed",
      actionStatus: "Compiled",
      outputStatus: "Insights ready",
    }),
  },
  {
    agent: "AI Document Agent",
    title: "Let documents do the data entry.",
    description: "Extract information from documents and send it where it needs to go.",
    outcome: "Less manual work.",
    stages: pipeline(
      ["Email", "envelope"],
      ["Document", "report"],
      ["Validate", "decision"],
      ["Database", "database"],
      ["Saved", "check"],
    ),
    steps: pipelineSteps({
      toAgent: "Reading email",
      toContext: "Opening document",
      toDecision: "Validating data",
      toAction: "Writing to database",
      toOutput: "Confirming",
      contextStatus: "Document read",
      decisionStatus: "Data valid",
      actionStatus: "Saved",
      outputStatus: "Complete",
    }),
  },
];

const STEP_DURATION = 1300;

const VB_W = 600;
const VB_H = 230;
// Hand-placed positions for the six pipeline stages, forming a gentle
// climb-and-settle path left to right rather than a hub-and-spoke wheel —
// this is what makes it read as a sequential pipeline rather than a set of
// tools orbiting an agent.
const POSITIONS: { x: number; y: number; r: number }[] = [
  { x: 44, y: 152, r: 22 }, // input
  { x: 156, y: 68, r: 30 }, // agent
  { x: 268, y: 152, r: 22 }, // context
  { x: 380, y: 68, r: 22 }, // decision
  { x: 492, y: 152, r: 22 }, // action
  { x: 566, y: 96, r: 22 }, // output
];

function MiniWorkflowDiagram({ workflow, active }: { workflow: Workflow; active: boolean }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const currentStepRef = useRef(0);
  const dotRef = useRef<SVGCircleElement>(null);
  const gradientId = `node-${workflow.agent.replace(/\s+/g, "-")}`;

  useEffect(() => {
    if (prefersReducedMotion || !active) return;
    let rafId = 0;
    let running = true;
    const start = performance.now();
    // Force the first tick to sync step state back to 0 — the story always
    // starts fresh (input arriving first) each time this card becomes
    // active, rather than resuming wherever a prior run left off.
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
      const dot = dotRef.current;
      if (dot) {
        if (current.activeSegment === null) {
          dot.setAttribute("opacity", "0");
        } else {
          const from = POSITIONS[current.activeSegment];
          const to = POSITIONS[current.activeSegment + 1];
          const t = Math.min(stepElapsed / STEP_DURATION, 1);
          dot.setAttribute("cx", (from.x + (to.x - from.x) * t).toFixed(1));
          dot.setAttribute("cy", (from.y + (to.y - from.y) * t).toFixed(1));
          dot.setAttribute("opacity", "1");
        }
      }

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, active, workflow]);

  const activeStep = prefersReducedMotion ? workflow.steps[2] : active ? workflow.steps[step] : workflow.steps[0];
  const executingIdx = activeStep.celebrate ? null : activeStep.executingIdx;
  const completedUpTo = activeStep.completedUpTo;
  const diagramLabel = `Workflow architecture: ${workflow.stages.map((s) => s.label).join(" → ")}.`;

  return (
    <div role="img" aria-label={diagramLabel} className="w-full">
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} fill="none" aria-hidden="true" className="h-auto w-full text-ink">
        <defs>
          <filter id={`glow-${gradientId}`} x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {POSITIONS.slice(0, -1).map((from, i) => {
          const to = POSITIONS[i + 1];
          const isCarrying = activeStep.activeSegment === i;
          const isTravelled = i < completedUpTo || (i === completedUpTo && !isCarrying);
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={isCarrying ? "stroke-green" : isTravelled ? "stroke-green/35" : "stroke-line-strong"}
              strokeWidth={isCarrying ? 2 : 1.25}
              strokeDasharray={isCarrying ? "5 6" : "1 6"}
              strokeLinecap="round"
              style={{ transition: "stroke 0.4s ease" }}
            />
          );
        })}

        <circle ref={dotRef} r="3.5" className="fill-green" opacity="0" style={{ transition: "opacity 0.2s ease" }} />

        {workflow.stages.map((stageDef, i) => {
          const pos = POSITIONS[i];
          const isAgent = stageDef.kind === "agent";
          const isExecuting = executingIdx === i;
          const isCompleted = i <= completedUpTo;
          const half = pos.r * 0.8;
          const side = half * 2;
          return (
            <g key={stageDef.id} style={{ transition: "opacity 0.4s ease" }}>
              {isAgent && (
                <circle cx={pos.x} cy={pos.y} r={pos.r + 16} className="fill-blue/8" filter={`url(#glow-${gradientId})`} />
              )}
              {isExecuting && (
                <rect
                  x={pos.x - half - 5}
                  y={pos.y - half - 5}
                  width={side + 10}
                  height={side + 10}
                  rx="8"
                  className="fill-green/15"
                  filter={`url(#glow-${gradientId})`}
                />
              )}
              <rect
                x={pos.x - half}
                y={pos.y - half}
                width={side}
                height={side}
                rx="4"
                fill={isExecuting ? "var(--navy)" : "var(--surface)"}
                className={isExecuting ? "stroke-green animate-flow" : isCompleted ? "stroke-green/45" : "stroke-line-strong"}
                strokeWidth={isExecuting ? 1.75 : 1.1}
                strokeDasharray={isExecuting ? "4 3" : undefined}
                style={{ transition: "stroke 0.4s ease, fill 0.4s ease" }}
              />
              {isAgent && isExecuting && (
                <rect
                  x={pos.x - half + 6}
                  y={pos.y - half + 6}
                  width={side - 12}
                  height={side - 12}
                  rx="2"
                  className="stroke-ink/40 animate-spin-slow"
                  strokeWidth="1"
                  strokeDasharray="1 3"
                  fill="none"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
              )}
              <foreignObject x={pos.x - 8} y={pos.y - 8} width="16" height="16">
                <NodeIcon id={stageDef.icon} active={isExecuting || isCompleted} className="size-4" />
              </foreignObject>
              {isCompleted && (
                <g style={{ transition: "opacity 0.3s ease" }}>
                  <circle cx={pos.x + half - 1} cy={pos.y - half + 1} r="6.5" fill="var(--paper)" className="stroke-green" strokeWidth="1.1" />
                  <path
                    d={`M ${pos.x + half - 4} ${pos.y - half + 1.2} l 1.6 1.8 l 3.4 -3.6`}
                    className="stroke-green"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              )}
              <text
                x={pos.x}
                y={pos.y + half + 16}
                textAnchor="middle"
                className={isExecuting || isCompleted ? "fill-ink" : "fill-ink-3"}
                style={{ fontFamily: "var(--font-sans)", fontSize: "10.5px", fontWeight: isExecuting || isAgent ? 700 : 600, transition: "fill 0.4s ease" }}
              >
                {stageDef.label}
              </text>
              <text
                x={pos.x}
                y={pos.y + half + 27}
                textAnchor="middle"
                className="fill-ink-4"
                style={{ fontFamily: "var(--font-mono)", fontSize: "7.5px", letterSpacing: "0.08em" }}
              >
                {stageDef.kind.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      <p
        key={activeStep.agentStatus}
        className="animate-fade-in mt-1 text-center font-mono text-[10px] uppercase tracking-wide text-ink-3"
      >
        {activeStep.agentStatus}
        {activeStep.stageStatus ? ` — ${activeStep.stageStatus}` : ""}
      </p>
    </div>
  );
}

function WorkflowCard({ workflow, active }: { workflow: Workflow; active: boolean }) {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-10 rounded-3xl border border-line-strong bg-surface p-8 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:p-12 lg:min-h-135 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-16">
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
      <MiniWorkflowDiagram workflow={workflow} active={active} />
    </div>
  );
}

// A dim, blurred sliver of the next card in the sequence, shown directly
// beneath the current one so the empty space below never reads as "end of
// content" — it reads as "there's more, keep scrolling." Purely decorative
// (aria-hidden): the real card underneath becomes properly accessible once
// it scrolls into its own place in the stack.
function CardPeek({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none mx-auto mt-3 w-full max-w-7xl">
      <div className="h-5 rounded-t-2xl bg-linear-to-b from-white/4 to-transparent" />
      <div className="-mt-3 overflow-hidden rounded-2xl border border-line-strong bg-surface/70 px-8 py-5 opacity-55 blur-[0.5px] sm:px-10">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-4">{eyebrow}</span>
        <p className="mt-1 truncate font-display text-lg font-semibold text-ink-2">{title}</p>
      </div>
    </div>
  );
}

function FinalCard() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center rounded-3xl bg-blue p-8 text-ink shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:p-12 lg:p-16">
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

// Gates each card's own diagram animation to when the card is actually
// on screen — an efficient intersection check rather than a continuous
// scroll listener, and it means cards that have scrolled out of view (or
// haven't been reached yet) aren't animating for nothing.
function useInViewport(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-15% 0px -15% 0px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

// Each card sits in normal document flow inside a wrapper taller than the
// card itself. As the wrapper scrolls up, the card (position: sticky)
// holds at `top` until the wrapper's remaining height runs out, at which
// point the next card's own wrapper — already stacked on top via z-index —
// climbs up and covers it. No scroll-linked JS drives this; the browser's
// native sticky behaviour does the work, per a slight per-card offset and
// z-index order for the cascading "physical deck" look.
const CARD_WRAPPER_HEIGHT_VH = 105;
const CARD_TOP_BASE_VH = 8;
const CARD_TOP_STEP_VH = 2.2;
const CARD_SCALE_STEP = 0.012;

function StackedCard({
  index,
  peek,
  children,
}: {
  index: number;
  peek?: { eyebrow: string; title: string };
  children: (active: boolean) => React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInViewport(ref);
  const top = CARD_TOP_BASE_VH + index * CARD_TOP_STEP_VH;
  const scale = 1 - Math.max(0, 6 - index) * CARD_SCALE_STEP;

  return (
    <div ref={ref} className="relative" style={{ height: `${CARD_WRAPPER_HEIGHT_VH}vh` }}>
      <div className="sticky flex justify-center" style={{ top: `${top}vh`, zIndex: index + 1 }}>
        <Container>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}>
            {children(active)}
            {peek && <CardPeek eyebrow={peek.eyebrow} title={peek.title} />}
          </div>
        </Container>
      </div>
    </div>
  );
}

export function WorkflowShowcase() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="use-cases" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">What we build</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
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
        <div className="mt-14 lg:mt-16">
          {WORKFLOWS.map((workflow, i) => {
            const next = WORKFLOWS[i + 1];
            const peek = next ? { eyebrow: next.agent, title: next.title } : { eyebrow: "Get started", title: "What would you automate?" };
            return (
              <StackedCard key={workflow.agent} index={i} peek={peek}>
                {(active) => <WorkflowCard workflow={workflow} active={active} />}
              </StackedCard>
            );
          })}
          <StackedCard index={WORKFLOWS.length}>{() => <FinalCard />}</StackedCard>
        </div>
      )}
    </section>
  );
}
