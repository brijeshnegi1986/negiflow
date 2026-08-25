import type { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Container } from "./ui/Container";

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
        className="skip-link rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-ink"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="legal-content" className="pt-36 pb-24 lg:pt-40 lg:pb-32">
        <Container>
          <div className="mx-auto max-w-2xl">
            <span className="eyebrow text-blue">{eyebrow}</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-ink-4">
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
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-4 text-pretty leading-relaxed text-ink-2">
        {children}
      </div>
    </section>
  );
}
