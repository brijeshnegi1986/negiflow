import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { WhatWeBuild } from "@/components/WhatWeBuild";
import { AgentGrid } from "@/components/AgentGrid";
import { ProcessSection } from "@/components/ProcessSection";
import { TechnologySection } from "@/components/TechnologySection";
import { WorkSection } from "@/components/WorkSection";
import { WhyNegiFlowSection } from "@/components/WhyNegiFlowSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="skip-link rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="top">
        <Hero />
        <ProblemSection />
        <WhatWeBuild />
        <AgentGrid />
        <ProcessSection />
        <TechnologySection />
        <WorkSection />
        <WhyNegiFlowSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
