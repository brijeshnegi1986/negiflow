"use client";

import { useEffect, useRef, useState } from "react";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

// A realistic multi-source → agent → human-review → multi-output workflow
// (modelled on an "AI Growth Manager" agent) rather than a generic linear
// A→B→C→D chain — the point is to communicate real orchestration: several
// sources converge into one agent, and one review gate fans out into
// several publish actions.
type FlowNode = {
  id: string;
  x: number;
  y: number;
  half: number;
  icon: NodeIconId;
  label: string;
  sub: string;
  // The agent is the one node that keeps a permanent, subtle identity glow
  // regardless of execution state — everything else is dark until its turn.
  emphasis?: boolean;
};

type FlowLine = { id: string; from: string; to: string };

type FlowStep = {
  status: string;
  executing: string[];
  completed: string[];
  lines: string[]; // line ids carrying a particle this step
};

// ---------------------------------------------------------------- desktop -

const FULL_VB = { w: 460, h: 605 };

const FULL_NODES: FlowNode[] = [
  { id: "trigger", x: 230, y: 30, half: 18, icon: "bolt", label: "Trigger", sub: "MANUAL / SCHEDULED" },
  { id: "rss", x: 71, y: 98, half: 24, icon: "rss", label: "RSS", sub: "SOURCE" },
  { id: "reddit", x: 177, y: 98, half: 24, icon: "reddit", label: "Reddit", sub: "SOURCE" },
  { id: "linkedin", x: 283, y: 98, half: 24, icon: "linkedin", label: "LinkedIn", sub: "SOURCE" },
  { id: "medium", x: 389, y: 98, half: 24, icon: "medium", label: "Medium", sub: "SOURCE" },
  { id: "agent", x: 230, y: 208, half: 38, icon: "claude", label: "AI Growth Manager", sub: "GPT · CLAUDE", emphasis: true },
  { id: "engine", x: 230, y: 322, half: 28, icon: "chart", label: "Opportunity Engine", sub: "ANALYSE · SCORE" },
  { id: "review", x: 230, y: 422, half: 28, icon: "shield", label: "Human Review", sub: "APPROVE / REJECT" },
  { id: "instagram", x: 120, y: 541, half: 24, icon: "instagram", label: "Instagram", sub: "PUBLISH" },
  { id: "facebook", x: 230, y: 541, half: 24, icon: "facebook", label: "Facebook", sub: "PUBLISH" },
  { id: "x", x: 340, y: 541, half: 24, icon: "x", label: "X", sub: "PUBLISH" },
];

// Delivery channels for the review step — decorative, attached to the
// Human Review node rather than full graph nodes of their own, so the
// architecture stays readable instead of growing a third branch/converge.
const FULL_BADGES: { id: string; x: number; y: number; icon: NodeIconId }[] = [
  { id: "email", x: 198, y: 496, icon: "envelope" },
  { id: "slack", x: 230, y: 496, icon: "slack" },
  { id: "discord", x: 262, y: 496, icon: "discord" },
];

const FULL_LINES: FlowLine[] = [
  { id: "t-rss", from: "trigger", to: "rss" },
  { id: "t-reddit", from: "trigger", to: "reddit" },
  { id: "t-linkedin", from: "trigger", to: "linkedin" },
  { id: "t-medium", from: "trigger", to: "medium" },
  { id: "rss-agent", from: "rss", to: "agent" },
  { id: "reddit-agent", from: "reddit", to: "agent" },
  { id: "linkedin-agent", from: "linkedin", to: "agent" },
  { id: "medium-agent", from: "medium", to: "agent" },
  { id: "agent-engine", from: "agent", to: "engine" },
  { id: "engine-review", from: "engine", to: "review" },
  { id: "review-instagram", from: "review", to: "instagram" },
  { id: "review-facebook", from: "review", to: "facebook" },
  { id: "review-x", from: "review", to: "x" },
];

const ALL_FULL = FULL_NODES.map((n) => n.id);

