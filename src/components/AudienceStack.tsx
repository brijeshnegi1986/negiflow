"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Check } from "./ui/icons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

export type Audience = {
  who: string;
  line: string;
  points: string[];
  /** When set, the card's heading links to the page with the full detail. */
  href?: string;
  /** A product visual (an explainer animation), shown beside the text on wide screens. */
  visual?: ReactNode;
};

/* The cards pile up rather than scrolling past: each one sticks a little
 * lower than the one before, so the previous card stays visible as a lip
 * behind the current one and the set reads as a single stack.
 *
 * Sticky does the stacking on its own. Motion only adds the settle: a card
 * eases down a touch and dims as the next one covers it, which is what
 * stops the pile looking like cards simply overlapping. Transform and
 * opacity only, so nothing in the stack triggers layout.
 *
 * Under reduced motion none of that applies and the cards are a plain
 * grid, because a sticky pile is itself motion driven by scrolling. */

const TOP_BASE_REM = 7;
const TOP_STEP_REM = 1.5;

function Card({ audience }: { audience: Audience }) {
  const { visual } = audience;
  return (
    <div
      className={cn(
        "glass-solid flex h-full min-h-[18rem] flex-col rounded-3xl border border-white/10 p-7 lg:p-10",
        visual && "gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10",
      )}
    >
      <div>
        <h3 className="text-2xl font-semibold text-ink lg:text-3xl">
          {audience.href ? (
            <Link
              href={audience.href}
              className="underline decoration-action/40 underline-offset-[6px] transition-colors hover:decoration-action"
            >
              {audience.who}
            </Link>
          ) : (
            audience.who
          )}
        </h3>
        <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-ink-2">
          {audience.line}
        </p>
        <ul className="mt-7 space-y-3.5">
          {audience.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-action/15 text-action-ink"
              >
                <Check className="size-3.5" />
              </span>
              <span className="text-pretty leading-relaxed text-ink-2">{point}</span>
            </li>
          ))}
        </ul>
      </div>
      {visual}
    </div>
  );
}

function StickyCard({ audience, index }: { audience: Audience; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  // Tracks this card from where it pins to where it has been fully passed,
  // so the settle happens while the next card is arriving over it.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.18", "end 0.32"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  // A scrim over the card, not opacity on the card. Fading the card itself
  // makes it translucent, and a translucent card in a stack shows the one
  // underneath straight through it.
  const scrim = useTransform(scrollYProgress, [0, 1], [0, 0.55]);
  // Brand light pools under whichever card is in front and drains away as
  // the next one covers it, so the eye is told which card is current
  // without anything moving.
  const glow = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const edge = useTransform(scrollYProgress, [0, 0.5], [0.85, 0]);

  return (
    <li
      ref={ref}
      // Phones scroll the cards normally: a card taller than the screen
      // would be covered by the next one before it could be read.
      className="lg:sticky"
      style={{
        top: `${TOP_BASE_REM + index * TOP_STEP_REM}rem`,
        // Each card must paint over the one before it. Without this the
        // scale transform gives every card its own stacking context and
        // the earlier card can win, showing its text through the card
        // that is supposed to be covering it.
        zIndex: index + 1,
      }}
    >
      <motion.div className="relative origin-top lg:scale-(--stack-scale)" style={{ "--stack-scale": scale } as MotionStyle}>
        {/* Behind the card, so it reads as light coming off it. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 -bottom-6 -z-10 h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,105,0,0.45),rgba(255,105,0,0)_70%)] blur-3xl"
          style={{ opacity: glow }}
        />
        <Card audience={audience} />
        {/* A lit top edge on the current card, fading as it is covered. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-[linear-gradient(to_right,transparent,rgba(255,105,0,0.9),transparent)]"
          style={{ opacity: edge }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl bg-black opacity-0 lg:opacity-(--stack-scrim)"
          style={{ "--stack-scrim": scrim } as MotionStyle}
        />
      </motion.div>
    </li>
  );
}

export function AudienceStack({ audiences }: { audiences: Audience[] }) {
  const still = usePrefersReducedMotion();

  if (still) {
    return (
      <ul className="mt-16 grid gap-6 md:grid-cols-2">
        {audiences.map((audience) => (
          <li key={audience.who}>
            <Card audience={audience} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    // The bottom padding is the scroll distance the last card needs before
    // the section ends, or the stack unpins the moment it finishes.
    <ul className="mt-16 space-y-8 pb-[18vh]">
      {audiences.map((audience, i) => (
        <StickyCard key={audience.who} audience={audience} index={i} />
      ))}
    </ul>
  );
}
