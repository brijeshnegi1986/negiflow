import Link from "next/link";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { Check } from "./ui/icons";
import { productBySlug, productPath } from "@/lib/catalogue";
import type { CaseStudy } from "@/lib/case-studies";

/** A real project, told plainly: the situation before, and what we built. */
export function CaseStudySection({ study }: { study: CaseStudy }) {
  const solutions = study.solutions.map((slug) => productBySlug(slug)).filter((p) => p !== undefined);

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-title"
      className="scroll-mt-24 border-t border-line py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          id="case-study-title"
          eyebrow="Case study"
          title={study.title}
          intro={
            <p>
              <span className="font-semibold text-ink">{study.client}.</span> {study.statusNote}
            </p>
          }
          split
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="text-xs font-semibold text-ink-3">Before</p>
            <ul className="mt-4 grid gap-4">
              {study.before.map((line) => (
                <li key={line} className="border-t border-line pt-4 text-pretty leading-relaxed text-ink-2">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold text-ink-3">What we built</p>
              <span className="inline-flex items-center rounded-full border border-dashed border-line-strong px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-ink-3">
                {study.status}
              </span>
            </div>
            <ul className="mt-4 grid gap-3">
              {study.building.map((line) => (
                <li key={line} className="flex gap-3 text-pretty leading-relaxed text-ink-2">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-action" />
                  {line}
                </li>
              ))}
            </ul>
            {solutions.length > 0 && (
              <p className="mt-6 border-t border-line pt-4 text-sm text-ink-3">
                Built with{" "}
                {solutions.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && " and "}
                    <Link href={productPath(p)} className="text-ink underline decoration-action underline-offset-4">
                      {p.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
