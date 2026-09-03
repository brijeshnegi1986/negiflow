"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { HeroBackground } from "./HeroBackground";
import { WorkflowRun, type WorkflowStep } from "./ui/WorkflowRun";
import { cn } from "@/lib/utils";

const DEMO_URL = "https://app.negiflow.com/get-started";

type Scenario = {
  id: string;
  tabLabel: string;
  category: string;
  title: string;
  summary: string;
  outcome: string;
  steps: WorkflowStep[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "lead",
    tabLabel: "Lead qualification",
    category: "Sales",
    title: "A lead comes in — the team only sees the ones worth their time.",
    summary: "Lead comes in → AI qualifies → CRM updated → email sent → follow-up scheduled → team notified.",
    outcome: "Every lead is qualified and followed up within minutes, without anyone touching a spreadsheet.",
    steps: [
      { id: "l1", kind: "trigger", label: "New lead comes in", detail: "Captured from a website form or ad.", icon: "envelope" },
      { id: "l2", kind: "agent", label: "AI qualifies the lead", detail: "Checked against your ideal customer profile.", icon: "bulb" },
      { id: "l3", kind: "tool", label: "CRM updated", detail: "Lead and details logged automatically.", icon: "hubspot" },
      { id: "l4", kind: "tool", label: "Personalised email sent", detail: "Drafted and sent in the lead's context.", icon: "gmail" },
      { id: "l5", kind: "tool", label: "Follow-up scheduled", detail: "Booked for the right moment.", icon: "calendar" },
      { id: "l6", kind: "human", label: "Sales team notified", detail: "A heads-up lands in Slack, ready to take over.", icon: "slack" },
    ],
  },
  {
    id: "invoice",
    tabLabel: "Invoice processing",
    category: "Operations",
    title: "An invoice lands — it's checked, flagged and filed without the back-and-forth.",
    summary: "Invoice received → AI extracts details → validated against records → exceptions flagged → approved → system updated.",
    outcome: "Clean invoices post themselves. Only genuine exceptions ever reach a person.",
    steps: [
      { id: "i1", kind: "trigger", label: "Invoice received", detail: "Arrives by email or upload.", icon: "envelope" },
      { id: "i2", kind: "agent", label: "AI extracts the details", detail: "Reads amounts, dates and line items.", icon: "extract" },
      { id: "i3", kind: "decision", label: "Matches purchase order?", detail: "Validated against your existing records.", icon: "decision" },
      { id: "i4", kind: "human", label: "Exceptions sent for approval", detail: "Anything unusual is flagged, not guessed at.", icon: "person" },
      { id: "i5", kind: "tool", label: "Accounting system updated", detail: "Approved invoices post automatically.", icon: "database" },
    ],
  },
  {
    id: "enquiry",
    tabLabel: "Customer enquiry",
    category: "Support",
    title: "A customer asks a question — it gets a real answer, fast.",
    summary: "Enquiry comes in → AI reads intent → drafts a response → response sent → CRM updated.",
    outcome: "Customers get accurate answers in minutes, and every conversation is logged without extra admin.",
    steps: [
      { id: "e1", kind: "trigger", label: "Customer enquiry comes in", detail: "From email, chat or a contact form.", icon: "chat" },
      { id: "e2", kind: "agent", label: "AI reads the intent", detail: "Understands what's actually being asked.", icon: "search" },
      { id: "e3", kind: "agent", label: "Drafts a response", detail: "Using your product and policy knowledge.", icon: "knowledge" },
      { id: "e4", kind: "tool", label: "Response sent", detail: "Answered directly, or queued for a quick check.", icon: "gmail" },
      { id: "e5", kind: "tool", label: "CRM updated", detail: "The conversation is logged against the contact.", icon: "hubspot" },
    ],
  },
];

export function DemoSection() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const active = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const baseId = useId();

  function focusTab(index: number) {
    const scenario = SCENARIOS[index];
    if (!scenario) return;
    setActiveId(scenario.id);
    document.getElementById(`${baseId}-tab-${scenario.id}`)?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab((index + 1) % SCENARIOS.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab((index - 1 + SCENARIOS.length) % SCENARIOS.length);
    }
  }

  return (
    <section id="demo" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">See it in action</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              This is what an AI workflow actually looks like.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              Not a mockup — this is the shape of the systems we build. Pick a
              scenario and watch it run.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div
            role="tablist"
            aria-label="Workflow scenarios"
            className="mt-10 flex flex-wrap gap-2 lg:mt-12"
          >
            {SCENARIOS.map((scenario, i) => {
              const isActive = scenario.id === activeId;
              return (
                <button
                  key={scenario.id}
                  id={`${baseId}-tab-${scenario.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel-${scenario.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(scenario.id)}
                  onKeyDown={(event) => handleKeyDown(event, i)}
                  className={cn(
                    "rounded-lg border px-4 py-2.5 text-[0.9375rem] font-medium transition-colors duration-300",
                    isActive
                      ? "border-blue bg-blue-tint text-blue-ink"
                      : "border-line-strong text-ink-2 hover:text-ink",
                  )}
                >
                  {scenario.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="on-dark relative mt-6 overflow-hidden rounded-3xl border border-line bg-navy shadow-[0_50px_120px_-50px_rgba(18,20,28,0.35)]">
            <div className="pointer-events-none absolute inset-0">
              <HeroBackground theme="dark" className="h-full w-full opacity-40" showHub={false} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`${baseId}-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${active.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="flex flex-col gap-1.5 border-b border-line px-6 py-6 sm:px-8">
                  <span className="eyebrow text-blue">{active.category}</span>
                  <h3 className="text-balance font-display text-xl font-bold text-ink sm:text-2xl">
                    {active.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-3">{active.summary}</p>
                </div>

                <div className="px-6 py-8 sm:px-8">
                  <WorkflowRun steps={active.steps} />
                </div>

                <div className="border-t border-line bg-navy-2/60 px-6 py-5 sm:px-8">
                  <p className="text-sm text-ink-2">
                    <span className="font-semibold text-ink">Outcome — </span>
                    {active.outcome}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-8">
            <Button href={DEMO_URL} variant="primary" target="_blank">
              Get started
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
