import Link from "next/link";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "What we build",
    links: [
      { label: "AI Agents", href: "/#what-we-build" },
      { label: "AI Automation", href: "/#what-we-build" },
      { label: "Intelligent Workflows", href: "/#what-we-build" },
      { label: "Custom AI Tools", href: "/#what-we-build" },
      { label: "AI Integrations", href: "/#technology" },
    ],
  },
  {
    title: "AI agents",
    links: [
      { label: "Research Agents", href: "/#use-cases" },
      { label: "Sales & Lead Agents", href: "/#use-cases" },
      { label: "Customer Support Agents", href: "/#use-cases" },
      { label: "Content & Marketing Agents", href: "/#use-cases" },
      { label: "Document Processing Agents", href: "/#use-cases" },
      { label: "Reporting & Analysis Agents", href: "/#use-cases" },
      { label: "Knowledge Agents", href: "/#use-cases" },
    ],
  },
];

const AUDIENCE = [
  "Startups",
  "Growing Businesses",
  "Small & Medium Business",
  "Product Teams",
  "Operations Teams",
];

const BOTTOM_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", external: true },
  { label: "jeshnegi.com", href: "https://jeshnegi.com", external: true },
  { label: "Privacy", href: "/privacy", external: false },
  { label: "Terms", href: "/terms", external: false },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper-alt">
      <Container className="py-16 lg:py-20">
        <div className="max-w-lg">
          <Logomark />
          <p className="mt-6 text-pretty font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
            AI agents and intelligent workflows built around the way your
            business works.
          </p>
          <div className="mt-8">
            <Button href="/#contact" variant="primary">
              Let&rsquo;s talk
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 lg:mt-20">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <span className="eyebrow text-ink-4">{column.title}</span>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-2 transition-colors duration-200 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <span className="eyebrow text-ink-4">Who we work with</span>
            <ul className="mt-4 flex flex-col gap-3">
              {AUDIENCE.map((item) => (
                <li key={item} className="text-sm text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="text-sm text-ink-4">© {year} NegiFlow</p>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {BOTTOM_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-sm font-medium text-ink-2 transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
