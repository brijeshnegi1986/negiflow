import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { ServiceCard, type Service } from "./ServiceCard";
import {
  IconAgent,
  IconChain,
  IconTools,
  IconWorkflow,
} from "./ui/service-icons";

const SERVICES: Service[] = [
  {
    index: "01",
    title: "AI Agents",
    description:
      "Custom AI agents built around a specific task, role or workflow. They can research, analyse, organise, generate, monitor or assist with defined work, not act as a fully autonomous employee.",
    tags: ["Research", "Support", "Sales", "Content", "Reporting"],
    icon: IconAgent,
  },
  {
    index: "02",
    title: "AI Automation",
    description:
      "Connecting AI with the tools and processes you already use, so information gets extracted, routed and actioned without someone doing it by hand.",
    tags: ["Data extraction", "Report generation", "Request routing"],
    icon: IconWorkflow,
  },
  {
    index: "03",
    title: "Intelligent Workflows",
    description:
      "Multiple steps, tools and agents working together as one system, from a new enquiry landing to the right action happening automatically.",
    example: "New enquiry → AI analysis → qualification → CRM update → team notification",
    icon: IconChain,
  },
  {
    index: "04",
    title: "AI-Powered Business Tools",
    description:
      "Custom internal tools that combine AI, automation and your business workflows: knowledge tools, dashboards, research systems and decision support.",
    tags: ["Knowledge tools", "Dashboards", "Decision support"],
    icon: IconTools,
  },
];

export function WhatWeBuild() {
  return (
    <section id="what-we-build" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">What we build</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              What can we build for your business?
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16">
          {SERVICES.map((service) => (
            <Reveal key={service.title} y={16}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
