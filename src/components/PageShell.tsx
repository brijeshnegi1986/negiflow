import type { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { jsonLd } from "@/lib/seo";

/** The chrome every page shares: skip link, optional JSON-LD, header, the
 *  main landmark and footer. A component rather than a layout so each page
 *  keeps its own structured data and main styling. */
export function PageShell({
  children,
  structuredData,
  mainId = "main",
  mainClassName,
}: {
  children: ReactNode;
  structuredData?: unknown;
  mainId?: string;
  mainClassName?: string;
}) {
  return (
    <>
      <a
        href={`#${mainId}`}
        className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action"
      >
        Skip to content
      </a>
      {structuredData !== undefined && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      )}
      <Navigation />
      <main id={mainId} className={mainClassName}>
        {children}
      </main>
      <Footer />
    </>
  );
}
