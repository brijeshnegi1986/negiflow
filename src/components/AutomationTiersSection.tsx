"use client";

import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";
import { cn } from "@/lib/utils";

type Tier = {
  index: string;
  label: string;
  definition: string;
  example: string;
  icon: NodeIconId;
};

const TIERS: Tier[] = [
  {
    index: "01",
    label: "Automation",
    definition: "Follows fixed rules, every time.",
    example: "If a form is submitted, send this exact email.",
    icon: "bolt",
  },
  {
    index: "02",
    label: "AI Workflow",
    definition: "Automation with AI steps built in.",
    example: "Read the message, draft a reply, then carry on with the process.",
    icon: "layout",
  },
  {
    index: "03",
    label: "AI Agent",
    definition: "Interprets information, decides, and acts.",
    example: "Decide if a lead is worth pursuing, update the CRM, and follow up.",
    icon: "bulb",
  },
  {
    index: "04",
    label: "AI Bot",
    definition: "Talks to customers or your team through a channel.",
    example: "Answer a question in chat or Slack, using the same logic underneath.",
    icon: "chat",
  },
];

// Badge and icon both grow tier by tier, in step with each other.
const BADGE_SIZES = ["size-9", "size-10", "size-11", "size-12"];
const ICON_SIZES = ["size-4", "size-4.5", "size-5", "size-5.5"];

export function AutomationTiersSection() {
  return (
    <section id="agents" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Not all AI is the same</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Automation, workflow, agent, bot — what&rsquo;s the difference?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              Each does more than the last. Most businesses end up needing a
              mix of all four, wired around one workflow.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.index} y={16} className="relative">
              <span
                className={cn(
                  "relative flex items-center justify-center rounded-full border border-line-strong bg-surface text-blue-ink shadow-[0_8px_20px_-12px_rgba(18,20,28,0.35)]",
                  BADGE_SIZES[i],
                )}
              >
                <NodeIcon id={tier.icon} active className={ICON_SIZES[i]} />
              </span>

              <span className="eyebrow mt-5 block text-ink-3">{tier.index}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">{tier.label}</h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-2">
                {tier.definition}
              </p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-3 italic">
                &ldquo;{tier.example}&rdquo;
              </p>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
