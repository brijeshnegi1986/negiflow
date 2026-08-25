"use client";

import { useEffect, useRef, useState } from "react";
import { siGmail, siHubspot, siNotion, siClaude, siStripe, siAsana } from "simple-icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type ToolId = "gmail" | "search" | "notion" | "claude" | "hubspot" | "slack" | "stripe" | "asana";

type Tool = {
  id: ToolId;
  label: string;
  cx: number;
  cy: number;
  usedInRun: boolean;
};

const TOOLS: Tool[] = [
  { id: "stripe", label: "Stripe", cx: 260, cy: 90, usedInRun: true },
  { id: "gmail", label: "Gmail", cx: 110, cy: 115, usedInRun: true },
  { id: "search", label: "Web Search", cx: 410, cy: 115, usedInRun: true },
  { id: "notion", label: "Notion", cx: 75, cy: 300, usedInRun: false },
  { id: "claude", label: "Claude", cx: 445, cy: 300, usedInRun: true },
  { id: "hubspot", label: "HubSpot", cx: 110, cy: 485, usedInRun: true },
  { id: "slack", label: "Slack", cx: 410, cy: 485, usedInRun: true },
  { id: "asana", label: "Asana", cx: 260, cy: 510, usedInRun: true },
];

const CHIP_W = 126;
const CHIP_H = 54;
const AGENT: { cx: number; cy: number; r: number } = { cx: 260, cy: 300, r: 58 };

type Cubic = { p0: [number, number]; p1: [number, number]; p2: [number, number]; p3: [number, number] };

const CONNECTIONS: Record<ToolId, Cubic> = {
  stripe: { p0: [260, 242], p1: [245, 205], p2: [275, 155], p3: [260, 117] },
  gmail: { p0: [224, 255], p1: [195, 225], p2: [160, 180], p3: [132, 142] },
  search: { p0: [296, 255], p1: [325, 225], p2: [360, 180], p3: [388, 142] },
  notion: { p0: [202, 300], p1: [175, 290], p2: [160, 310], p3: [138, 300] },
  claude: { p0: [318, 300], p1: [345, 290], p2: [360, 310], p3: [382, 300] },
  hubspot: { p0: [224, 345], p1: [195, 375], p2: [160, 420], p3: [132, 458] },
  slack: { p0: [296, 345], p1: [325, 375], p2: [360, 420], p3: [388, 458] },
  asana: { p0: [260, 358], p1: [245, 395], p2: [275, 445], p3: [260, 483] },
};

function pathD(c: Cubic) {
  return `M${c.p0[0]},${c.p0[1]} C${c.p1[0]},${c.p1[1]} ${c.p2[0]},${c.p2[1]} ${c.p3[0]},${c.p3[1]}`;
}

