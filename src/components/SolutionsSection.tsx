"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { WorkflowStrip } from "./ui/WorkflowStrip";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Category = {
  id: string;
  index: string;
  label: string;
  headline: string;
  examples: string[];
  workflow: string[];
};

const CATEGORIES: Category[] = [
  {
    id: "marketing",
    index: "01",
    label: "Marketing",
    headline: "Turn ideas into consistent marketing.",
    examples: [
      "Content creation",
      "Social media",
      "Competitor research",
      "Campaign planning",
      "Performance reporting",
    ],
    workflow: ["Brief received", "AI drafts content", "You review", "Published", "Performance tracked"],
  },
  {
    id: "operations",
    index: "02",
    label: "Operations",
    headline: "Remove repetitive work from your day.",
    examples: [
      "Data entry",
      "Email processing",
      "Reporting",
      "Document handling",
      "Internal workflows",
    ],
    workflow: ["Invoice received", "AI extracts data", "Matched to records", "Exceptions flagged", "System updated"],
  },
  {
    id: "sales",
    index: "03",
    label: "Sales",
    headline: "Move leads from interest to action.",
    examples: [
      "Lead research",
      "Lead qualification",
      "Follow-ups",
      "CRM updates",
      "Sales reporting",
    ],
    workflow: ["Lead comes in", "AI qualifies", "CRM updated", "Follow-up sent", "Team notified"],
  },
];

export function SolutionsSection() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const prefersReducedMotion = usePrefersReducedMotion();
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const baseId = useId();

  function focusTab(index: number) {
    const id = CATEGORIES[index]?.id;
    if (!id) return;
    setActiveId(id);
    document.getElementById(`${baseId}-tab-${id}`)?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab((index + 1) % CATEGORIES.length);
        return;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab((index - 1 + CATEGORIES.length) % CATEGORIES.length);
        return;
      case "Home":
        event.preventDefault();
        focusTab(0);
        return;
      case "End":
        event.preventDefault();
        focusTab(CATEGORIES.length - 1);
        return;
      default:
        return;
    }
  }

  return (
    <section id="solutions" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Where AI fits</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Where could AI take work off your plate?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              From marketing to operations to sales, we build AI workflows
              around the way your business actually works.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-10 lg:mt-16 lg:grid-cols-12">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Business areas"
            className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line-strong lg:pb-0"
          >
            {CATEGORIES.map((category, i) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  id={`${baseId}-tab-${category.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel-${category.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(event) => handleKeyDown(event, i)}
                  className={cn(
                    "group relative shrink-0 rounded-full border px-5 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:border-line lg:px-0 lg:py-6",
                    isActive
                      ? "border-blue bg-blue-tint lg:bg-transparent"
                      : "border-line-strong text-ink-3",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solutions-tab-indicator"
                      className="absolute inset-y-0 left-0 hidden w-0.5 bg-blue lg:block"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span
                    className={cn(
                      "eyebrow block lg:pl-6",
                      isActive ? "text-blue" : "text-ink-3",
                    )}
                  >
                    {category.index}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block font-display text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl lg:pl-6 lg:text-4xl",
                      isActive ? "text-ink" : "text-ink-3 group-hover:text-ink-2",
                    )}
                  >
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`${baseId}-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${active.id}`}
                tabIndex={0}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16, scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {active.headline}
                </h3>
                <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {active.examples.map((example) => (
                    <li key={example} className="flex items-center gap-3 text-[0.9375rem] text-ink-2">
                      <span aria-hidden="true" className="size-1 rounded-full bg-blue" />
                      {example}
                    </li>
                  ))}
                </ul>
                <div className="mt-9">
                  <WorkflowStrip steps={active.workflow} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
