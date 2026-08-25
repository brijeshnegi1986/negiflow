import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";

export type Service = {
  index: string;
  title: string;
  description: string;
  tags?: string[];
  example?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_20px_44px_-24px_rgba(20,22,31,0.22)] sm:p-8",
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-paper-alt text-ink transition-colors duration-300 group-hover:bg-blue-tint group-hover:text-blue">
          <Icon className="size-6" />
        </div>
        <span className="font-mono text-xs text-ink-4">{service.index}</span>
      </div>

      <h3 className="mt-7 font-display text-xl font-semibold text-ink">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
        {service.description}
      </p>

      {service.tags && (
        <div className="mt-6 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-ink-3"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {service.example && (
        <div className="mt-6 rounded-lg border border-line bg-paper-alt px-3.5 py-2.5">
          <p className="break-words font-mono text-[0.6875rem] leading-relaxed text-ink-3">
            {service.example}
          </p>
        </div>
      )}
    </div>
  );
}
