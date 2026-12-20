import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { BOOKING_URL } from "@/lib/site";
import { CUSTOM_AGENTS_PATH } from "@/lib/routes";

/** The way out for anyone whose work isn't in the catalogue. */
export function CustomAutomationBand() {
  return (
    <section aria-labelledby="custom-band-title" className="border-t border-line py-16 lg:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-action-ink">Custom AI agents</p>
          <h2
            id="custom-band-title"
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
          >
            Need something that isn&rsquo;t listed?
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
            We also design and build custom AI agents and workflows. We start by finding where AI would help in your
            business, then build around the tools you already use.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button href={CUSTOM_AGENTS_PATH} size="lg" icon={false}>
            See custom AI agents
          </Button>
          <Button href={BOOKING_URL} variant="secondary" size="lg" icon={false}>
            Book a free automation check
          </Button>
        </div>
      </Container>
    </section>
  );
}
