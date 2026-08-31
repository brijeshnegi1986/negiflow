// A quiet horizontal "system strip" rather than a full node graph — several
// sections need their own short step sequence, so a lightweight, reusable
// rendering keeps things fast and legible instead of re-deriving a heavy
// diagram engine for what is fundamentally a straight line. The activity
// dots stagger via animation-delay (pure CSS) to read as a signal moving
// through the system, not several things blinking at once.
export function WorkflowStrip({ steps }: { steps: string[] }) {
  return (
    <div className="on-dark overflow-hidden rounded-2xl border border-line bg-navy px-5 py-6 sm:px-7">
      <div className="flex items-center gap-3 overflow-x-auto sm:justify-between sm:gap-0">
        {steps.map((step, i) => (
          <div key={step} className="flex shrink-0 items-center gap-3">
            {i > 0 && <span className="h-px w-6 shrink-0 bg-line-strong sm:w-auto sm:flex-1" />}
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-blue animate-pulse-node"
                style={{ animationDelay: `${i * 0.45}s` }}
              />
              <span className="whitespace-nowrap font-mono text-xs uppercase tracking-wide text-ink-2">
                {step}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
