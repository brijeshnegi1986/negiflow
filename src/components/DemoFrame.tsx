"use client";

import type { ReactNode } from "react";
import type { useDemoTimeline } from "@/lib/useDemoTimeline";
import { cn } from "@/lib/utils";

export const DEMO_EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

export type ChipTone = "human" | "green" | "action";

/** A status chip that fades in place. Chips for different phases stack in the
 * same absolutely positioned slot, so swapping them never shifts layout. */
export function DemoChip({
  show,
  tone,
  delay = 0,
  children,
}: {
  show: boolean;
  tone: ChipTone;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <span
      style={{ transitionDelay: show ? `${delay}ms` : "0ms" }}
      className={cn(
        "absolute top-0 right-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs leading-4 font-medium whitespace-nowrap transition-[opacity,transform] duration-500",
        DEMO_EASE,
        show ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
        tone === "human" && "border-edge-strong bg-surface text-ink",
        tone === "green" && "border-green/25 bg-green-tint text-green-ink",
        tone === "action" && "border-action/25 bg-action-tint text-action-ink",
      )}
    >
      {children}
    </span>
  );
}

/** The window every explainer animation sits in: a title with an Example tag,
 * the current status, the pause and replay control, and a caption. The body
 * is hidden from assistive tech; `summary` describes the whole sequence. */
export function DemoFrame({
  timeline,
  title,
  status,
  summary,
  caption,
  children,
}: {
  timeline: ReturnType<typeof useDemoTimeline>;
  title: string;
  status: string;
  summary: string;
  caption: string;
  children: ReactNode;
}) {
  const { ref, done, control } = timeline;
  return (
    <figure ref={ref} aria-label={summary}>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_32px_80px_-32px_var(--shadow-deep)]">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-2.5">
          <div aria-hidden="true" className="flex min-w-0 items-center gap-2">
            <span className="truncate text-xs font-medium text-ink-2">{title}</span>
            <span className="rounded border border-line px-1.5 text-xs leading-4 text-ink-3">Example</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "hidden items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium sm:inline-flex",
                done
                  ? "border-green/25 bg-green-tint text-green-ink"
                  : "border-action/20 bg-action-tint text-action-ink",
              )}
            >
              <span className={cn("size-1.5 rounded-full", done ? "bg-green" : "animate-pulse-node bg-action")} />
              {status}
            </span>
            <button
              type="button"
              onClick={control.onClick}
              aria-label={control.label}
              className="flex size-8 items-center justify-center rounded-full border border-line text-ink-2 transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              <control.Icon className="size-3.5" />
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="space-y-3 p-4 sm:p-5">
          {children}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-3">{caption}</figcaption>
    </figure>
  );
}

/** The incoming item that starts a workflow: an idea, a message, an invoice. */
export function DemoTrigger({ meta, text }: { meta: string; text: string }) {
  return (
    <div className="rounded-xl border border-line bg-paper px-3.5 py-3">
      <p className="text-xs text-ink-3">{meta}</p>
      <p className="mt-1 text-sm leading-snug text-ink">{text}</p>
    </div>
  );
}
