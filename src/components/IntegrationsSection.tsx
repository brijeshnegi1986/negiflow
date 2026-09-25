import { Container } from "./ui/Container";
import { Reveal, RevealGroup } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TOOLS, ToolIcon } from "./ui/tool-icons";
import { NodeIcon, type NodeIconId } from "./ui/workflow-icons";

// Generic categories alongside the named tools — for the systems a business
// runs that aren't a household-name product.
const CATEGORIES: { label: string; detail: string; icon: NodeIconId }[] = [
  { label: "Slack", detail: "Team notifications", icon: "slack" },
  { label: "CRM platforms", detail: "Contacts and deals", icon: "database" },
  { label: "APIs & webhooks", detail: "Anything with an API", icon: "bolt" },
  { label: "Your other systems", detail: "Ask us about yours", icon: "layout" },
];

export function IntegrationsSection() {
  return (
    <section id="integrations" aria-labelledby="integrations-title" className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="integrations-title"
            eyebrow="Integrations"
            title="Works with the tools you already use."
            intro={
              <p>
                Connect your existing tools. Automate the work between them. No
                need to replace the software your team already knows.
              </p>
            }
          />
        </div>

        <div className="lg:col-span-8">
          <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" stagger={0.03}>
            {TOOLS.map((tool) => (
              <Reveal key={tool.id} y={8}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3.5 transition-colors duration-200 hover:border-line-strong">
                  <ToolIcon id={tool.id} className="size-5 shrink-0" />
                  <span className="text-sm leading-5 font-medium text-ink">{tool.label}</span>
                </div>
              </Reveal>
            ))}
            {CATEGORIES.map((c) => (
              <Reveal key={c.label} y={8}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-dashed border-line-strong px-4 py-3">
                  <NodeIcon id={c.icon} active className="size-5 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm leading-5 font-medium text-ink">{c.label}</span>
                    <span className="block truncate text-xs text-ink-3">{c.detail}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
          <p className="mt-5 text-xs leading-5 text-ink-3">
            Product names and logos belong to their owners and show tools we can
            connect to, not partnerships or endorsements.
          </p>
        </div>
      </Container>
    </section>
  );
}
