import Link from "next/link";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "AI Solutions",
    links: [
      { label: "AI Sales Agent", href: "/#use-cases" },
      { label: "AI Support Agent", href: "/#use-cases" },
      { label: "AI Research Agent", href: "/#use-cases" },
      { label: "AI Operations", href: "/#use-cases" },
      { label: "AI Document Processing", href: "/#use-cases" },
    ],
  },
  {
    title: "Design Solutions",
    links: [
      { label: "UX & Product Design", href: "/#capabilities" },
      { label: "UI Design", href: "/#capabilities" },
      { label: "Design Systems", href: "/#capabilities" },
      { label: "UX Research", href: "/#capabilities" },
      { label: "Product Strategy", href: "/#capabilities" },
    ],
  },
];

const AUDIENCE = [
  "Founders & Leaders",
  "Product Teams",
  "Operations Teams",
  "Growth Teams",
  "Customer Teams",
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
    <footer className="border-t border-line bg-navy">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:grid-cols-[1.15fr_0.85fr_0.85fr_0.85fr] lg:gap-8">
          <div className="max-w-sm sm:col-span-3 lg:col-span-1">
            <Logomark className="h-10 w-auto sm:h-12" />
            <p className="mt-5 text-pretty font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
              UX, product thinking and AI, combined to design better
              experiences and smarter ways of working.
            </p>
            <div className="mt-6">
              <Button href="/#contact" variant="primary">
                Let&rsquo;s talk
              </Button>
            </div>
          </div>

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
            <span className="eyebrow text-ink-4">Who we help</span>
            <ul className="mt-4 flex flex-col gap-3">
              {AUDIENCE.map((item) => (
                <li key={item} className="text-sm text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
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
