"use client";

import { Check } from "./ui/icons";
import { useStepCycle } from "@/lib/useStepCycle";
import { cn } from "@/lib/utils";

/* The product's shape in about eight seconds: one idea, a post written for
 * each channel, and an approval on each before anything moves. Motion earns
 * its place here because cause and effect is the thing being explained;
 * under reduced motion useStepCycle settles straight to the finished state
 * with no timers, so the same information is on screen either way.
 *
 * Only opacity and transform animate, so the block never reflows. */

const IDEA = "Pumpkin scrolls are back this weekend";

const CHANNELS = [
  { name: "LinkedIn", lines: ["Our autumn pastry menu rolls out this", "Saturday at Harbour Lane Bakery."] },
  { name: "Facebook", lines: ["Pumpkin scrolls are back from Saturday.", "Pop in before they sell out."] },
  { name: "Instagram", lines: ["Autumn baking starts Saturday 🍂", "Scrolls, tarts and a new sourdough."] },
];

export function HeroSequence() {
  // One step for the idea, then one per channel.
  const total = CHANNELS.length + 1;
  const { activeIndex, statusOf } = useStepCycle(total, { stepMs: 1200, holdMs: 3200 });
  const ideaShown = activeIndex >= 0;

  return (
    <figure>
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
        {/* The idea */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <span className="shrink-0 text-xs font-semibold tracking-wide text-ink-3 uppercase">
            Your idea
          </span>
          <p
            className={cn(
              "min-w-0 rounded-lg bg-paper-alt px-3 py-2 text-sm text-ink transition-opacity duration-500 sm:text-base",
              ideaShown ? "opacity-100" : "opacity-30",
            )}
          >
            {IDEA}
          </p>
        </div>

        <div aria-hidden="true" className="my-5 h-px bg-line" />

        {/* A post per channel */}
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {CHANNELS.map((channel, i) => {
            // Step 0 is the idea, so a channel's step is its index plus one.
            const status = statusOf(i + 1);
            const written = status === "done" || status === "active";
            return (
              <li
                key={channel.name}
                className={cn(
                  "rounded-xl border p-3.5 transition-all duration-500 sm:p-4",
                  written ? "border-line-strong bg-surface" : "border-line bg-paper-alt/50",
                )}
                style={{ transform: written ? "translateY(0)" : "translateY(3px)" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink-2">{channel.name}</span>
                  {status === "done" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-ink">
                      <Check className="size-3.5" />
                      Approved
                    </span>
                  ) : (
                    <span className="text-xs text-ink-4">{written ? "Writing…" : "Waiting"}</span>
                  )}
                </div>
                <div
                  className={cn(
                    "mt-2.5 space-y-1.5 transition-opacity duration-500",
                    written ? "opacity-100" : "opacity-0",
                  )}
                >
                  {channel.lines.map((line) => (
                    <p key={line} className="text-xs leading-relaxed text-ink-3">
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-4 text-sm text-ink-3">
        Example. One idea, a post written for each channel, and your approval on every one.
      </figcaption>
    </figure>
  );
}
