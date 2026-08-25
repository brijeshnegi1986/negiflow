import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";

const AUDIENCES = [
  { title: "Founders & Leaders", problem: "Too much manual work slowing the business down." },
  { title: "Product Teams", problem: "Digital experiences that create friction." },
  { title: "Operations Teams", problem: "Disconnected systems and repetitive processes." },
  { title: "Growth Teams", problem: "Manual work slowing acquisition and engagement." },
  { title: "Customer Teams", problem: "Support requests piling up faster than teams can handle." },
];

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Who we help</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              The problem usually comes before the solution.
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8">
          {AUDIENCES.map((audience) => (
            <Reveal key={audience.title} y={14}>
              <div className="border-t-2 border-line-strong pt-4">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {audience.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-3">{audience.problem}</p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
