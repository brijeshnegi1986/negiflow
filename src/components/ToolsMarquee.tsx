import { TOOLS, ToolIcon } from "./ui/marquee-icons";

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden="true">
      {TOOLS.map((tool) => (
        <div key={tool.id} className="flex shrink-0 items-center gap-2.5">
          <ToolIcon id={tool.id} className="size-5 shrink-0" />
          <span className="whitespace-nowrap text-sm font-medium text-ink-3">{tool.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ToolsMarquee() {
  return (
    <section
      aria-label={`Connects with tools including ${TOOLS.map((t) => t.label).join(", ")}`}
      className="relative overflow-hidden border-y border-line bg-paper py-6"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee">
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </section>
  );
}
