import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { HeroFlowMotif } from "./HeroFlowMotif";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Dotted canvas texture — reads as the workflow-builder surface the
          diagram is sitting on top of. Masked (not just faded via opacity)
          so it's fully transparent behind the copy and only fades in
          toward the diagram — the copy needs to stay fully legible, the
          canvas texture is a supporting detail for the diagram, not
          something competing with the text. Two variants: the desktop one
          fades left→right to match the two-column layout; the mobile one
          fades top→bottom, since copy sits above the diagram there instead
          of beside it. Kept deliberately light (see the low dot opacity)
          per "keep the opacity light behind the workflow" — a hint of a
          canvas, not a busy grid. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 hidden lg:block"
        style={{
          backgroundImage: "radial-gradient(circle, var(--line-strong) 1.4px, transparent 1.4px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to right, transparent 0%, transparent 44%, black 74%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, transparent 44%, black 74%, black 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 lg:hidden"
        style={{
          backgroundImage: "radial-gradient(circle, var(--line-strong) 1.4px, transparent 1.4px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, transparent 0%, transparent 36%, black 64%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 36%, black 64%, black 100%)",
        }}
      />
      {/* atmospheric glow — restrained, blue-dominant per the site's colour
          roles, amber only as a faint, distant secondary accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-144 w-xl rounded-full bg-blue/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-5%] -z-10 h-80 w-80 rounded-full bg-amber/5 blur-[100px]"
      />
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="eyebrow text-ink-3">Design &amp; AI practice</span>
            </div>
          </Reveal>

          <h1 className="font-display text-[3rem] leading-[0.98] font-extrabold tracking-tight text-balance sm:text-[4rem] lg:text-[4.55rem]">
            <Reveal as="span" className="block" delay={0.05}>
              Next-generation
            </Reveal>
            <Reveal as="span" className="block" delay={0.14}>
              digital experiences,
            </Reveal>
            <Reveal as="span" className="block" delay={0.23}>
              designed and built with{" "}
              <em className="font-display italic text-blue">AI</em>.
            </Reveal>
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-5 font-display text-xl text-ink-2 sm:text-2xl">
              UX, product thinking and AI, working together.
            </p>
          </Reveal>

          <Reveal delay={0.38}>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-ink-2">
              NegiFlow combines UX, product design and AI automation to help
              businesses create better digital products and smarter ways of
              working.
            </p>
          </Reveal>

          <Reveal delay={0.46}>
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-5">
              <Button href="#capabilities" variant="primary">
                Explore what we build
              </Button>
              <Button href="#contact" variant="outline">
                Talk to NegiFlow
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.2} y={16}>
            <HeroFlowMotif />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
