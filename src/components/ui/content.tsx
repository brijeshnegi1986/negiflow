import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Check } from "./icons";

/** An inline link inside running text: ink text with an orange underline. */
export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover ${className}`.trim()}
    />
  );
}

/** A list item with an orange tick, for short benefit lists. */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
      >
        <Check className="size-3.5" />
      </span>
      <span className="text-pretty leading-relaxed text-ink-2">{children}</span>
    </li>
  );
}

const FRAME = {
  lg: {
    outer: "rounded-3xl p-1.5 shadow-[0_48px_120px_-36px_var(--shadow-deep)]",
    inner: "rounded-[1.125rem]",
  },
  md: {
    outer: "rounded-2xl p-1 shadow-[0_40px_100px_-32px_var(--shadow-deep)]",
    inner: "rounded-xl",
  },
} as const;

/** The glossy bezel around product videos and screenshots. */
export function MediaFrame({
  size = "md",
  innerClassName = "",
  children,
}: {
  size?: keyof typeof FRAME;
  /** Extra classes for the inner panel, e.g. a background behind a video. */
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden ring-1 ring-ink/12 [background:linear-gradient(to_bottom,color-mix(in_srgb,var(--ink)_14%,transparent),color-mix(in_srgb,var(--ink)_3%,transparent))] ${FRAME[size].outer}`}
    >
      <div className={`overflow-hidden ${FRAME[size].inner} ${innerClassName}`.trim()}>{children}</div>
    </div>
  );
}
