import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";

const PROBLEMS = [
  "Copying the same information between two systems, by hand.",
  "Digging through old emails or documents to find one answer.",
  "Writing the same kind of report, from scratch, every week.",
  "Leads or enquiries that sit untouched for days.",
  "Repeating the same research every time a project starts.",
  "Answering the same questions, over and over.",
];

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Sound familiar?</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              What would you automate if you could?
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-16">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem} y={14}>
              <div className="flex gap-4 border-b border-line pb-7">
                <span className="font-mono text-sm text-ink-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-pretty text-lg leading-relaxed text-ink-2">
                  {problem}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-xl text-pretty text-[0.9375rem] leading-relaxed text-ink-3">
            If any of this sounds familiar, there&rsquo;s probably a workflow
            worth automating.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
