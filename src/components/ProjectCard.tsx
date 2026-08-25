import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  label: string;
  description: string;
  tags?: string[];
  visual: ReactNode;
  size?: "large" | "small";
};

export function ProjectCard({ project }: { project: Project }) {
  const isLarge = project.size === "large";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_20px_44px_-24px_rgba(20,22,31,0.22)]">
      <div
        className={cn(
          "flex items-center justify-center bg-paper-alt p-6",
          isLarge ? "h-52 sm:h-60" : "h-40 sm:h-44",
        )}
      >
        {project.visual}
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <span className="eyebrow text-blue">{project.label}</span>
        <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
          {project.name}
        </h3>
        <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
          {project.description}
        </p>

        {project.tags && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-ink-3"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
