import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { SolutionsSection } from "@/components/SolutionsSection";
import { AutomationTiersSection } from "@/components/AutomationTiersSection";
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
        {/* Hero is position:sticky, so this wrapper — solid, rounded at the
            top, with its own shadow — scrolls up and visually covers it,
            reading as one card stacking over another rather than a plain
            scroll. */}
        <div className="relative z-10 overflow-hidden rounded-t-[2.5rem] bg-paper shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.35)]">
          <ToolsMarquee />
          <SolutionsSection />
          <AutomationTiersSection />
          <ProcessSection />
          <AutomateSection />
          <DemoSection />
          <TrustSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
