import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { ServiceArchitecture } from "@/components/ServiceArchitecture";
import { WhoWeHelp } from "@/components/WhoWeHelp";
import { WorkflowShowcase } from "@/components/WorkflowShowcase";
import { WhyNegiFlowSection } from "@/components/WhyNegiFlowSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="skip-link rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-ink"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="top">
        <Hero />
        <ToolsMarquee />
        <ServiceArchitecture />
        <WhoWeHelp />
        <WorkflowShowcase />
        <WhyNegiFlowSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
