import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { InterestButton } from "./ui/InterestButton";
import { NodeIcon } from "./ui/workflow-icons";
import { Check } from "./ui/icons";
import { PLANS, type Plan } from "@/lib/offerings";
import { cn } from "@/lib/utils";

function CostLegend() {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-[1fr_auto_1fr]">
      <div className="flex gap-4 p-5 sm:p-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-tint text-sm font-bold text-amber-ink">
          1
        </span>
        <div>
          <p className="text-xs font-semibold text-amber-ink">
            One-time implementation
          </p>
          <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-ink">
            NegiFlow designs, configures, integrates and launches the automation.
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="flex items-center justify-center border-y border-line py-2 text-ink-4 sm:border-x sm:border-y-0 sm:px-4 sm:py-0">
        <span className="rotate-90 text-lg sm:rotate-0">→</span>
      </div>
      <div className="flex gap-4 p-5 sm:p-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-tint text-sm font-bold text-blue-ink">
          2
        </span>
        <div>
          <p className="text-xs font-semibold text-blue-ink">
            Monthly subscription
          </p>
          <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-ink">
            NegiFlow keeps the automation running, monitored and maintained.
          </p>
        </div>
      </div>
    </div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border bg-surface",
        plan.featured ? "border-blue shadow-[0_24px_48px_-28px_rgba(26,111,212,0.45)]" : "border-line",
      )}
    >
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 id={`plan-${plan.id}`} className="eyebrow text-ink">
          {plan.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-2">{plan.description}</p>
        <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-xs leading-5 text-ink-2">
          <span className="font-semibold text-ink">Fits: </span>
          {plan.example}
        </p>

        <div className="mt-6 flex items-center gap-2">
          <span className="rounded bg-blue-tint px-1.5 text-xs leading-5 font-semibold text-blue-ink">
            Monthly
          </span>
        </div>
        <p className="mt-2 flex items-baseline gap-1 text-ink">
          <span className="text-4xl font-bold tracking-tight">{plan.monthly}</span>
          <span className="text-sm text-ink-3">/month</span>
        </p>
        <p className="mt-1 text-xs text-ink-3">Service, monitoring, support &amp; optimisation</p>

        <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
          {plan.includes.map((line) => (
            <li key={line} className="flex gap-2.5 text-sm leading-5 text-ink-2">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue" />
              {line}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-dashed border-line-strong bg-paper px-6 py-5 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded bg-amber-tint px-1.5 text-xs leading-5 font-semibold text-amber-ink">
            One-time implementation
          </span>
        </div>
        <p className="mt-2 text-base font-semibold text-ink">{plan.setup}</p>
        <p className="mt-0.5 text-xs text-ink-3">Scoped to your workflow before any work starts</p>

        <InterestButton
          interest={`${plan.name} plan`}
          variant={plan.featured ? "primary" : "secondary"}
          className="mt-5 w-full"
        >
          {plan.cta}
        </InterestButton>
      </div>
    </article>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 border-t border-line bg-paper-alt/50 py-20 lg:py-28">
      <Container>
        <SectionHeading
          id="pricing-title"
          split
          eyebrow="Pricing"
          title="Simple pricing. Practical automation."
          intro={
            <p>
              Every business is different, so implementation is scoped
              separately. Your monthly subscription covers the automation
              service, monitoring, support and ongoing optimisation.
            </p>
          }
        />

        <Reveal delay={0.1} className="mt-12">
          <CostLegend />
        </Reveal>

        <p className="mt-10 text-base leading-relaxed text-ink-2">
          Choose a plan by how many automations you need. Every service above
          runs on one of these plans.
        </p>

        <RevealGroup className="mt-5 grid gap-5 lg:grid-cols-3" stagger={0.08}>
          {PLANS.map((plan) => (
            <Reveal key={plan.id} y={14}>
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-5 text-pretty text-sm leading-6 text-ink-3">
            <strong className="font-semibold text-ink-2">What&rsquo;s a task?</strong>{" "}
            One item your automation handles, like an email sorted, a booking
            confirmed or an invoice processed. If you&rsquo;re getting close to
            your allowance, we&rsquo;ll talk it through with you before anything
            changes.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-paper">
                <NodeIcon id="bulb" active className="size-5" />
              </span>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink">
                <strong className="font-semibold">Need something different?</strong>{" "}
                <span className="text-ink-2">We can build a custom workflow around your business.</span>
              </p>
            </div>
            <InterestButton interest="Custom AI Agent" variant="secondary" className="shrink-0">
              Discuss Your Workflow
            </InterestButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
