import { IconLayout, IconSpark, IconFlow, IconTarget } from "./ui/icons";

const STAGES = [
  { label: "Design", icon: IconLayout, x: 56, y: 292 },
  { label: "AI", icon: IconSpark, x: 190, y: 128 },
  { label: "Automation", icon: IconFlow, x: 322, y: 268 },
  { label: "Outcome", icon: IconTarget, x: 434, y: 104 },
] as const;

const PATH =
  "M56,292 C110,210 140,150 190,128 C246,104 286,196 322,268 C356,336 390,150 434,104";

const PARTICLES = [
  { cx: 118, cy: 218, r: 2.2, delay: "0s" },
  { cx: 252, cy: 158, r: 1.6, delay: "-3s" },
  { cx: 372, cy: 210, r: 1.8, delay: "-6s" },
];

export function HeroFlowMotif() {
  return (
    <svg
      viewBox="0 0 480 380"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full"
    >
      <defs>
        <filter id="flow-node-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* ambient background particles */}
      {PARTICLES.map((p, i) => (
        <circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          className="animate-drift fill-blue/40"
          style={{ animationDelay: p.delay }}
        />
      ))}

      {/* static guide path */}
      <path d={PATH} className="stroke-line-strong" strokeWidth="1" fill="none" />

      {/* animated flow path — reuses the site's existing flow keyframe */}
      <path
        d={PATH}
        className="animate-flow-slow stroke-blue"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2 13"
        fill="none"
      />

      {STAGES.map((stage, i) => {
        const Icon = stage.icon;
        // The final "Outcome" stage shifts to amber — blue reads as the
        // technology/AI/flow colour throughout, amber marks the one moment
        // that represents the human result, per the site's colour roles.
        const isLast = i === STAGES.length - 1;
        return (
          <g key={stage.label}>
            <circle
              cx={stage.x}
              cy={stage.y}
              r="30"
              className={isLast ? "fill-amber/20 stroke-amber" : "stroke-line-strong"}
              style={!isLast ? { fill: "var(--glass-surface)" } : undefined}
              strokeWidth="1.2"
            />
            {isLast && (
              <circle
                cx={stage.x}
                cy={stage.y}
                r="30"
                className="fill-amber/25"
                filter="url(#flow-node-glow)"
              />
            )}
            {/* subtle inner highlight, evoking a glass surface */}
            <path
              d={`M${stage.x - 18},${stage.y - 14} A20,20 0 0 1 ${stage.x + 6},${stage.y - 26}`}
              style={{ stroke: "var(--glass-highlight)" }}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <foreignObject x={stage.x - 11} y={stage.y - 11} width="22" height="22">
              <Icon className={isLast ? "size-full text-amber" : "size-full text-blue"} />
            </foreignObject>
            <text
              x={stage.x}
              y={stage.y + 48}
              textAnchor="middle"
              className="fill-ink-2 font-mono text-[11px] uppercase tracking-wide"
            >
              {stage.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
