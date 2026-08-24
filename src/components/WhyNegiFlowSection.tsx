import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { HeroBackground } from "./HeroBackground";

const DISCIPLINES = [
  "Product thinking",
  "UX",
  "Systems design",
  "AI",
  "Automation",
  "Experimentation",
];

export function WhyNegiFlowSection() {
  return (
    <section
      id="why-negiflow"
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy py-28 text-paper lg:py-36"
    >
      <HeroBackground
        theme="dark"
        className="absolute inset-0 -z-10 h-full w-full"
      />

      <Container className="relative grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="eyebrow text-white/50">Why NegiFlow</span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-balance font-display text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl lg:text-[3.4rem]">
              AI without the unnecessary complexity.
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.12}>
            <p className="text-pretty text-lg leading-relaxed text-white/70">
              A workflow isn&rsquo;t useful just because it works
              technically. It needs to fit how the team already works, have
              clear inputs and outputs, know when a human needs to step in,
              and stay simple enough for someone to maintain.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-7 flex flex-wrap gap-2">
              {DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.05em] text-white/70"
                >
                  {d}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-7 text-pretty font-display text-lg italic leading-snug text-white/90">
              The difference isn&rsquo;t that we know AI. It&rsquo;s that we
              think about how the AI actually fits the way people work.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-6 text-pretty text-sm leading-relaxed text-white/50">
              NegiFlow is a small, independent practice by design, built for
              close collaboration rather than layers of process.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
