"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { HeroBackground } from "./HeroBackground";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Each workflow gets its own graph — its own node count, branching pattern
// and step choreography — rather than every card being a reskin of the
// same six-stage pipeline. A shared renderer (square glass nodes, green
// execution states, animated particles) keeps the visual language
// consistent; the *shape* of each graph is what varies card to card.
type FlowNode = {
  id: string;
  x: number;
  y: number;
  half: number;
  icon: NodeIconId;
  label: string;
  sub: string;
  emphasis?: boolean; // the node that keeps a permanent, subtle identity glow
};

type FlowLine = { id: string; from: string; to: string };

type FlowStep = {
  status: string;
  executing: string[];
  completed: string[];
  lines: string[]; // line ids carrying a particle this step
};

type WorkflowDiagram = {
  viewBox: { w: number; h: number };
  nodes: FlowNode[];
  lines: FlowLine[];
  steps: FlowStep[];
};

type Workflow = {
  agent: string;
  title: string;
  description: string;
  outcome: string;
  diagram: WorkflowDiagram;
  // Alternates the identity node's colour between the two brand accents so
  // the stacked cards don't all read as the same recoloured demo — blue
  // stays the dominant colour overall (per the site's colour roles), amber
  // shows up on a couple of cards for variety.
  accent: "blue" | "amber";
};

// ---- layout helpers --------------------------------------------------

const LABEL_H = 16; // vertical space reserved below a node for its two-line label
const TIER_GAP = 10; // additional breathing room between tiers

type TierSpec = {
  nodes: { id: string; icon: NodeIconId; label: string; sub: string; emphasis?: boolean }[];
  half: number;
  spanWidth?: number; // omit for a single centered node
  centerX?: number; // override horizontal center for this tier (e.g. an asymmetric branch)
};

// Stacks tiers straight down a column, evenly spacing multi-node rows
// across `spanWidth` — this is what makes fan-in/fan-out convergence and
// divergence trivial to lay out without hand-computing every coordinate.
function layoutColumn(tiers: TierSpec[], columnWidth: number, topMargin = 18): { nodes: FlowNode[]; height: number } {
  const nodes: FlowNode[] = [];
  let cursor = topMargin;
  for (const tier of tiers) {
    const cy = cursor + tier.half;
    const cx = tier.centerX ?? columnWidth / 2;
    const span = tier.spanWidth ?? 0;
    const n = tier.nodes.length;
    tier.nodes.forEach((node, i) => {
      const x = n === 1 ? cx : cx - span / 2 + (span * i) / (n - 1);
      nodes.push({ ...node, x, y: cy, half: tier.half });
    });
    cursor = cy + tier.half + LABEL_H + TIER_GAP;
  }
  return { nodes, height: cursor - TIER_GAP + 14 };
}

function resolveLines(nodes: FlowNode[], lines: FlowLine[]) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return lines.map((line) => {
    const from = byId.get(line.from)!;
    const to = byId.get(line.to)!;
    return { id: line.id, from: line.from, to: line.to, x1: from.x, y1: from.y + from.half, x2: to.x, y2: to.y - to.half };
  });
}

// ---- workflow 1 — AI Growth Manager (multi-source → agent → gate → fan-out)

const wf1 = layoutColumn(
  [
    { nodes: [{ id: "trigger", icon: "bolt", label: "Trigger", sub: "MANUAL / SCHEDULE" }], half: 12 },
    {
      nodes: [
        { id: "rss", icon: "rss", label: "RSS", sub: "SOURCE" },
        { id: "reddit", icon: "reddit", label: "Reddit", sub: "SOURCE" },
        { id: "linkedin", icon: "linkedin", label: "LinkedIn", sub: "SOURCE" },
        { id: "medium", icon: "medium", label: "Medium", sub: "SOURCE" },
      ],
      half: 16,
      spanWidth: 340,
    },
    { nodes: [{ id: "agent", icon: "chat", label: "AI Agent", sub: "ANALYSE", emphasis: true }], half: 23 },
    { nodes: [{ id: "opportunity", icon: "bulb", label: "Opportunity Detection", sub: "SCORE" }], half: 18 },
    { nodes: [{ id: "approval", icon: "shield", label: "Human Approval", sub: "APPROVE / REJECT" }], half: 18 },
    {
      nodes: [
        { id: "instagram", icon: "instagram", label: "Instagram", sub: "PUBLISH" },
        { id: "facebook", icon: "facebook", label: "Facebook", sub: "PUBLISH" },
        { id: "x", icon: "x", label: "X", sub: "PUBLISH" },
      ],
      half: 16,
      spanWidth: 220,
    },
  ],
  440,
);

