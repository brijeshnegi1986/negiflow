"use client";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Stage = {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  variant: "default" | "agent" | "decision" | "result";
};

const STAGES: Stage[] = [
  { label: "Input", x: 50, y: 40, w: 150, h: 54, variant: "default" },
  { label: "AI Agent", x: 260, y: 128, w: 172, h: 66, variant: "agent" },
  { label: "Research", x: 40, y: 250, w: 150, h: 54, variant: "default" },
  { label: "Decision", x: 270, y: 340, w: 152, h: 54, variant: "decision" },
  { label: "Action", x: 50, y: 440, w: 150, h: 54, variant: "default" },
  { label: "Result", x: 258, y: 538, w: 172, h: 60, variant: "result" },
];

const PATH =
  "M135,94 C135,112 346,112 346,128 C346,222 115,222 115,250 C115,322 346,322 346,340 C346,417 135,417 135,440 C135,517 344,517 344,538";

const PARTICLES = [
  { begin: "0s", amber: false },
  { begin: "1.9s", amber: true },
  { begin: "3.8s", amber: false },
];

// approximate frozen mid-flight positions along PATH, used when motion is reduced
const STATIC_PARTICLE_POINTS: { x: number; y: number; amber: boolean }[] = [
  { x: 252, y: 107, amber: false },
  { x: 168, y: 276, amber: true },
  { x: 298, y: 481, amber: false },
];

export function AgentPipelineVisual() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const agent = STAGES[1];
  const agentCx = agent.x + 30;
  const agentCy = agent.y + agent.h / 2;

  return (
    <svg
      viewBox="0 0 520 620"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full max-w-[480px] text-ink"
    >
      <defs>
        <pattern id="dot-grid-2" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.2" className="fill-ink-4" opacity="0.32" />
        </pattern>
        <filter id="soft-glow-2" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
      </defs>

      <rect x="0" y="0" width="520" height="620" fill="url(#dot-grid-2)" />
      <circle cx="420" cy="150" r="120" className="fill-blue" opacity="0.07" filter="url(#soft-glow-2)" />
      <circle cx="70" cy="560" r="100" className="fill-amber" opacity="0.06" filter="url(#soft-glow-2)" />

      <path
        id="pipeline-path"
        d={PATH}
        className="stroke-line-strong"
        strokeWidth="1.5"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />

      {/* particles travelling the full pipeline, native SMIL motion-path */}
      {prefersReducedMotion
        ? STATIC_PARTICLE_POINTS.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="7" className={p.amber ? "fill-amber" : "fill-blue"} opacity="0.16" />
              <circle cx={p.x} cy={p.y} r="2.6" className={p.amber ? "fill-amber" : "fill-blue"} />
            </g>
          ))
        : PARTICLES.map((particle, i) => (
            <g key={i}>
              <circle
                r="7"
                className={particle.amber ? "fill-amber" : "fill-blue"}
                opacity="0.16"
              >
                <animateMotion
                  dur="5.7s"
                  begin={particle.begin}
                  repeatCount="indefinite"
                  path={PATH}
                />
              </circle>
              <circle
                r="2.6"
                className={particle.amber ? "fill-amber" : "fill-blue"}
              >
                <animateMotion
                  dur="5.7s"
                  begin={particle.begin}
                  repeatCount="indefinite"
                  path={PATH}
                />
              </circle>
            </g>
          ))}

      {STAGES.map((stage) => {
        const cx = stage.x + stage.w / 2;
        const isAgent = stage.variant === "agent";
        const isResult = stage.variant === "result";
        const isDecision = stage.variant === "decision";

        return (
          <g key={stage.label}>
            <rect
              x={stage.x}
              y={stage.y}
              width={stage.w}
              height={stage.h}
              rx="16"
              className={
                isAgent
                  ? "fill-blue"
                  : isResult
                    ? "fill-surface stroke-amber"
                    : "fill-surface stroke-line-strong"
              }
              strokeWidth={isResult ? 1.75 : 1}
            />

            {isAgent && (
              <>
                {/* rotating scan ring: reads as "actively processing" */}
                <circle
                  cx={agentCx}
                  cy={agentCy}
                  r="11"
                  className="stroke-paper/60 animate-spin-slow"
                  strokeWidth="1.2"
                  strokeDasharray="1 3.4"
                  fill="none"
                />
                <circle cx={agentCx} cy={agentCy} r="4" className="fill-paper" />
              </>
            )}
            {!isAgent && (
              <circle
                cx={stage.x + 24}
                cy={stage.y + stage.h / 2}
                r={isResult ? 5 : 4}
                className={isResult ? "fill-amber" : isDecision ? "fill-amber" : "fill-blue"}
              />
            )}
            {isDecision && (
              <path
                d={`M${stage.x + 24} ${stage.y + stage.h / 2 - 8}L${stage.x + 24} ${stage.y + stage.h / 2 + 8}M${stage.x + 24} ${stage.y + stage.h / 2}L${stage.x + 32} ${stage.y + stage.h / 2 - 6}`}
                className="stroke-amber"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.5"
              />
            )}

            <text
              x={isAgent ? stage.x + 50 : stage.x + 42}
              y={stage.y + stage.h / 2 + 5}
              className={isAgent ? "fill-paper" : "fill-ink"}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                fontWeight: isAgent || isResult ? 600 : 500,
              }}
            >
              {stage.label}
            </text>
            {isResult && (
              <text
                x={cx}
                y={stage.y + stage.h + 20}
                textAnchor="middle"
                className="fill-ink-3 font-mono text-[10px] uppercase tracking-[0.1em]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                the useful part
              </text>
            )}
          </g>
        );
      })}

      {/* "AI is thinking" — radar pulses radiating from the agent node, drawn last so they sit on top */}
      <circle
        cx={agentCx}
        cy={agentCy}
        r="14"
        className="stroke-paper animate-radar"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx={agentCx}
        cy={agentCy}
        r="14"
        className="stroke-paper animate-radar"
        strokeWidth="2"
        fill="none"
        style={{ animationDelay: "1.4s" }}
      />
    </svg>
  );
}
