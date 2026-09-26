import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Container } from "./ui/Container";

/**
 * Metadata for a legal page. Metadata merges shallowly, so a page that sets
 * openGraph loses the root opengraph-image and would otherwise inherit the
 * homepage's twitter title — both are restated here.
 */
export function legalPageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} — NegiFlow`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "NegiFlow" };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "NegiFlow",
      type: "website",
      locale: "en_AU",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export function LegalPageShell({
  eyebrow,
  title,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <>
      <a
        href="#legal-content"
        className="skip-link rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-on-brand"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="legal-content" className="pt-36 pb-24 lg:pt-40 lg:pb-32">
        <Container>
          <div className="mx-auto max-w-2xl">
            <span className="eyebrow text-blue">{eyebrow}</span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-ink-3">
              Last updated: {lastUpdated}
            </p>

            <div className="prose-legal mt-12 flex flex-col gap-10">
              {children}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-4 text-pretty leading-relaxed text-ink-2">
        {children}
      </div>
    </section>
  );
}