const FULL_STEPS: FlowStep[] = [
  { status: "Trigger fired", executing: ["trigger"], completed: [], lines: [] },
  { status: "Reading sources", executing: ["rss", "reddit", "linkedin", "medium"], completed: ["trigger"], lines: ["t-rss", "t-reddit", "t-linkedin", "t-medium"] },
  { status: "Growth Manager reasoning", executing: ["agent"], completed: ["trigger", "rss", "reddit", "linkedin", "medium"], lines: ["rss-agent", "reddit-agent", "linkedin-agent", "medium-agent"] },
  { status: "Scoring opportunities", executing: ["engine"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent"], lines: ["agent-engine"] },
  { status: "Awaiting human review", executing: ["review"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent", "engine"], lines: ["engine-review"] },
  { status: "Publishing approved content", executing: ["instagram", "facebook", "x"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent", "engine", "review"], lines: ["review-instagram", "review-facebook", "review-x"] },
  { status: "Workflow complete", executing: [], completed: ALL_FULL, lines: [] },
];

// -------------------------------------------------- compact (mobile/tablet)

// Same spine as desktop — Sources → AI Agent → Review → Actions — with
// fewer branches so nodes stay large and readable in a narrow column.
const COMPACT_VB = { w: 320, h: 430 };

const COMPACT_NODES: FlowNode[] = [
  { id: "rss", x: 95, y: 50, half: 22, icon: "rss", label: "RSS", sub: "SOURCE" },
  { id: "reddit", x: 225, y: 50, half: 22, icon: "reddit", label: "Reddit", sub: "SOURCE" },
  { id: "agent", x: 160, y: 160, half: 34, icon: "claude", label: "AI Growth Manager", sub: "GPT · CLAUDE", emphasis: true },
  { id: "review", x: 160, y: 270, half: 26, icon: "shield", label: "Human Review", sub: "APPROVE / REJECT" },
  { id: "instagram", x: 95, y: 372, half: 22, icon: "instagram", label: "Instagram", sub: "PUBLISH" },
  { id: "x", x: 225, y: 372, half: 22, icon: "x", label: "X", sub: "PUBLISH" },
];

const COMPACT_LINES: FlowLine[] = [
  { id: "rss-agent", from: "rss", to: "agent" },
  { id: "reddit-agent", from: "reddit", to: "agent" },
  { id: "agent-review", from: "agent", to: "review" },
  { id: "review-instagram", from: "review", to: "instagram" },
  { id: "review-x", from: "review", to: "x" },
];

const ALL_COMPACT = COMPACT_NODES.map((n) => n.id);

const COMPACT_STEPS: FlowStep[] = [
  { status: "Reading sources", executing: ["rss", "reddit"], completed: [], lines: [] },
  { status: "Growth Manager reasoning", executing: ["agent"], completed: ["rss", "reddit"], lines: ["rss-agent", "reddit-agent"] },
  { status: "Awaiting human review", executing: ["review"], completed: ["rss", "reddit", "agent"], lines: ["agent-review"] },
  { status: "Publishing approved content", executing: ["instagram", "x"], completed: ["rss", "reddit", "agent", "review"], lines: ["review-instagram", "review-x"] },
  { status: "Workflow complete", executing: [], completed: ALL_COMPACT, lines: [] },
];

const STEP_DURATION = 1500;
const PARTICLE_POOL = 4;

function nodeById(nodes: FlowNode[], id: string): FlowNode {
  const node = nodes.find((n) => n.id === id);
  if (!node) throw new Error(`Unknown flow node "${id}"`);
  return node;
}

function resolveLines(nodes: FlowNode[], lines: FlowLine[]) {
  return lines.map((line) => {
    const from = nodeById(nodes, line.from);
    const to = nodeById(nodes, line.to);
    // Every connection in this architecture flows downward (fan-out from
    // trigger/review, fan-in into the agent) — a straight edge-to-edge
    // segment is enough, no need for curved routing.
    return { id: line.id, from: line.from, to: line.to, x1: from.x, y1: from.y + from.half, x2: to.x, y2: to.y - to.half };
  });
}

// Defaults to "in view" (unlike a below-the-fold card) since the hero is
// visible on first paint — starting false would delay the very first frame
// of animation a visitor sees.
function useInViewport(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

function FlowDiagram({
  nodes,
  lines,
  steps,
  badges,
  viewBox,
}: {
  nodes: FlowNode[];
  lines: FlowLine[];
  steps: FlowStep[];
  badges?: { id: string; x: number; y: number; icon: NodeIconId }[];
  viewBox: { w: number; h: number };
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef);
  const [stepIdx, setStepIdx] = useState(0);
  const currentStepRef = useRef(-1);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const resolvedLines = resolveLines(nodes, lines);
  const running = inView && !prefersReducedMotion;

  useEffect(() => {
    if (!running) return;
    let rafId = 0;
    let alive = true;
    const start = performance.now();
    currentStepRef.current = -1;

    function tick(now: number) {
      if (!alive) return;
      const elapsed = Math.max(0, now - start);
      const idx = Math.floor(elapsed / STEP_DURATION) % steps.length;
      const stepElapsed = elapsed % STEP_DURATION;

      if (idx !== currentStepRef.current) {
        currentStepRef.current = idx;
        setStepIdx(idx);
      }

      const step = steps[idx];
      const t = Math.min(stepElapsed / STEP_DURATION, 1);
      for (let i = 0; i < PARTICLE_POOL; i++) {
        const el = particleRefs.current[i];
        if (!el) continue;
        const lineId = step.lines[i];
        const line = lineId ? resolvedLines.find((l) => l.id === lineId) : undefined;
        if (!line) {
          el.setAttribute("opacity", "0");
          continue;
        }
        el.setAttribute("cx", (line.x1 + (line.x2 - line.x1) * t).toFixed(1));
        el.setAttribute("cy", (line.y1 + (line.y2 - line.y1) * t).toFixed(1));
        el.setAttribute("opacity", "1");
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, steps]);

  const step = prefersReducedMotion ? steps[Math.min(2, steps.length - 1)] : running ? steps[stepIdx] : steps[0];
  const executing = new Set(step.executing);
  const completed = new Set(step.completed);

  return (
    <div ref={containerRef} className="w-full">
      <svg viewBox={`0 0 ${viewBox.w} ${viewBox.h}`} fill="none" aria-hidden="true" className="h-auto w-full text-ink">
        <defs>
          <linearGradient id="hero-node-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--surface)" />
            <stop offset="100%" stopColor="var(--navy-2)" />
          </linearGradient>
          <linearGradient id="hero-agent-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--navy-2)" />
            <stop offset="100%" stopColor="var(--brand-blue-ink)" stopOpacity="0.28" />
          </linearGradient>
          <filter id="hero-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <marker id="hero-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-line-strong" />
          </marker>
        </defs>

        {resolvedLines.map((line) => {
          const isCarrying = step.lines.includes(line.id);
          const isTravelled = completed.has(line.to);
          return (
            <line
              key={line.id}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              markerEnd="url(#hero-arrow)"
              className={isCarrying ? "stroke-green" : isTravelled ? "stroke-green/30" : "stroke-line-strong"}
              strokeWidth={isCarrying ? 1.6 : 1}
              strokeDasharray={isCarrying ? "4 5" : "1 5"}
              strokeLinecap="round"
              style={{ transition: "stroke 0.4s ease" }}
            />
          );
        })}

        {Array.from({ length: PARTICLE_POOL }).map((_, i) => (
          <circle
            key={i}
            ref={(el) => {
              particleRefs.current[i] = el;
            }}
            r="3"
            className="fill-green"
            opacity="0"
            style={{ transition: "opacity 0.2s ease" }}
          />
        ))}

        {badges?.map((badge) => (
          <g key={badge.id} opacity={0.8}>
            <circle
              cx={badge.x}
              cy={badge.y}
              r="9"
              fill="var(--surface)"
              className={executing.has("review") ? "stroke-green/50" : "stroke-line-strong"}
              strokeWidth="1"
              style={{ transition: "stroke 0.4s ease" }}
            />
            <foreignObject x={badge.x - 6} y={badge.y - 6} width="12" height="12">
              <NodeIcon id={badge.icon} active={false} className="size-3 text-ink-3" />
            </foreignObject>
          </g>
        ))}

        {nodes.map((node) => {
          const isExecuting = executing.has(node.id);
          const isCompleted = completed.has(node.id);
          const side = node.half * 2;
          const iconSize = node.half;
          return (
            <g key={node.id}>
              {node.emphasis && (
                <circle cx={node.x} cy={node.y} r={node.half + 20} className="fill-blue/10" filter="url(#hero-glow)" />
              )}
              {isExecuting && (
                <rect
                  x={node.x - node.half - 6}
                  y={node.y - node.half - 6}
                  width={side + 12}
                  height={side + 12}
                  rx="10"
                  className="fill-green/15"
                  filter="url(#hero-glow)"
                />
              )}
              <rect
                x={node.x - node.half}
                y={node.y - node.half}
                width={side}
                height={side}
                rx="6"
                fill={node.emphasis ? "url(#hero-agent-bg)" : "url(#hero-node-bg)"}
                className={isExecuting ? "stroke-green animate-flow" : isCompleted ? "stroke-green/45" : "stroke-line-strong"}
                strokeWidth={isExecuting ? 1.75 : 1.1}
                strokeDasharray={isExecuting ? "4 3" : undefined}
                style={{ transition: "stroke 0.4s ease" }}
              />
              {node.emphasis && isExecuting && (
                <rect
                  x={node.x - node.half + 8}
                  y={node.y - node.half + 8}
                  width={side - 16}
                  height={side - 16}
                  rx="3"
                  className="stroke-ink/40 animate-spin-slow"
                  strokeWidth="1"
                  strokeDasharray="1 3"
                  fill="none"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
              )}
              <foreignObject x={node.x - iconSize / 2} y={node.y - iconSize / 2} width={iconSize} height={iconSize}>
                <NodeIcon id={node.icon} active={isExecuting || isCompleted} className="size-full" />
              </foreignObject>
              {isCompleted && (
                <g>
                  <circle cx={node.x + node.half - 2} cy={node.y - node.half + 2} r="6.5" fill="var(--paper)" className="stroke-green" strokeWidth="1.1" />
                  <path
                    d={`M ${node.x + node.half - 5} ${node.y - node.half + 2.2} l 1.6 1.8 l 3.4 -3.6`}
                    className="stroke-green"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              )}
              <text
                x={node.x}
                y={node.y + node.half + 15}
                textAnchor="middle"
                className={isExecuting || isCompleted || node.emphasis ? "fill-ink" : "fill-ink-3"}
                style={{ fontFamily: "var(--font-sans)", fontSize: node.emphasis ? "11.5px" : "10px", fontWeight: 700 }}
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + node.half + 26}
                textAnchor="middle"
                className="fill-ink-4"
                style={{ fontFamily: "var(--font-mono)", fontSize: "7px", letterSpacing: "0.06em" }}
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <p key={step.status} className="animate-fade-in mt-3 text-center font-mono text-[10px] uppercase tracking-wide text-ink-3">
        {step.status}
      </p>
    </div>
  );
}

export function HeroFlowMotif() {
  return (
    <>
      <div className="hidden lg:block">
        <FlowDiagram nodes={FULL_NODES} lines={FULL_LINES} steps={FULL_STEPS} badges={FULL_BADGES} viewBox={FULL_VB} />
      </div>
      <div className="lg:hidden">
        <FlowDiagram nodes={COMPACT_NODES} lines={COMPACT_LINES} steps={COMPACT_STEPS} viewBox={COMPACT_VB} />
      </div>
    </>
  );
}
