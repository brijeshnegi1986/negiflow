import Link from "next/link";
import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { NodeIcon } from "./ui/workflow-icons";
import { ArrowRight } from "./ui/icons";
import { AUTOMATIONS, planName, type Automation } from "@/lib/offerings";
import { SERVICES, servicePath, serviceInfo } from "@/lib/services";
import { cn } from "@/lib/utils";

// The homepage only introduces each automation - name, one line, plan -
// and links to its own page for the detail (what's included, how it works,
// FAQs). The custom-build agents and bots get one compact row below.
const CUSTOM_BUILDS = SERVICES.filter((s) => s.automationId === undefined);

function AutomationCard({ item }: { item: Automation }) {
  const custom = item.id === "custom-ai-agent";
  const href = servicePath(item.id) ?? "/services";
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col rounded-2xl border p-6 transition-[border-color,box-shadow] duration-300 sm:p-7",
        custom
          ? "on-dark border-navy-2 bg-navy text-ink"
          : "border-line bg-surface hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)]",
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
        <NodeIcon id={item.icon} active className="size-5" />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-ink">{item.name}</h3>
      <p className="mt-2 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{item.summary}</p>
      <p className="mt-6 flex items-center justify-between gap-3 text-sm">
        <span className="text-ink-3">{custom ? "Growth or Scale plan" : `${planName(item.plan)} plan and above`}</span>
        <span className="inline-flex items-center gap-1 font-medium text-action-ink">
          Learn more
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </p>
    </Link>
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
              Pick what you want off your plate. We set it up around your
              business, connect it to your tools and keep it running.
            </p>
          }
        />

        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5" stagger={0.06}>
          {AUTOMATIONS.map((item) => (
            <Reveal key={item.id} y={14}>
              <AutomationCard item={item} />
            </Reveal>
          ))}
        </RevealGroup>

        <div className="mt-10 border-t border-line pt-8">
          <p className="text-base font-semibold text-ink">We also build AI agents and chatbots</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CUSTOM_BUILDS.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  {serviceInfo(s).name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-3">
            Custom builds are quoted after a discovery call.{" "}
            <Link href="/services" className="font-medium text-action-ink underline decoration-action/30 underline-offset-4 hover:decoration-action">
              See all solutions
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
