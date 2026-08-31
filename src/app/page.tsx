import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { AutomateSection } from "@/components/AutomateSection";
import { DemoSection } from "@/components/DemoSection";
import { TrustSection } from "@/components/TrustSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="skip-link rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-on-brand"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="top">
        <Hero />
        <ToolsMarquee />
        <SolutionsSection />
        <ProcessSection />
        <AutomateSection />
        <DemoSection />
        <TrustSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
