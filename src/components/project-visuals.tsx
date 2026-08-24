const PIPELINE_STAGES = ["Research", "Detect", "Draft", "Review"];

export function GrowthManagerVisual() {
  const xs = [40, 190, 340, 490];
  return (
    <svg
      viewBox="0 0 560 160"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <line
        x1="40"
        y1="70"
        x2="490"
        y2="70"
        className="stroke-line-strong"
        strokeWidth="1.25"
        strokeDasharray="1 7"
      />
      <path
        d="M40 70H490"
        className="stroke-blue animate-flow"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        strokeLinecap="round"
      />
      {xs.map((x, i) => (
        <g key={x}>
          <rect
            x={x - 32}
            y="48"
            width="64"
            height="44"
            rx="10"
            className="fill-surface stroke-line-strong"
            strokeWidth="1"
          />
          <circle
            cx={x}
            cy="70"
            r="4"
            className={i === 3 ? "fill-amber" : "fill-blue"}
          />
          <text
            x={x}
            y="118"
            textAnchor="middle"
            className="fill-ink-3 font-mono text-[10px] uppercase tracking-[0.06em]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {PIPELINE_STAGES[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function StakeMateVisual() {
  return (
    <svg
      viewBox="0 0 560 160"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect
        x="235"
        y="10"
        width="90"
        height="140"
        rx="16"
        className="fill-surface stroke-line-strong"
        strokeWidth="1.25"
      />
      <line x1="260" y1="28" x2="300" y2="28" className="stroke-line-strong" strokeWidth="2" strokeLinecap="round" />
      <circle cx="280" cy="65" r="20" className="stroke-blue" strokeWidth="3" />
      <path
        d="M280 45a20 20 0 0 1 17 31"
        className="stroke-amber"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line x1="252" y1="108" x2="308" y2="108" className="stroke-line-strong" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="252" y1="118" x2="296" y2="118" className="stroke-line-strong" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="252" y1="128" x2="302" y2="128" className="stroke-line-strong" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

export function ExperimentsVisual() {
  const nodes: [number, number, number, boolean][] = [
    [60, 40, 5, true],
    [130, 90, 3, false],
    [200, 35, 4, false],
    [260, 75, 6, false],
    [320, 30, 3, false],
    [380, 95, 4, false],
    [440, 50, 3, false],
    [500, 85, 5, true],
    [160, 55, 2.5, false],
    [420, 25, 2.5, false],
  ];
  return (
    <svg
      viewBox="0 0 560 160"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <line x1="60" y1="40" x2="260" y2="75" className="stroke-line-strong" strokeWidth="1" strokeDasharray="1 6" />
      <line x1="260" y1="75" x2="500" y2="85" className="stroke-line-strong" strokeWidth="1" strokeDasharray="1 6" />
      <line x1="200" y1="35" x2="380" y2="95" className="stroke-line-strong" strokeWidth="1" strokeDasharray="1 6" />
      {nodes.map(([cx, cy, r, hl], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          className={hl ? "fill-blue" : "fill-ink-4"}
        />
      ))}
      <circle cx="260" cy="75" r="6" className="fill-amber" />
    </svg>
  );
}
