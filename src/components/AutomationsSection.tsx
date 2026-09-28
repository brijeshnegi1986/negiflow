import Link from "next/link";
import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { InterestButton } from "./ui/InterestButton";
import { NodeIcon } from "./ui/workflow-icons";
import { Check } from "./ui/icons";
import { AUTOMATIONS, planName, type Automation } from "@/lib/offerings";
import { servicePath } from "@/lib/services";
import { cn } from "@/lib/utils";

function AutomationCard({ item }: { item: Automation }) {
  const custom = item.id === "custom-ai-agent";
  const detailsHref = servicePath(item.id);
  return (
    <article
      aria-labelledby={`${item.id}-name`}
      className={cn(
        "flex h-full flex-col rounded-2xl border p-6 transition-[border-color,box-shadow] duration-300 sm:p-7",
        custom
          ? "on-dark border-navy-2 bg-navy text-ink"
          : "border-line bg-surface hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)]",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
          <NodeIcon id={item.icon} active className="size-5" />
        </span>
        {custom && (
          <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs font-medium text-ink-2">
            Built around you
          </span>
        )}
      </div>

      <h3 id={`${item.id}-name`} className="mt-5 text-xl font-semibold text-ink">
        {detailsHref ? (
          <Link href={detailsHref} className="rounded underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
            {item.name}
          </Link>
        ) : (
          item.name
        )}
      </h3>
      <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{item.summary}</p>

      {/* No price here on purpose: every automation runs on one of the
          plans, so the pricing section is the only place with numbers. */}
      <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-ink-3">Runs on</p>
          <p className="mt-0.5 text-sm font-semibold text-ink">
            {item.planNote ?? `${planName(item.plan)} plan and above`}
          </p>
        </div>
        <Link
          href="#pricing"
          className="shrink-0 rounded text-sm font-medium text-blue-ink underline decoration-blue/30 underline-offset-4 transition-colors hover:decoration-blue"
        >
          See pricing
        </Link>
      </div>

      {item.suitableFor && (
        <div className="mt-5">
          <p className="text-xs font-semibold text-ink">Suitable for</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {item.suitableFor.map((s) => (
              <li key={s} className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-ink-2">
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 flex-1">
        <p className="text-xs font-semibold text-ink">Includes</p>
        <ul className="mt-3 grid gap-2">
          {item.includes.map((line) => (
            <li key={line} className="flex gap-2.5 text-sm leading-5 text-ink-2">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue" />
              {line}
            </li>
          ))}
        </ul>
      </div>

      {detailsHref && (
        <Link
          href={detailsHref}
          className="mt-6 rounded text-sm font-medium text-blue-ink underline decoration-blue/30 underline-offset-4 transition-colors hover:decoration-blue"
        >
          How the {item.name} works
        </Link>
      )}

      <InterestButton
        interest={item.name}
        variant={custom ? "primary" : "secondary"}
        className="mt-7 w-full"
      >
        {item.cta}
      </InterestButton>
    </article>
  );
}

export function AutomationsSection() {
  return (
    <section id="automations" aria-labelledby="automations-title" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          id="automations-title"
          split
          eyebrow="What we automate"
          title="Choose the work you want to automate."
          intro={
            <p>
              We automate the work between your tools. Pick what you want off
              your plate, and we set it up around your business, connect it,
              test it and keep it running.
            </p>
          }
        />

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5" stagger={0.06}>
          {AUTOMATIONS.map((item) => (
            <Reveal key={item.id} y={14}>
              <AutomationCard item={item} />
            </Reveal>
          ))}
        </RevealGroup>

        <p className="mt-8 text-pretty text-base leading-relaxed text-ink-3">
          Every automation runs on one of three plans. One automation fits
          Starter, and up to three fit Growth. See{" "}
          <Link href="#pricing" className="font-medium text-blue-ink underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
            pricing
          </Link>{" "}
          for what it costs.
        </p>
      </Container>
    </section>
  );
}
