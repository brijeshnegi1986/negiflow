import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  split = false,
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Wide sections: title on the left, intro aligned to its baseline on the right. */
  split?: boolean;
  className?: string;
  /** id for the <h2>, so the section can be aria-labelledby it. */
  id?: string;
}) {
  const heading = (
    <div>
      <p className="eyebrow text-action-ink">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-balance text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]"
      >
        {title}
      </h2>
    </div>
  );
  const body = intro && (
    <div className="flex flex-col gap-4 text-pretty text-lg leading-relaxed text-ink-2">{intro}</div>
  );

  if (split) {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12", className)}>
        <div className="lg:col-span-7">{heading}</div>
        {body && <div className="lg:col-span-5 lg:pb-2">{body}</div>}
      </div>
    );
  }

  return (
    <div className={cn("max-w-3xl", className)}>
      {heading}
      {body && <div className="mt-5">{body}</div>}
    </div>
  );
}
