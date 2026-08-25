import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { EcosystemVisual } from "./EcosystemVisual";

const TOOL_CATEGORIES = [
  {
    name: "AI Models",
    items: ["Claude", "OpenAI (GPT)", "Gemini", "Open-source models"],
  },
  {
    name: "Automation & Workflow",
    items: ["n8n", "Make", "Zapier"],
  },
  {
    name: "AI Development & Agent Frameworks",
    items: ["Claude API", "OpenAI API", "Google AI APIs"],
  },
  {
    name: "Business & Data Tools",
    items: [
      "Google Workspace",
      "Microsoft 365",
      "Slack",
      "Notion",
      "Airtable",
      "CRM systems",
      "Databases",
      "Custom APIs",
    ],
  },
];

const STACK_EXAMPLES = [
  "Email + CRM + AI + Slack",
  "Forms + AI + Database + Notifications",
  "Documents + AI + Internal Systems",
  "Research sources + AI agent + Reports",
];

export function TechnologySection() {
  return (
    <section id="technology" className="scroll-mt-24 bg-paper-alt py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-blue">Technology</span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              The right tools for the workflow.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-2">
              There&rsquo;s no single AI platform that solves every problem.
              NegiFlow combines different AI models, automation platforms,
              APIs and business tools depending on what the workflow
              requires.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal y={16}>
              <EcosystemVisual />
              <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-widest text-ink-3">
                <span>Your business tools</span>
                <span aria-hidden="true" className="text-ink-4">→</span>
                <span>AI + automation</span>
                <span aria-hidden="true" className="text-ink-4">→</span>
                <span>Actions &amp; outcomes</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {TOOL_CATEGORIES.map((category, i) => (
                <Reveal key={category.name} delay={i * 0.05} y={12}>
                  <span className="eyebrow text-ink-4">{category.name}</span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line-strong bg-surface px-3 py-1 text-xs text-ink-2"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24}>
              <p className="mt-8 text-pretty font-display text-xl italic leading-snug text-ink">
                We choose the technology based on the problem, not the other
                way around.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-line bg-surface p-8 lg:mt-20 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Built around your stack.
                </h3>
                <p className="mt-4 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
                  Your business may already use the tools a workflow needs.
                  The goal isn&rsquo;t a new system to learn, it&rsquo;s a
                  better flow between the systems you already have.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STACK_EXAMPLES.map((example) => (
                    <div
                      key={example}
                      className="rounded-lg border border-line bg-paper-alt px-3.5 py-3"
                    >
                      <p className="break-words font-mono text-[0.8125rem] leading-relaxed text-ink-2">
                        {example}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
