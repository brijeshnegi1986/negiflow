import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const AUDIENCES = [
  {
    title: "Startups",
    description: "Automate operational work without adding unnecessary overhead.",
  },
  {
    title: "Growing Businesses",
    description: "Remove repetitive bottlenecks as your business scales.",
  },
  {
    title: "Established Businesses",
    description: "Modernise manual processes without replacing everything you already use.",
  },
  {
    title: "Non-Technical Teams",
    description: "Get practical automation without needing an internal AI team.",
  },
];

export function AudienceSection() {
  return (
    <section id="who-its-for" aria-labelledby="audience-title" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          id="audience-title"
          split
          eyebrow="Who it's for"
          title="Built for businesses with work worth automating."
        />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" stagger={0.07}>
          {AUDIENCES.map((a) => (
            <Reveal key={a.title} y={12}>
              <article className="h-full border-t-2 border-ink pt-5">
                <h3 className="text-lg font-semibold text-ink">{a.title}</h3>
                <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{a.description}</p>
              </article>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
