import Link from "next/link";
import Image from "next/image";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { CookiePreferencesTrigger } from "./cookie-consent/CookiePreferencesTrigger";
import { APP_LOGIN_URL, AUTHOR, BOOKING_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { ABOUT_PATH, GUIDES_PATH, PRIVACY_PATH, SOCIAL_POST_PATH, TERMS_PATH } from "@/lib/routes";
import {
  CATEGORIES,
  CUSTOM_AGENTS_PATH,
  INDUSTRIES,
  INDUSTRIES_PATH,
  SOLUTIONS_PATH,
  categoryPath,
  industryPath,
} from "@/lib/catalogue";

const COMPANY = [
  { label: "Automated Social Post", href: SOCIAL_POST_PATH },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: ABOUT_PATH },
  { label: "Guides", href: GUIDES_PATH },
  { label: "Contact", href: "/#discovery" },
];

const linkClass = "rounded text-sm text-ink-2 transition-colors hover:text-ink";
const allLinkClass = "rounded text-sm font-medium text-ink transition-colors hover:text-action-ink";

const LEGAL = [
  { label: "Privacy", href: PRIVACY_PATH },
  { label: "Terms", href: TERMS_PATH },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ink">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <Logomark variant="auto" className="h-8 w-auto" />
            <p className="mt-5 max-w-sm text-pretty text-lg font-semibold leading-snug">
              Practical AI automation, built and run for you.
            </p>
            <div className="mt-6">
              <Button href={BOOKING_URL} size="md" icon={false}>
                Book a free automation check
              </Button>
            </div>
          </div>

          <nav aria-label="Solutions" className="md:col-span-3 lg:col-span-2">
            <p className="eyebrow text-ink-3">Solutions</p>
            <ul className="mt-4 flex flex-col gap-3">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={categoryPath(c.id)} className={linkClass}>
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={CUSTOM_AGENTS_PATH} className={linkClass}>
                  Custom AI agents
                </Link>
              </li>
              <li>
                <Link href={SOLUTIONS_PATH} className={allLinkClass}>
                  All solutions
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Industries" className="md:col-span-3 lg:col-span-2">
            <p className="eyebrow text-ink-3">Industries</p>
            <ul className="mt-4 flex flex-col gap-3">
              {INDUSTRIES.map((i) => (
                <li key={i.slug}>
                  <Link href={industryPath(i)} className={linkClass}>
                    {i.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={INDUSTRIES_PATH} className={allLinkClass}>
                  All industries
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-3 lg:col-span-2">
            <p className="eyebrow text-ink-3">NegiFlow</p>
            <ul className="mt-4 flex flex-col gap-3">
              {COMPANY.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 lg:col-span-2">
            <p className="eyebrow text-ink-3">Get in touch</p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rounded text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  Log in
                </a>
              </li>
              {SOCIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={AUTHOR.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {AUTHOR.domain}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-3">© {year} NegiFlow</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded text-sm text-ink-2 transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <CookiePreferencesTrigger />
          </nav>
        </div>
      </Container>

      {/* The lockup at full width, closing the page. Hidden from assistive
          technology: the footer has already named the company twice, so
          this is a flourish rather than something to read again. It is
          clipped by the footer's edge and fades into it, so it reads as
          part of the page rather than a banner sitting on top of one. */}
      <div aria-hidden="true" className="relative mt-4 overflow-hidden">
        {(["on-dark", "on-light"] as const).map((cut) => (
          <Image
            key={cut}
            src={`/brand/logo-${cut}.svg`}
            alt=""
            width={898}
            height={175}
            unoptimized
            className={`${cut === "on-dark" ? "theme-dark-only" : "theme-light-only"} w-full translate-y-[12%] scale-[1.04] opacity-[0.14] select-none mask-[linear-gradient(to_bottom,black_55%,transparent)]`}
          />
        ))}
      </div>
    </footer>
  );
}
