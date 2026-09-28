import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { WorkflowExamplesSection } from "@/components/WorkflowExamplesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { AutomationsSection } from "@/components/AutomationsSection";
import { PricingSection } from "@/components/PricingSection";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { WhySection } from "@/components/WhySection";
import { AudienceSection } from "@/components/AudienceSection";
import { DiscoverySection } from "@/components/DiscoverySection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FAQS } from "@/lib/faq";
import { AUTOMATIONS } from "@/lib/offerings";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { servicePath } from "@/lib/services";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/logo-dark.png`,
        width: 855,
        height: 184,
      },
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
      description:
        "NegiFlow identifies, designs and implements practical AI agents and automated workflows around the way your business actually works.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      name: "AI automation and implementation for businesses",
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: "Business process automation",
      areaServed: { "@type": "Country", name: "Australia" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Automation services",
        itemListElement: AUTOMATIONS.map((a) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: a.name,
            description: a.summary,
            url: `${SITE_URL}${servicePath(a.id)}`,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="skip-link rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-on-brand"
      >
        Skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(structuredData)}
      />
      <Navigation />
      <main id="main">
        <div id="top" />
        <Hero />
        <ProblemSection />
        <AutomationsSection />
        <WorkflowExamplesSection />
        <ProcessSection />
        <PricingSection />
        <IntegrationsSection />
        <WhySection />
        <AudienceSection />
        <DiscoverySection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
