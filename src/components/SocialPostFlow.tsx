"use client";

import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { Check } from "./ui/icons";
import { DEMO_EASE, DemoChip, DemoFrame, DemoTrigger } from "./DemoFrame";
import { useDemoTimeline } from "@/lib/useDemoTimeline";
import { cn } from "@/lib/utils";

/* Idea, then a draft per channel, then your approval, then the schedule:
 * the Automated Social Post flow for an example bakery. Every element is
 * always rendered and only fades or slides in, so nothing shifts layout. */

const PHASES = [
  "Your idea",
  "Writing a version for each channel",
  "Waiting for your approval",
  "Approved by you",
  "Scheduled",
];
const DURATIONS = [1300, 1700, 1700, 1500, 3400];

const DRAFTS: { channel: string; icon: NodeIconId; text: string; when: string }[] = [
  {
    channel: "LinkedIn",
    icon: "linkedin",
    text: "We're running a beginners' sourdough class this Saturday at 10am. Six spots left if you've been meaning to learn.",
    // LinkedIn posts go out through a reminder, not automatically.
    when: "Reminder Sat 8:00am",
  },
  {
    channel: "Facebook",
    icon: "facebook",
    text: "Sourdough class this Saturday at 10am. Six spots left, so book at the counter or send us a message.",
    when: "Scheduled Thu 6:30pm",
  },
  {
    channel: "Instagram",
    icon: "instagram",
    text: "Flour, water, salt and a Saturday morning. Our sourdough class starts at 10am, and six spots are left.",
    when: "Scheduled Fri 7:00am",
  },
];

export function SocialPostFlow() {
  const timeline = useDemoTimeline(DURATIONS);
  const { phase } = timeline;

  return (
    <DemoFrame
      timeline={timeline}
      title="Automated Social Post"
      status={PHASES[phase]}
      summary="Example: a bakery's idea for a sourdough class becomes a LinkedIn, Facebook and Instagram post. Each waits for approval. Then the Facebook and Instagram posts are scheduled, and LinkedIn gets a reminder to post."
      caption="An example bakery's idea, written up for each channel. Nothing goes out until you approve it."
    >
      <DemoTrigger
        meta="Your idea · Harbour Lane Bakery"
        text="Sourdough class this Saturday at 10am. Six spots left."
      />

      <p
        className={cn(
          "flex items-center gap-2 text-xs text-ink-3 transition-opacity duration-500",
          phase >= 1 ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="h-px flex-1 bg-line" />
        A version for each channel
        <span className="h-px flex-1 bg-line" />
      </p>

      <ul className="space-y-2">
        {DRAFTS.map((d, i) => (
          <li
            key={d.channel}
            style={{ transitionDelay: phase >= 1 ? `${i * 160}ms` : "0ms" }}
            className={cn(
              "flex gap-3 rounded-xl border border-line bg-paper/60 px-3.5 py-3 transition-[opacity,transform] duration-600",
              DEMO_EASE,
              phase >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
          >
            <NodeIcon id={d.icon} active className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="relative h-5">
                <p className="text-xs font-semibold text-ink">{d.channel}</p>
                <DemoChip show={phase === 2} tone="human" delay={i * 120}>
                  Waiting for you
                </DemoChip>
                <DemoChip show={phase === 3} tone="green" delay={i * 220}>
                  <Check className="size-3" />
                  Approved
                </DemoChip>
                <DemoChip show={phase === 4} tone="action" delay={i * 160}>
                  {d.when}
                </DemoChip>
              </div>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2">{d.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
}