function cubicPoint(c: Cubic, t: number) {
  const u = 1 - t;
  const x =
    u * u * u * c.p0[0] + 3 * u * u * t * c.p1[0] + 3 * u * t * t * c.p2[0] + t * t * t * c.p3[0];
  const y =
    u * u * u * c.p0[1] + 3 * u * u * t * c.p1[1] + 3 * u * t * t * c.p2[1] + t * t * t * c.p3[1];
  return { x, y };
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type ActiveCall = { id: ToolId; direction: "toTool" | "toAgent" };

type Step = {
  agentStatus: string;
  active: ActiveCall[];
  toolStatus: string | null;
  trigger?: boolean;
  celebrate?: boolean;
};

const STEPS: Step[] = [
  { agentStatus: "New enquiry received", active: [], toolStatus: null, trigger: true },
  { agentStatus: "Thinking…", active: [], toolStatus: null },
  { agentStatus: "Reasoning with Claude", active: [{ id: "claude", direction: "toTool" }], toolStatus: "Analysing request…" },
  { agentStatus: "Plan ready", active: [{ id: "claude", direction: "toAgent" }], toolStatus: "Next steps decided" },
  { agentStatus: "Calling Gmail", active: [{ id: "gmail", direction: "toTool" }], toolStatus: "Reading enquiry…" },
  { agentStatus: "Processing response", active: [{ id: "gmail", direction: "toAgent" }], toolStatus: "3 messages found" },
  { agentStatus: "Researching company", active: [{ id: "search", direction: "toTool" }], toolStatus: "Searching…" },
  { agentStatus: "Processing response", active: [{ id: "search", direction: "toAgent" }], toolStatus: "Company info found" },
  { agentStatus: "Checking billing status", active: [{ id: "stripe", direction: "toTool" }], toolStatus: "Looking up customer…" },
  { agentStatus: "Processing response", active: [{ id: "stripe", direction: "toAgent" }], toolStatus: "Existing customer found" },
  {
    agentStatus: "Updating records in parallel",
    active: [
      { id: "hubspot", direction: "toTool" },
      { id: "asana", direction: "toTool" },
    ],
    toolStatus: "Updating…",
  },
  {
    agentStatus: "Processing responses",
    active: [
      { id: "hubspot", direction: "toAgent" },
      { id: "asana", direction: "toAgent" },
    ],
    toolStatus: "Done",
  },
  { agentStatus: "Notifying sales team", active: [{ id: "slack", direction: "toTool" }], toolStatus: "Sending message…" },
  { agentStatus: "Task completed", active: [{ id: "slack", direction: "toAgent" }], toolStatus: "Message sent", celebrate: true },
];

const STEP_DURATION = 2000;
const TRAVEL_DURATION = 1300;
const STATIC_STEP = 4; // "Calling Gmail" — used for the reduced-motion snapshot

// Official brand marks (via simple-icons, MIT-licensed) for tools that are
// named as specific real products. Shown at their real brand colour — this
// only signals "NegiFlow can connect to this tool," not a partnership.
const BRAND_ICONS: Partial<Record<ToolId, { path: string; hex: string; darkMark?: boolean }>> = {
  gmail: { path: siGmail.path, hex: siGmail.hex },
  hubspot: { path: siHubspot.path, hex: siHubspot.hex },
  notion: { path: siNotion.path, hex: siNotion.hex, darkMark: true }, // Notion's mark is pure black — needs a light backdrop on a dark UI
  claude: { path: siClaude.path, hex: siClaude.hex },
  stripe: { path: siStripe.path, hex: siStripe.hex },
  asana: { path: siAsana.path, hex: siAsana.hex },
};

function ToolIcon({ id, active, className }: { id: ToolId; active: boolean; className?: string }) {
  const brand = BRAND_ICONS[id];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} style={{ opacity: active ? 1 : 0.65, transition: "opacity 0.4s ease" }}>
        {/* Notion's mark is pure black — shown on its real white backdrop rather than
            a dark one, so it stays brand-accurate instead of vanishing on this UI */}
        {brand.darkMark && <rect x="0" y="0" width="24" height="24" rx="6" fill="#ffffff" />}
        <path
          d={brand.path}
          fill={brand.darkMark ? "#000000" : `#${brand.hex}`}
          transform={brand.darkMark ? "translate(3.5 3.5) scale(0.71)" : undefined}
        />
      </svg>
    );
  }

  // no accurate official asset available for this one — kept as a restrained generic glyph
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const genericClassName = active ? `${className} text-blue` : `${className} text-ink-3`;
  switch (id) {
    case "search":
      return (
        <svg viewBox="0 0 24 24" className={genericClassName} {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5L20 20" />
        </svg>
      );
    case "slack":
      return (
        <svg viewBox="0 0 24 24" className={genericClassName} {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V16H6a2 2 0 0 1-2-2z" />
        </svg>
      );
    default:
      return null;
  }
}

function useTravellingDot(dotRef: React.RefObject<SVGCircleElement | null>) {
  return (call: ActiveCall | undefined, stepElapsed: number) => {
    if (!call || !dotRef.current) {
      dotRef.current?.setAttribute("opacity", "0");
      return;
    }
    const travelT = Math.min(stepElapsed / TRAVEL_DURATION, 1);
    const eased = easeInOutCubic(travelT);
    const t = call.direction === "toTool" ? eased : 1 - eased;
    const pos = cubicPoint(CONNECTIONS[call.id], t);
    dotRef.current.setAttribute("cx", pos.x.toFixed(1));
    dotRef.current.setAttribute("cy", pos.y.toFixed(1));
    dotRef.current.setAttribute("opacity", "1");
  };
}

export function AgentPipelineVisual() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const dotRefA = useRef<SVGCircleElement>(null);
  const dotRefB = useRef<SVGCircleElement>(null);
  const currentStepRef = useRef(0);
  const moveDotA = useTravellingDot(dotRefA);
  const moveDotB = useTravellingDot(dotRefB);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let running = true;
    let pauseOffset = 0;
    let pausedAt: number | null = null;
    const start = performance.now();

    function onVisibility() {
      if (document.visibilityState === "hidden") {
        pausedAt = performance.now();
      } else if (pausedAt !== null) {
        pauseOffset += performance.now() - pausedAt;
        pausedAt = null;
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    function tick(now: number) {
      if (!running) return;
      if (pausedAt === null) {
        const elapsed = Math.max(0, now - start - pauseOffset);
        const stepIdx = Math.floor(elapsed / STEP_DURATION) % STEPS.length;
        const stepElapsed = elapsed % STEP_DURATION;

        if (stepIdx !== currentStepRef.current) {
          currentStepRef.current = stepIdx;
          setStep(stepIdx);
        }

        const current = STEPS[stepIdx];
        moveDotA(current.active[0], stepElapsed);
        moveDotB(current.active[1], stepElapsed);
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  const activeStep = prefersReducedMotion ? STEPS[STATIC_STEP] : STEPS[step];
  const activeIds = new Set(activeStep.active.map((a) => a.id));

  return (
    <div
      className="w-full max-w-[480px]"
      role="img"
      aria-label="Animated diagram of an AI agent receiving a customer enquiry, reasoning with Claude, then calling Gmail, web search, Stripe, HubSpot, Asana and Slack to complete the task."
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="eyebrow text-ink-4">Agent workflow</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-4">
          <span className="size-1.5 rounded-full bg-amber" />
          live
        </span>
      </div>

      <svg viewBox="0 0 520 580" fill="none" aria-hidden="true" className="h-auto w-full text-ink">
        <defs>
          <filter id="agent-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
        </defs>

        <circle cx="420" cy="150" r="120" className="fill-blue" opacity="0.08" filter="url(#agent-soft-glow)" />
        <circle cx="90" cy="470" r="110" className="fill-amber" opacity="0.06" filter="url(#agent-soft-glow)" />

        {/* connections */}
        {TOOLS.map((tool) => {
          const isActive = activeIds.has(tool.id);
          return (
            <path
              key={tool.id}
              d={pathD(CONNECTIONS[tool.id])}
              fill="none"
              className={isActive ? "stroke-blue" : "stroke-line-strong"}
              strokeWidth={isActive ? 2 : 1.25}
              strokeDasharray={isActive ? "5 6" : "1 6"}
              strokeLinecap="round"
              style={{ transition: "stroke 0.4s ease, stroke-width 0.4s ease" }}
            />
          );
        })}

        {/* travelling signal dots — up to two calls run in parallel */}
        <circle ref={dotRefA} r="4.5" className={activeStep.active[0]?.direction === "toAgent" ? "fill-amber" : "fill-blue"} opacity="0" style={{ transition: "opacity 0.2s ease" }} />
        <circle ref={dotRefB} r="4.5" className={activeStep.active[1]?.direction === "toAgent" ? "fill-amber" : "fill-blue"} opacity="0" style={{ transition: "opacity 0.2s ease" }} />

        {/* tool nodes */}
        {TOOLS.map((tool) => {
          const isActive = activeIds.has(tool.id);
          const isDimmed = !tool.usedInRun;
          const x = tool.cx - CHIP_W / 2;
          const y = tool.cy - CHIP_H / 2;
          return (
            <g
              key={tool.id}
              className={tool.id === "notion" ? "hidden sm:inline" : undefined}
              style={{ transition: "opacity 0.4s ease" }}
              opacity={isDimmed ? 0.45 : 1}
            >
              <rect
                x={x}
                y={y}
                width={CHIP_W}
                height={CHIP_H}
                rx="16"
                className={isActive ? "fill-blue/10 stroke-blue" : "fill-surface stroke-line-strong"}
                strokeWidth={isActive ? 1.75 : 1.25}
                style={{ transition: "fill 0.4s ease, stroke 0.4s ease" }}
              />
              <foreignObject x={x + 12} y={y + CHIP_H / 2 - 10} width="20" height="20">
                <ToolIcon id={tool.id} active={isActive} className="size-5" />
              </foreignObject>
              <text
                x={x + 40}
                y={tool.cy + 5}
                className={isActive ? "fill-ink" : "fill-ink-2"}
                style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: isActive ? 700 : 600, transition: "fill 0.4s ease" }}
              >
                {tool.label}
              </text>

              {isActive && activeStep.toolStatus && (
                <text
                  key={`${tool.id}-${activeStep.toolStatus}`}
                  x={tool.cx}
                  y={y + CHIP_H + 18}
                  textAnchor="middle"
                  className="animate-fade-in fill-ink-3 font-mono text-[10px] uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeStep.toolStatus}
                </text>
              )}
            </g>
          );
        })}

        {/* agent core */}
        <g>
          <circle cx={AGENT.cx} cy={AGENT.cy} r={AGENT.r} className="fill-blue" />
          <circle
            cx={AGENT.cx}
            cy={AGENT.cy}
            r="16"
            className="stroke-ink/60 animate-spin-slow"
            strokeWidth="1.2"
            strokeDasharray="1 3.6"
            fill="none"
          />
          <circle cx={AGENT.cx} cy={AGENT.cy} r="5.5" className="fill-ink" />

          <circle
            cx={AGENT.cx}
            cy={AGENT.cy}
            r="20"
            className={activeStep.celebrate ? "stroke-amber animate-radar" : "stroke-ink animate-radar"}
            strokeWidth="2"
            fill="none"
          />
          <circle
            cx={AGENT.cx}
            cy={AGENT.cy}
            r="20"
            className={activeStep.celebrate ? "stroke-amber animate-radar" : "stroke-ink animate-radar"}
            strokeWidth="2"
            fill="none"
            style={{ animationDelay: "1.4s" }}
          />

          {activeStep.trigger && (
            <text
              x={AGENT.cx}
              y={AGENT.cy - AGENT.r - 16}
              textAnchor="middle"
              className="animate-fade-in fill-amber font-mono text-[10px] font-semibold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Trigger
            </text>
          )}

          <text
            x={AGENT.cx}
            y={AGENT.cy + AGENT.r + 34}
            textAnchor="middle"
            className="fill-ink font-mono text-[11px] font-semibold uppercase tracking-wide"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            AI Agent
          </text>
          <text
            key={activeStep.agentStatus}
            x={AGENT.cx}
            y={AGENT.cy + AGENT.r + 54}
            textAnchor="middle"
            className="animate-fade-in fill-ink-3 font-mono text-[10px] uppercase tracking-wide"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {activeStep.agentStatus}
          </text>
        </g>
      </svg>
    </div>
  );
}
