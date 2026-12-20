import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SOLUTIONS_PATH } from "@/lib/routes";

// Next adds the 404 status and a noindex tag on its own.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <section aria-labelledby="not-found-title" className="pt-32 pb-24 sm:pt-40 sm:pb-32">
        <Container>
          <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
            Page not found
          </p>
          <h1
            id="not-found-title"
            className="mt-5 max-w-3xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
          >
            There&rsquo;s nothing at this address.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-2">
            The page may have moved, or there&rsquo;s a typo in the link. Try the homepage, or have a look at
            what NegiFlow builds.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Go to the homepage
            </Button>
            <Button href={SOLUTIONS_PATH} variant="secondary" size="lg">
              Browse solutions
            </Button>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
