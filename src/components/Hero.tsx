import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HeroWorkflow } from "./HeroWorkflow";
import { NodeIcon } from "./ui/workflow-icons";
import { BOOKING_URL } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
      <Container>
        <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />
          AI implementation and automation partner
        </p>

        {/* The headline is the page's one oversized element: Inter at its
            display optical size, tight tracking, set to fill the measure. */}
        <h1
          id="hero-title"
          className="mt-6 max-w-[14ch] text-balance text-[3.25rem] leading-[0.95] font-semibold tracking-[-0.045em] text-ink sm:text-7xl lg:text-[6.75rem]"
        >
          Stop doing work that AI can handle.
        </h1>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl lg:col-span-6">
            NegiFlow designs and implements practical AI agents and automated
            workflows around the way your business actually works.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <Button href="#automations" size="lg">
              Explore Automations
            </Button>
            <Button href={BOOKING_URL} variant="secondary" size="lg">
              Book a Discovery Call
            </Button>
          </div>
        </div>

        {/* The stage: a navy panel that holds the product itself. */}
        <div className="on-dark relative mt-14 overflow-hidden rounded-3xl bg-navy lg:mt-20">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 opacity-40"
            style={{
              maskImage: "radial-gradient(ellipse 60% 70% at 75% 40%, black 10%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 75% 40%, black 10%, transparent 75%)",
            }}
          />
          <div className="relative grid gap-10 p-4 pt-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-balance text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                No AI for the sake of AI.
              </p>
              <p className="mt-4 max-w-sm text-pretty text-lg leading-relaxed text-ink-2">
                Just practical automation that saves your team time, connected
                to the tools you already use.
              </p>
              <ul aria-label="Works with tools such as" className="mt-8 flex items-center gap-2">
                {(
                  [
                    ["gmail", "Gmail"],
                    ["calendar", "Google Calendar"],
                    ["hubspot", "HubSpot"],
                    ["slack", "Slack"],
                  ] as const
                ).map(([id, label]) => (
                  <li
                    key={id}
                    title={label}
                    className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface"
                  >
                    <NodeIcon id={id} active className="size-5" />
                    <span className="sr-only">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 lg:col-span-7 xl:col-span-6 xl:col-start-7">
              <HeroWorkflow />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
