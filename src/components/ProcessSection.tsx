"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Step = {
  index: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "We learn how your business actually works and pinpoint where automation and AI genuinely make sense — not just where they sound impressive.",
  },
  {
    index: "02",
    title: "Build",
    description:
      "We design the workflow, connect it to the tools you already use, and test it against real cases before it goes anywhere near your business.",
  },
  {
    index: "03",
    title: "Run",
    description:
      "The system runs in the background, with people kept in the loop for anything that needs a judgment call. You stay in control of what it's allowed to do.",
  },
];

// The line fills left-to-right as the section scrolls into view, standing
// in for the arc the copy names underneath it — business problem on the
// left, a working system on the right — rather than illustrating each
// step literally.
function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const fillWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef}>
      <div className="mb-3 flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-widest text-ink-3">
        <span>Business problem</span>
        <span>Working system</span>
      </div>
      <div className="relative h-px w-full bg-line-strong">
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-blue"
          style={{ width: prefersReducedMotion ? "100%" : fillWidth }}
        />
        {STEPS.map((step, i) => (
          <span
            key={step.index}
            aria-hidden="true"
            className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-paper-alt ring-2 ring-line-strong"
            style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function ProcessSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">How it works</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Three steps, one workflow.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 lg:mt-20">
            <Timeline />
          </div>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-3 lg:mt-16">
          {STEPS.map((step) => (
            <Reveal key={step.index} y={16} className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-1 font-display text-7xl font-extrabold text-ink-4/25 select-none sm:text-8xl"
              >
                {step.index}
              </span>
              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-ink">{step.title}</h3>
                <p className="mt-3 max-w-xs text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
