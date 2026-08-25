const INPUT_LABELS = ["Email", "CRM", "Documents", "Forms"];
const OUTPUT_LABELS = ["Action", "Update", "Notify"];

export function EcosystemVisual() {
  return (
    <div className="w-full max-w-[620px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-ink-4/30" />
          <span className="size-2.5 rounded-full bg-ink-4/30" />
          <span className="size-2.5 rounded-full bg-ink-4/30" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-4">
          ecosystem.json
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-ink-4">
          <span className="size-1.5 rounded-full bg-amber" />
          live
        </span>
      </div>
      <svg
        viewBox="0 0 620 560"
        fill="none"
        aria-hidden="true"
        className="h-auto w-full text-ink"
      >
      <defs>
        <pattern
          id="dot-grid-3"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.2" cy="1.2" r="1.2" className="fill-ink-4" opacity="0.35" />
        </pattern>
        <filter id="soft-glow-3" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="36" />
        </filter>
      </defs>

      <rect x="0" y="0" width="620" height="560" fill="url(#dot-grid-3)" />
      <circle cx="520" cy="70" r="110" className="fill-blue" opacity="0.07" filter="url(#soft-glow-3)" />
      <circle cx="55" cy="480" r="95" className="fill-amber" opacity="0.06" filter="url(#soft-glow-3)" />

      {/* your business tools — already in place */}
      <g className="text-ink-4">
        <path d="M62 112C118 112 150 150 190 156" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" />
        <path d="M42 222C110 222 150 222 190 220" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" />
        <path d="M72 332C128 332 158 300 190 290" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" />
        <path d="M48 432C118 432 160 382 190 362" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" />
      </g>

      <g className="fill-ink-3">
        <circle cx="62" cy="112" r="5" />
        <circle cx="42" cy="222" r="4" />
        <circle cx="72" cy="332" r="5.5" />
        <circle cx="48" cy="432" r="4" />
      </g>

      <g
        className="fill-ink-3 font-mono text-[10px] uppercase tracking-wide"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <text x="78" y="100">{INPUT_LABELS[0]}</text>
        <text x="58" y="242">{INPUT_LABELS[1]}</text>
        <text x="88" y="322">{INPUT_LABELS[2]}</text>
        <text x="64" y="452">{INPUT_LABELS[3]}</text>
      </g>

      {/* the workflow — AI models, agents and automation */}
      <rect
        x="190"
        y="120"
        width="180"
        height="340"
        rx="24"
        className="fill-surface stroke-line-strong"
        strokeWidth="1"
      />
      <text
        x="280"
        y="145"
        textAnchor="middle"
        className="fill-ink-3 font-mono text-[10px] uppercase tracking-[0.14em]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        AI + automation
      </text>

      <g className="stroke-line-strong" strokeWidth="1.25">
        <line x1="230" y1="184" x2="230" y2="256" />
        <line x1="230" y1="264" x2="230" y2="336" />
        <line x1="310" y1="184" x2="310" y2="256" />
        <line x1="310" y1="264" x2="310" y2="336" />
        <line x1="238" y1="184" x2="302" y2="184" />
        <line x1="238" y1="260" x2="302" y2="260" />
        <line x1="238" y1="340" x2="302" y2="340" />
      </g>

      <circle cx="230" cy="184" r="4.5" className="animate-pulse-node fill-blue" />
      <circle cx="230" cy="260" r="4" className="fill-ink-4" />
      <circle cx="230" cy="340" r="4.5" className="animate-pulse-node fill-blue" style={{ animationDelay: "1.1s" }} />
      <circle cx="310" cy="184" r="4" className="fill-ink-4" />
      <circle cx="310" cy="260" r="5.5" className="fill-amber" />
      <circle cx="310" cy="340" r="4.5" className="animate-pulse-node fill-blue" style={{ animationDelay: "0.5s" }} />

      {/* actions and outcomes */}
      <g className="stroke-blue" strokeWidth="2" strokeLinecap="round">
        <path d="M370 184C420 184 440 154 470 152" className="animate-flow" strokeDasharray="5 7" />
        <path d="M370 260C420 260 440 268 470 270" className="animate-flow" strokeDasharray="5 7" style={{ animationDelay: "0.6s" }} />
        <path d="M370 340C420 340 440 386 470 390" className="animate-flow" strokeDasharray="5 7" style={{ animationDelay: "1.2s" }} />
      </g>

      {[152, 270, 390].map((y, i) => (
        <g key={y}>
          <circle cx="480" cy={y} r="7" className="animate-pulse-node fill-blue" style={{ animationDelay: `${i * 0.4}s` }} />
          <circle cx="480" cy={y} r="10.5" className="stroke-blue" strokeWidth="1" opacity="0.25" />
          <text
            x="500"
            y={y + 4}
            className="fill-ink font-mono text-[11px] font-semibold uppercase tracking-widest"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {OUTPUT_LABELS[i]}
          </text>
        </g>
      ))}
      </svg>
    </div>
  );
}
