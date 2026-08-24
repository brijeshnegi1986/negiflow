"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

type Agent = {
  name: string;
  description: string;
};

type Category = {
  name: string;
  agents: Agent[];
};

const CATEGORIES: Category[] = [
  {
    name: "Research & Intelligence",
    agents: [
      {
        name: "Research Agent",
        description:
          "Researches specific topics, competitors, industries or markets and organises findings into useful outputs.",
      },
      {
        name: "Competitor Monitoring Agent",
        description:
          "Monitors competitors, products or industry changes and alerts your team when something important happens.",
      },
      {
        name: "Market Intelligence Agent",
        description:
          "Collects and analyses information from multiple sources to help identify trends and opportunities.",
      },
    ],
  },
  {
    name: "Sales & Lead Management",
    agents: [
      {
        name: "Lead Qualification Agent",
        description:
          "Reviews incoming leads against defined criteria and helps prioritise the best opportunities.",
      },
      {
        name: "Sales Research Agent",
        description:
          "Researches prospects and prepares useful background information before outreach or meetings.",
      },
      {
        name: "Follow-Up Agent",
        description:
          "Monitors customer or lead activity and triggers relevant follow-ups based on defined rules.",
      },
    ],
  },
  {
    name: "Customer Support",
    agents: [
      {
        name: "Customer Support Agent",
        description:
          "Assists with answering common questions using approved business knowledge.",
      },
      {
        name: "Knowledge Base Agent",
        description:
          "Helps employees or customers find answers across documents, policies and internal knowledge.",
      },
      {
        name: "Enquiry Routing Agent",
        description:
          "Analyses incoming enquiries and sends them to the appropriate person, team or workflow.",
      },
    ],
  },
  {
    name: "Marketing & Content",
    agents: [
      {
        name: "Content Research Agent",
        description:
          "Collects relevant topics, discussions, trends and insights for content planning.",
      },
      {
        name: "Content Workflow Agent",
        description:
          "Helps turn ideas, research or source material into structured content drafts and workflows.",
      },
      {
        name: "Social Media Agent",
        description:
          "Assists with researching, planning, generating and organising platform-specific content.",
      },
      {
        name: "Campaign Monitoring Agent",
        description:
          "Tracks campaign data and helps identify patterns or opportunities.",
      },
    ],
  },
  {
    name: "Operations & Administration",
    agents: [
      {
        name: "Document Processing Agent",
        description:
          "Reads, extracts and organises information from documents, forms or incoming files.",
      },
      {
        name: "Reporting Agent",
        description:
          "Collects information from different sources and generates structured reports.",
      },
      {
        name: "Meeting Agent",
        description:
          "Processes meeting information and helps generate summaries, actions and follow-ups.",
      },
      {
        name: "Workflow Coordinator",
        description:
          "Coordinates information and actions between different tools, systems and teams.",
      },
    ],
  },
  {
    name: "Data & Analysis",
    agents: [
      {
        name: "Data Analysis Agent",
        description:
          "Helps analyse structured information and turn it into understandable insights.",
      },
      {
        name: "Insight Agent",
        description:
          "Monitors data or information sources and identifies important changes, patterns or anomalies.",
      },
      {
        name: "Decision Support Agent",
        description:
          "Organises relevant information to help people make better-informed decisions.",
      },
    ],
  },
];

const NOT_LISTED = [
  "What takes too much time",
  "What is repetitive",
  "What information is difficult to manage",
  "What process is slowing your team down",
  "What you wish could happen automatically",
];

export function AgentGrid() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? CATEGORIES.flatMap((c) => c.agents.map((a) => ({ ...a, category: c.name })))
      : (CATEGORIES.find((c) => c.name === active)?.agents ?? []).map((a) => ({
          ...a,
          category: active,
        }));

  return (
    <section id="use-cases" className="scroll-mt-24 py-24 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Use cases</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl">
              What could your AI agent do?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              A starting point, grouped by the kind of work involved. Filter
              by category, or read on for what happens if nothing here quite
              fits.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-wrap gap-2 lg:mt-12">
            {["All", ...CATEGORIES.map((c) => c.name)].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setActive(name)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                  active === name
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong text-ink-2 hover:border-ink/40 hover:text-ink",
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((agent) => (
                <div
                  key={agent.name}
                  className="flex flex-col gap-2.5 rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-blue/40"
                >
                  {active === "All" && (
                    <span className="font-mono text-[0.6875rem] uppercase tracking-widest text-blue">
                      {agent.category}
                    </span>
                  )}
                  <h3 className="font-display text-lg font-medium text-ink">
                    {agent.name}
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-ink-2">
                    {agent.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 rounded-3xl bg-ink px-8 py-12 text-paper sm:px-12 sm:py-14 lg:mt-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <h3 className="text-balance font-display text-3xl font-medium tracking-tight sm:text-4xl">
                  Don&rsquo;t see the agent you need?
                </h3>
                <p className="mt-5 text-pretty leading-relaxed text-white/70">
                  You don&rsquo;t need to choose from a pre-built list. Every
                  business works differently. Tell us:
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {NOT_LISTED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.9375rem] text-white/70"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-end gap-6 lg:col-span-6">
                <p className="text-pretty leading-relaxed text-white/70">
                  We&rsquo;ll explore whether an AI agent, automation or
                  custom workflow can help.
                </p>
                <div>
                  <Button href="#contact" variant="outline" className="border-white/25 text-paper hover:border-white/40">
                    Tell us what you want to automate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