const WF1_DIAGRAM: WorkflowDiagram = {
  viewBox: { w: 440, h: wf1.height },
  nodes: wf1.nodes,
  lines: [
    { id: "t-rss", from: "trigger", to: "rss" },
    { id: "t-reddit", from: "trigger", to: "reddit" },
    { id: "t-linkedin", from: "trigger", to: "linkedin" },
    { id: "t-medium", from: "trigger", to: "medium" },
    { id: "rss-agent", from: "rss", to: "agent" },
    { id: "reddit-agent", from: "reddit", to: "agent" },
    { id: "linkedin-agent", from: "linkedin", to: "agent" },
    { id: "medium-agent", from: "medium", to: "agent" },
    { id: "agent-opportunity", from: "agent", to: "opportunity" },
    { id: "opportunity-approval", from: "opportunity", to: "approval" },
    { id: "approval-instagram", from: "approval", to: "instagram" },
    { id: "approval-facebook", from: "approval", to: "facebook" },
    { id: "approval-x", from: "approval", to: "x" },
  ],
  steps: [
    { status: "Trigger fired", executing: ["trigger"], completed: [], lines: [] },
    { status: "Reading sources", executing: ["rss", "reddit", "linkedin", "medium"], completed: ["trigger"], lines: ["t-rss", "t-reddit", "t-linkedin", "t-medium"] },
    { status: "Analysing for opportunities", executing: ["agent"], completed: ["trigger", "rss", "reddit", "linkedin", "medium"], lines: ["rss-agent", "reddit-agent", "linkedin-agent", "medium-agent"] },
    { status: "Scoring opportunity", executing: ["opportunity"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent"], lines: ["agent-opportunity"] },
    { status: "Awaiting human approval", executing: ["approval"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent", "opportunity"], lines: ["opportunity-approval"] },
    { status: "Publishing approved content", executing: ["instagram", "facebook", "x"], completed: ["trigger", "rss", "reddit", "linkedin", "medium", "agent", "opportunity", "approval"], lines: ["approval-instagram", "approval-facebook", "approval-x"] },
    { status: "Workflow complete", executing: [], completed: wf1.nodes.map((n) => n.id), lines: [] },
  ],
};

// ---- workflow 2 — Customer Feedback Intelligence (converge → analyse → 2-level branch)

const wf2 = layoutColumn(
  [
    {
      nodes: [
        { id: "reviews", icon: "chat", label: "App Reviews", sub: "SOURCE" },
        { id: "tickets", icon: "envelope", label: "Support Tickets", sub: "SOURCE" },
        { id: "nps", icon: "chart", label: "NPS / Surveys", sub: "SOURCE" },
        { id: "intercom", icon: "intercom", label: "Intercom", sub: "SOURCE" },
      ],
      half: 16,
      spanWidth: 340,
    },
    { nodes: [{ id: "analysis", icon: "chat", label: "AI Analysis", sub: "NLP", emphasis: true }], half: 23 },
    { nodes: [{ id: "categorise", icon: "decision", label: "Categorise & Score", sub: "SENTIMENT · ISSUES" }], half: 18 },
    {
      nodes: [
        { id: "product-team", icon: "person", label: "Product Team", sub: "ROUTE" },
        { id: "customer-team", icon: "person", label: "Customer Team", sub: "ROUTE" },
      ],
      half: 16,
      spanWidth: 170,
    },
    {
      nodes: [
        { id: "jira", icon: "jira", label: "Jira", sub: "ACTION" },
        { id: "slack", icon: "slack", label: "Slack", sub: "ACTION" },
      ],
      half: 16,
      spanWidth: 170,
    },
  ],
  440,
);

const WF2_DIAGRAM: WorkflowDiagram = {
  viewBox: { w: 440, h: wf2.height },
  nodes: wf2.nodes,
  lines: [
    { id: "reviews-analysis", from: "reviews", to: "analysis" },
    { id: "tickets-analysis", from: "tickets", to: "analysis" },
    { id: "nps-analysis", from: "nps", to: "analysis" },
    { id: "intercom-analysis", from: "intercom", to: "analysis" },
    { id: "analysis-categorise", from: "analysis", to: "categorise" },
    { id: "categorise-product", from: "categorise", to: "product-team" },
    { id: "categorise-customer", from: "categorise", to: "customer-team" },
    { id: "product-jira", from: "product-team", to: "jira" },
    { id: "customer-slack", from: "customer-team", to: "slack" },
  ],
  steps: [
    { status: "Collecting feedback", executing: ["reviews", "tickets", "nps", "intercom"], completed: [], lines: [] },
    { status: "Analysing language", executing: ["analysis"], completed: ["reviews", "tickets", "nps", "intercom"], lines: ["reviews-analysis", "tickets-analysis", "nps-analysis", "intercom-analysis"] },
    { status: "Categorising & scoring", executing: ["categorise"], completed: ["reviews", "tickets", "nps", "intercom", "analysis"], lines: ["analysis-categorise"] },
    { status: "Routing to teams", executing: ["product-team", "customer-team"], completed: ["reviews", "tickets", "nps", "intercom", "analysis", "categorise"], lines: ["categorise-product", "categorise-customer"] },
    { status: "Creating tickets", executing: ["jira", "slack"], completed: ["reviews", "tickets", "nps", "intercom", "analysis", "categorise", "product-team", "customer-team"], lines: ["product-jira", "customer-slack"] },
    { status: "Workflow complete", executing: [], completed: wf2.nodes.map((n) => n.id), lines: [] },
  ],
};

// ---- workflow 3 — AI Meeting / Lead Agent (conversational decision tree, asymmetric)

const wf3 = layoutColumn(
  [
    { nodes: [{ id: "visitor", icon: "person", label: "Website Visitor", sub: "EVENT" }], half: 13 },
    { nodes: [{ id: "agent", icon: "chat", label: "Voice / Chat Agent", sub: "CONVERSATION", emphasis: true }], half: 22 },
    { nodes: [{ id: "qualify", icon: "decision", label: "Qualify Lead", sub: "DECISION" }], half: 17 },
    {
      nodes: [
        { id: "calendar", icon: "calendar", label: "Calendar", sub: "QUALIFIED" },
        { id: "crm", icon: "database", label: "CRM", sub: "NOT READY" },
      ],
      half: 16,
      spanWidth: 200,
    },
    { nodes: [{ id: "booked", icon: "check", label: "Meeting Booked", sub: "CONFIRMED" }], half: 14, centerX: 190 - 100 },
    { nodes: [{ id: "notify", icon: "envelope", label: "Notify Team", sub: "EMAIL · SLACK" }], half: 14, centerX: 190 - 100 },
  ],
  380,
);

const WF3_DIAGRAM: WorkflowDiagram = {
  viewBox: { w: 380, h: wf3.height },
  nodes: wf3.nodes,
  lines: [
    { id: "visitor-agent", from: "visitor", to: "agent" },
    { id: "agent-qualify", from: "agent", to: "qualify" },
    { id: "qualify-calendar", from: "qualify", to: "calendar" },
    { id: "qualify-crm", from: "qualify", to: "crm" },
    { id: "calendar-booked", from: "calendar", to: "booked" },
    { id: "booked-notify", from: "booked", to: "notify" },
  ],
  steps: [
    { status: "Visitor arrives", executing: ["visitor"], completed: [], lines: [] },
    { status: "Starting conversation", executing: ["agent"], completed: ["visitor"], lines: ["visitor-agent"] },
    { status: "Qualifying lead", executing: ["qualify"], completed: ["visitor", "agent"], lines: ["agent-qualify"] },
    { status: "Routing outcome", executing: ["calendar", "crm"], completed: ["visitor", "agent", "qualify"], lines: ["qualify-calendar", "qualify-crm"] },
    { status: "Booking meeting", executing: ["booked"], completed: ["visitor", "agent", "qualify", "calendar", "crm"], lines: ["calendar-booked"] },
    { status: "Notifying team", executing: ["notify"], completed: ["visitor", "agent", "qualify", "calendar", "crm", "booked"], lines: ["booked-notify"] },
    { status: "Workflow complete", executing: [], completed: wf3.nodes.map((n) => n.id), lines: [] },
  ],
};

// ---- workflow 4 — Operations Automation (branch → converge, twice)

const wf4 = layoutColumn(
  [
    { nodes: [{ id: "request", icon: "envelope", label: "New Request", sub: "TRIGGER" }], half: 12 },
    { nodes: [{ id: "agent", icon: "chat", label: "AI Agent", sub: "PROCESS", emphasis: true }], half: 22 },
    {
      nodes: [
        { id: "extract", icon: "extract", label: "Extract", sub: "STEP" },
        { id: "validate", icon: "check", label: "Validate", sub: "STEP" },
        { id: "classify", icon: "decision", label: "Classify", sub: "STEP" },
      ],
      half: 14,
      spanWidth: 220,
    },
    { nodes: [{ id: "rules", icon: "knowledge", label: "Business Rules", sub: "LOGIC" }], half: 18 },
    {
      nodes: [
        { id: "crm", icon: "database", label: "CRM", sub: "SYSTEM" },
        { id: "erp", icon: "database", label: "ERP", sub: "SYSTEM" },
        { id: "email", icon: "envelope", label: "Email", sub: "SYSTEM" },
      ],
      half: 14,
      spanWidth: 220,
    },
    { nodes: [{ id: "review", icon: "shield", label: "Human Review", sub: "APPROVE / REJECT" }], half: 17 },
    { nodes: [{ id: "completed", icon: "check", label: "Completed", sub: "DONE" }], half: 13 },
  ],
  440,
);

const WF4_DIAGRAM: WorkflowDiagram = {
  viewBox: { w: 440, h: wf4.height },
  nodes: wf4.nodes,
  lines: [
    { id: "request-agent", from: "request", to: "agent" },
    { id: "agent-extract", from: "agent", to: "extract" },
    { id: "agent-validate", from: "agent", to: "validate" },
    { id: "agent-classify", from: "agent", to: "classify" },
    { id: "extract-rules", from: "extract", to: "rules" },
    { id: "validate-rules", from: "validate", to: "rules" },
    { id: "classify-rules", from: "classify", to: "rules" },
    { id: "rules-crm", from: "rules", to: "crm" },
    { id: "rules-erp", from: "rules", to: "erp" },
    { id: "rules-email", from: "rules", to: "email" },
    { id: "crm-review", from: "crm", to: "review" },
    { id: "erp-review", from: "erp", to: "review" },
    { id: "email-review", from: "email", to: "review" },
    { id: "review-completed", from: "review", to: "completed" },
  ],
  steps: [
    { status: "Request received", executing: ["request"], completed: [], lines: [] },
    { status: "Agent processing", executing: ["agent"], completed: ["request"], lines: ["request-agent"] },
    { status: "Extracting, validating, classifying", executing: ["extract", "validate", "classify"], completed: ["request", "agent"], lines: ["agent-extract", "agent-validate", "agent-classify"] },
    { status: "Applying business rules", executing: ["rules"], completed: ["request", "agent", "extract", "validate", "classify"], lines: ["extract-rules", "validate-rules", "classify-rules"] },
    { status: "Updating systems", executing: ["crm", "erp", "email"], completed: ["request", "agent", "extract", "validate", "classify", "rules"], lines: ["rules-crm", "rules-erp", "rules-email"] },
    { status: "Awaiting human review", executing: ["review"], completed: ["request", "agent", "extract", "validate", "classify", "rules", "crm", "erp", "email"], lines: ["crm-review", "erp-review", "email-review"] },
    { status: "Marking complete", executing: ["completed"], completed: ["request", "agent", "extract", "validate", "classify", "rules", "crm", "erp", "email", "review"], lines: ["review-completed"] },
    { status: "Workflow complete", executing: [], completed: wf4.nodes.map((n) => n.id), lines: [] },
  ],
};

// ---- workflow 5 — UX / Product Intelligence (converge → insight → 2-level branch)

const wf5 = layoutColumn(
  [
    {
      nodes: [
        { id: "feedback", icon: "chat", label: "User Feedback", sub: "SOURCE" },
        { id: "analytics", icon: "chart", label: "Analytics", sub: "SOURCE" },
        { id: "sessions", icon: "search", label: "Session Recordings", sub: "SOURCE" },
      ],
      half: 14,
      spanWidth: 280,
    },
    { nodes: [{ id: "analysis", icon: "chat", label: "AI Analysis", sub: "PATTERNS", emphasis: true }], half: 22 },
    { nodes: [{ id: "opportunity", icon: "bulb", label: "UX Opportunity", sub: "INSIGHT" }], half: 18 },
    {
      nodes: [
        { id: "ux-insight", icon: "chart", label: "UX Insight", sub: "BRANCH" },
        { id: "product-issue", icon: "decision", label: "Product Issue", sub: "BRANCH" },
      ],
      half: 16,
      spanWidth: 180,
    },
    {
      nodes: [
        { id: "design", icon: "layout", label: "Design Proposal", sub: "OUTPUT" },
        { id: "backlog", icon: "report", label: "Product Backlog", sub: "OUTPUT" },
      ],
      half: 16,
      spanWidth: 180,
    },
  ],
  400,
);

const WF5_DIAGRAM: WorkflowDiagram = {
  viewBox: { w: 400, h: wf5.height },
  nodes: wf5.nodes,
  lines: [
    { id: "feedback-analysis", from: "feedback", to: "analysis" },
    { id: "analytics-analysis", from: "analytics", to: "analysis" },
    { id: "sessions-analysis", from: "sessions", to: "analysis" },
    { id: "analysis-opportunity", from: "analysis", to: "opportunity" },
    { id: "opportunity-ux", from: "opportunity", to: "ux-insight" },
    { id: "opportunity-product", from: "opportunity", to: "product-issue" },
    { id: "ux-design", from: "ux-insight", to: "design" },
    { id: "product-backlog", from: "product-issue", to: "backlog" },
  ],
  steps: [
    { status: "Gathering signals", executing: ["feedback", "analytics", "sessions"], completed: [], lines: [] },
    { status: "Finding patterns", executing: ["analysis"], completed: ["feedback", "analytics", "sessions"], lines: ["feedback-analysis", "analytics-analysis", "sessions-analysis"] },
    { status: "Surfacing opportunity", executing: ["opportunity"], completed: ["feedback", "analytics", "sessions", "analysis"], lines: ["analysis-opportunity"] },
    { status: "Splitting by type", executing: ["ux-insight", "product-issue"], completed: ["feedback", "analytics", "sessions", "analysis", "opportunity"], lines: ["opportunity-ux", "opportunity-product"] },
    { status: "Drafting recommendation", executing: ["design", "backlog"], completed: ["feedback", "analytics", "sessions", "analysis", "opportunity", "ux-insight", "product-issue"], lines: ["ux-design", "product-backlog"] },
    { status: "Workflow complete", executing: [], completed: wf5.nodes.map((n) => n.id), lines: [] },
  ],
};

const WORKFLOWS: Workflow[] = [
  {
    agent: "AI Growth Manager",
    title: "Turn signals into content.",
    description: "Monitor RSS, Reddit, LinkedIn and Medium for opportunities, then draft and publish approved content.",
    outcome: "A content pipeline that's always running.",
    diagram: WF1_DIAGRAM,
    accent: "blue",
  },
  {
    agent: "Feedback Intelligence",
    title: "Turn feedback into direction.",
    description: "Aggregate reviews, tickets, surveys and chat, then route real issues to the team that owns them.",
    outcome: "Signal, not noise.",
    diagram: WF2_DIAGRAM,
    accent: "amber",
  },
  {
    agent: "AI Meeting Agent",
    title: "Never lose a warm lead.",
    description: "Qualify visitors in conversation, book meetings automatically, and route the rest to CRM.",
    outcome: "Qualified meetings, booked automatically.",
    diagram: WF3_DIAGRAM,
    accent: "blue",
  },
  {
    agent: "Operations Agent",
    title: "Requests that process themselves.",
    description: "Extract, validate and classify incoming requests, apply business rules, and update every system involved.",
    outcome: "Less manual admin, more oversight.",
    diagram: WF4_DIAGRAM,
    accent: "amber",
  },
  {
    agent: "UX Intelligence",
    title: "See the pattern before the complaint.",
    description: "Combine feedback, analytics and session recordings to surface real UX and product opportunities.",
    outcome: "Design decisions, backed by evidence.",
    diagram: WF5_DIAGRAM,
    accent: "blue",
  },
];

const STEP_DURATION = 1400;
const PARTICLE_POOL = 4;

function MiniWorkflowDiagram({ workflow, active }: { workflow: Workflow; active: boolean }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);
  const currentStepRef = useRef(-1);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const { nodes, lines, steps, viewBox } = workflow.diagram;
  const resolvedLines = resolveLines(nodes, lines);
  const running = active && !prefersReducedMotion;
  // Each card renders its own <svg>, but SVG ids are global to the whole
  // document — five cards all defining id="wf-agent-bg" would silently
  // collide, with every card resolving to whichever one rendered first.
  // Suffixing by workflow keeps each card's defs its own. The agent node
  // itself always stays blue (the site's fixed "AI/technology" colour) —
  // the card's own background is what carries the amber/blue accent.
  const uid = workflow.agent.replace(/\s+/g, "-").toLowerCase();

  useEffect(() => {
    if (!running) return;
    let rafId = 0;
    let alive = true;
    const start = performance.now();
    // The story always starts fresh (first tier arriving) each time this
    // card becomes active, rather than resuming wherever a prior run left off.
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
  const diagramLabel = `Workflow architecture: ${nodes.map((n) => n.label).join(", ")}.`;

  return (
    <div role="img" aria-label={diagramLabel} className="w-full">
      <svg
        viewBox={`0 0 ${viewBox.w} ${viewBox.h}`}
        fill="none"
        aria-hidden="true"
        className="mx-auto h-auto max-h-[520px] w-full text-ink lg:max-h-[450px] lg:w-auto"
      >
        <defs>
          <linearGradient id={`wf-node-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--surface)" />
            <stop offset="100%" stopColor="var(--navy-2)" />
          </linearGradient>
          <linearGradient id={`wf-agent-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--navy-2)" />
            <stop offset="100%" stopColor="var(--brand-blue-ink)" stopOpacity="0.28" />
          </linearGradient>
          <filter id={`wf-glow-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <marker id={`wf-arrow-${uid}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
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
              markerEnd={`url(#wf-arrow-${uid})`}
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

        {nodes.map((node) => {
          const isExecuting = executing.has(node.id);
          const isCompleted = completed.has(node.id);
          const side = node.half * 2;
          const iconSize = node.half;
          return (
            <g key={node.id}>
              {node.emphasis && (
                <circle cx={node.x} cy={node.y} r={node.half + 18} className="fill-blue/10" filter={`url(#wf-glow-${uid})`} />
              )}
              {isExecuting && (
                <rect
                  x={node.x - node.half - 6}
                  y={node.y - node.half - 6}
                  width={side + 12}
                  height={side + 12}
                  rx="10"
                  className="fill-green/15"
                  filter={`url(#wf-glow-${uid})`}
                />
              )}
              <rect
                x={node.x - node.half}
                y={node.y - node.half}
                width={side}
                height={side}
                rx="6"
                fill={node.emphasis ? `url(#wf-agent-bg-${uid})` : `url(#wf-node-bg-${uid})`}
                className={isExecuting ? "stroke-green animate-flow" : isCompleted ? "stroke-green/45" : "stroke-line-strong"}
                strokeWidth={isExecuting ? 1.75 : 1.1}
                strokeDasharray={isExecuting ? "4 3" : undefined}
                style={{ transition: "stroke 0.4s ease, fill 0.4s ease" }}
              />
              {node.emphasis && isExecuting && (
                <rect
                  x={node.x - node.half + 7}
                  y={node.y - node.half + 7}
                  width={side - 14}
                  height={side - 14}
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
                style={{ fontFamily: "var(--font-sans)", fontSize: node.emphasis ? "10px" : "8.5px", fontWeight: 700 }}
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + node.half + 26}
                textAnchor="middle"
                className="fill-ink-4"
                style={{ fontFamily: "var(--font-mono)", fontSize: "6px", letterSpacing: "0.05em" }}
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <p key={step.status} className="animate-fade-in mt-1 text-center font-mono text-[10px] uppercase tracking-wide text-ink-3">
        {step.status}
      </p>
    </div>
  );
}

function WorkflowCard({
  workflow,
  active,
  minHeight,
}: {
  workflow: Workflow;
  active: boolean;
  // Workflows have different diagram complexity (5 to 8 nodes), which made
  // cards render at noticeably different heights — inconsistent from one
  // card to the next made the scroll-stacking rhythm feel uneven. Clamping
  // every card to the tallest one (computed live, see WorkflowShowcase)
  // keeps the stack visually uniform, like a real deck of same-sized cards.
  minHeight?: number;
}) {
  return (
    <div
      className={cn(
        "workflow-card relative mx-auto grid w-full max-w-7xl gap-6 overflow-visible rounded-3xl border border-line-strong p-5 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:p-7 lg:grid-cols-2 lg:items-center lg:gap-8 lg:p-8",
        // Accent tint lives in the top-right corner (behind the diagram),
        // fading to fully opaque `surface` well before it reaches the text
        // column on the left — a translucent sweep across the text itself
        // made it hard to read once another card was resting close behind.
        workflow.accent === "amber"
          ? "bg-linear-to-bl from-amber/20 via-surface via-30% to-surface"
          : "bg-linear-to-bl from-blue/16 via-surface via-30% to-surface",
        active && "workflow-card-active",
      )}
      style={minHeight ? { minHeight } : undefined}
    >
      {/* Same dotted canvas treatment as the hero — the diagram reads as
          sitting on a workflow-builder canvas. Masked so it's invisible
          behind the text and only shows in toward the diagram; a separate
          top-to-bottom variant for the single-column mobile layout, where
          the diagram sits below the text rather than beside it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          backgroundImage: "radial-gradient(circle, var(--line-strong) 1.4px, transparent 1.4px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to right, transparent 0%, transparent 40%, black 66%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, transparent 40%, black 66%, black 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 lg:hidden"
        style={{
          backgroundImage: "radial-gradient(circle, var(--line-strong) 1.4px, transparent 1.4px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, transparent 0%, transparent 34%, black 60%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 34%, black 60%, black 100%)",
        }}
      />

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
        <div className="mt-7">
          <Button href="#contact" variant="primary">
            Request a demo
          </Button>
        </div>
      </div>
      <MiniWorkflowDiagram workflow={workflow} active={active} />
    </div>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp(t, 0, 1);
}

// Total stacked items = every workflow card.
const STACK_TOTAL = WORKFLOWS.length;
// One unit of scroll range per real *transition*: card 0 needs none (it's
// simply present from the start), cards 1..N-1 each need one to enter, and
// one extra "phantom" unit with no card of its own gives the *last* card
// genuine hold time once it settles — without it, the last card's entrance
// finished at the exact scroll position the whole pinned frame released
// at, so it was barely visible before the next page section appeared.
// That's (N - 1) real transitions + 1 phantom = N units total.
const STACK_UNITS = STACK_TOTAL;
// How much scroll (in viewport-heights) each unit gets — a card's
// entrance, settle, and the start of the next card's entrance. 120 made
// the next card's arrival feel like it took forever to show up; cut hard.
const SCROLL_PER_CARD_VH = 65;
// Where a settled card sits, vertically — a real margin above it so it
// doesn't read as flush with the top of the viewport, but modest: at 20vh
// the gap above the very first card (on top of the section heading's own
// margin) read as an oversized empty space with nothing animating to
// justify it, since the first card no longer slides in to fill that time.
const CARD_TOP_VH = 50;
// Once a card has settled, each later card that settles keeps its own
// stagger fixed — this is what leaves the earlier card's top edge visibly
// peeking out above the one that just covered it, forming a fanned deck.
const CARD_STAGGER_PX = 16;

// A single earlier attempt at this used one `position: sticky` element per
// card, each in its own tall wrapper. That's the classic pure-CSS approach,
// but it has a hard ceiling: sticky *always* releases once its own
// wrapper's scroll budget runs out, and a released element resumes normal
// document flow — it scrolls away with the page like anything else. That
// made every earlier card visibly travel up and off-screen instead of
// staying parked in the stack, no matter how the wrapper heights were tuned.
//
// Real "cards accumulate into a stack" effects (this one included, after
// inspecting a reference implementation) don't rely on sticky's automatic
// release at all. Instead: ONE long section provides the scroll distance,
// ONE `sticky` viewport-height frame stays pinned for its entire length,
// and every card lives inside that pinned frame as an absolutely
// positioned element whose transform is computed directly from scroll
// progress. A settled card's position is only ever a function of *how far
// past* its own entrance the user has scrolled, clamped at 1 — so once it
// reaches its resting spot, it mathematically cannot move again. It just
// sits there (gently shrinking, per the reference technique) while later
// cards enter and cover it, which is what "stays in that position while
// the stacking sequence continues" actually requires.
function computeStackedTransform(index: number, total: number, progress: number) {
  const units = total; // keep in sync with STACK_UNITS
  const isFirst = index === 0;
  const isLast = index === total - 1;
  // Card i's own settle point, in unit terms: card 0 settles at unit 0
  // (immediately — it's simply present from the start, no entrance of its
  // own), card 1 settles at unit 1, card 2 at unit 2, and so on. An
  // earlier version gave card 0 a "window" it never actually used (since
  // it never animates), which meant a full wasted unit of scroll passed
  // before card 1 even *started* entering — exactly the "takes forever
  // for the next card to show up" problem. Folding card 0's unused window
  // out of the range entirely is what fixes that.
  const settleUnit = index;
  const enter = isFirst ? 1 : clamp(progress * units - (settleUnit - 1), 0, 1);

  const stagger = index * CARD_STAGGER_PX;
  const enterOffsetVh = (1 - enter) * 100;

  // How many cards deep this one is currently buried — as a *continuous*
  // number, not a step that snaps between fixed states. `progress * units`
  // is a continuous position along the whole stack; subtracting this
  // card's own settle unit gives 0 the instant the next card begins
  // entering, rising smoothly to 1 exactly as that card finishes, then
  // continuing to rise as the card after *that* arrives. That's what makes
  // the dim/scale-down track the incoming card's motion directly — none at
  // rest, gradually more as the next card physically arrives, never a jump
  // cut. The last card has nothing arriving after it, so it's pinned at 0
  // — it just holds, using the phantom final unit's scroll purely as
  // dwell time.
  const maxDepth = total - 1 - index;
  const depth = isLast ? 0 : clamp(progress * units - settleUnit, 0, maxDepth);

  // `filter: blur()` used to carry most of the "this card is behind"
  // read, but it's one of the more expensive things a browser can repaint
  // every scroll frame — removed. Scale now does that job instead, and
  // front-loaded so it doesn't need blur's help: the very first card that
  // covers this one already shrinks it a clearly visible 10%, rather than
  // the ~5% a linear falloff across the whole remaining stack would give.
  const scale = depth <= 1 ? lerp(1, 0.9, depth) : lerp(0.9, 0.78, (depth - 1) / Math.max(1, maxDepth - 1));
  const opacity = depth <= 1 ? lerp(1, 0.5, depth) : lerp(0.5, 0.06, depth - 1);

  // Active (diagram animating) only for the current front card.
  const active = depth < 0.4 && enter > 0.65;

  return {
    zIndex: index + 1,
    active,
    style: {
      top: `${CARD_TOP_VH}vh`,
      // Rounded rather than left at full float precision — once a card
      // plateaus (fully settled, fully receded, or not yet started), the
      // rounded string comes out byte-identical frame to frame, which is
      // what lets the caller skip re-writing (and re-compositing) a card
      // whose value hasn't actually changed.
      transform: `translateY(calc(-50% + ${enterOffsetVh.toFixed(2)}vh + ${stagger}px)) scale(${scale.toFixed(4)})`,
      opacity: Number(opacity.toFixed(3)),
      transformOrigin: "top center",
    } as const,
  };
}

// Cards vary in natural height (5 to 8 diagram nodes) enough that letting
// each render at its own size made the stack look uneven card to card.
// Reports its measured height upward so WorkflowShowcase can clamp every
// card to the tallest one, live, at any breakpoint.
function MeasuredHeight({ onHeight, children }: { onHeight: (height: number) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => onHeight(el.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div ref={ref}>{children}</div>;
}

export function WorkflowShowcase() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [cardHeights, setCardHeights] = useState<number[]>(() => WORKFLOWS.map(() => 0));
  const maxCardHeight = Math.max(0, ...cardHeights) || undefined;

  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const activeFlagsRef = useRef<boolean[]>(WORKFLOWS.map((_, i) => i === 0));
  const [activeFlags, setActiveFlags] = useState<boolean[]>(() => WORKFLOWS.map((_, i) => i === 0));
  // What was actually last written to each card's DOM node, so an unchanged
  // card (already fully settled, already maxed-out/receded, or not yet
  // started) can be skipped entirely instead of re-writing a value that's
  // identical to what's already there. At any given scroll position only
  // one or two cards are actually mid-transition; this is what stops the
  // other four from doing pointless work every single frame.
  const lastWritten = useRef<{ transform: string; opacity: string }[]>(
    Array.from({ length: STACK_TOTAL }, () => ({ transform: "", opacity: "" })),
  );

  // Transform/opacity change on essentially every scroll frame. Piping
  // that through React state (setProgress → re-render every card's JSX
  // every frame) was the actual source of the jerkiness — six cards'
  // worth of reconciliation work every single frame. Writing the computed
  // styles straight to each card's DOM node here skips React's render
  // cycle for the hot path entirely, the same way the diagram's own
  // particle animation already does. `active` (which gates the diagram's
  // animation) changes rarely — once per card transition, not every frame
  // — so it's the only piece still routed through state, and only when it
  // actually changes.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const nextActive: boolean[] = new Array(WORKFLOWS.length);
    let activeChanged = false;
    for (let i = 0; i < STACK_TOTAL; i++) {
      const { active, style } = computeStackedTransform(i, STACK_TOTAL, v);
      const el = cardEls.current[i];
      if (el) {
        const cache = lastWritten.current[i];
        const opacityStr = String(style.opacity);
        if (cache.transform !== style.transform) {
          el.style.transform = style.transform;
          cache.transform = style.transform;
        }
        if (cache.opacity !== opacityStr) {
          el.style.opacity = opacityStr;
          cache.opacity = opacityStr;
        }
      }
      if (i < WORKFLOWS.length) {
        nextActive[i] = active;
        if (activeFlagsRef.current[i] !== active) activeChanged = true;
      }
    }
    if (activeChanged) {
      activeFlagsRef.current = nextActive;
      setActiveFlags(nextActive);
    }
  });

  return (
    <section id="use-cases" className="relative isolate scroll-mt-24 pt-14 pb-8 lg:pt-20 lg:pb-12">
      <HeroBackground
        showHub={false}
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 78% 48%, color-mix(in srgb, var(--brand-blue) 12%, transparent), transparent 72%), radial-gradient(ellipse 45% 35% at 20% 72%, color-mix(in srgb, var(--amber) 8%, transparent), transparent 74%)",
        }}
      />
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Solutions Built for Your Business</span>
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
        <Container className="flex flex-col gap-6">
          {WORKFLOWS.map((workflow) => (
            <WorkflowCard key={workflow.agent} workflow={workflow} active={false} />
          ))}
        </Container>
      ) : (
        <div ref={stackRef} className="relative" style={{ height: `${STACK_UNITS * SCROLL_PER_CARD_VH}vh` }}>
          <div className="sticky top-0 h-screen">
            <Container className="relative h-full">
              <div
                aria-label="Workflow progress"
                className="pointer-events-none absolute right-[-3.5rem] top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 border-l border-line-strong pl-3 lg:flex"
                role="img"
              >
                {WORKFLOWS.map((workflow, i) => (
                  <span
                    key={workflow.agent}
                    title={workflow.agent}
                    className={cn(
                      "relative z-10 flex size-6 items-center justify-center rounded-sm border border-line-strong bg-surface font-mono text-[9px] text-ink-4 transition-all duration-300",
                      activeFlags[i] && "border-amber bg-amber/10 text-amber",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ))}
              </div>
              {WORKFLOWS.map((workflow, i) => {
                // Only the very first paint reads `progress` directly (via
                // .get(), a plain synchronous read — not a subscription) —
                // covers loading the page already scrolled mid-section.
                // Every update after that comes from the DOM-writing effect
                // above, not from a re-render.
                const { zIndex, style } = computeStackedTransform(i, STACK_TOTAL, scrollYProgress.get());
                return (
                  <div
                    key={workflow.agent}
                    ref={(el) => {
                      cardEls.current[i] = el;
                    }}
                    className="absolute inset-x-0 flex justify-center"
                    style={{ ...style, zIndex, willChange: "transform, opacity" }}
                  >
                    <MeasuredHeight
                      onHeight={(h) =>
                        setCardHeights((prev) => (prev[i] === h ? prev : prev.map((v, idx) => (idx === i ? h : v))))
                      }
                    >
                      <WorkflowCard workflow={workflow} active={activeFlags[i]} minHeight={maxCardHeight} />
                    </MeasuredHeight>
                  </div>
                );
              })}
            </Container>
          </div>
        </div>
      )}
    </section>
  );
}
