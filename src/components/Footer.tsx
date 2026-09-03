import Link from "next/link";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { CookiePreferencesTrigger } from "./cookie-consent/CookiePreferencesTrigger";

const SOLUTIONS = ["Marketing", "Operations", "Sales"];

const COMPANY_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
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
    <footer className="on-dark border-t border-line bg-navy">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:grid-cols-[1.3fr_0.85fr_0.85fr] lg:gap-8">
          <div className="max-w-sm sm:col-span-3 lg:col-span-1">
            <Logomark variant="light" className="h-10 w-auto sm:h-12" />
            <p className="mt-5 text-pretty font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
              AI workflows built around your business.
            </p>
            <div className="mt-6">
              <Button href="/#contact" variant="primary">
                Let&rsquo;s automate
              </Button>
            </div>
          </div>

          <div>
            <span className="eyebrow text-ink-3">Solutions</span>
            <ul className="mt-4 flex flex-col gap-3">
              {SOLUTIONS.map((item) => (
                <li key={item}>
                  <Link
                    href="/#solutions"
                    className="text-sm text-ink-2 transition-colors duration-200 hover:text-ink"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow text-ink-3">Company</span>
            <ul className="mt-4 flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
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
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p className="text-sm text-ink-3">© {year} NegiFlow</p>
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
            <CookiePreferencesTrigger />
          </nav>
        </div>
      </Container>
    </footer>
  );
}
