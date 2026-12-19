"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { Close, Menu } from "./ui/icons";
import { ThemeToggle } from "./ThemeToggle";
import { MegaMenu } from "./MegaMenu";
import { APP_LOGIN_URL, BOOKING_URL, NAV_LINKS } from "@/lib/site";
import { SOCIAL_POST_PRODUCT } from "@/lib/self-serve";
import { CUSTOM_AGENTS_PATH, SOLUTIONS_PATH } from "@/lib/routes";
import { SignUpButton } from "./SignUpButton";
import type { MenuCategory } from "@/lib/nav-menu";
import { cn } from "@/lib/utils";

const PRODUCT = SOCIAL_POST_PRODUCT;

export function NavigationBar({ menu }: { menu: MenuCategory[] }) {
  const mobileLinks = [
    ...menu.filter((c) => c.id !== "industries").map((c) => ({ label: c.label, href: c.href })),
    { label: "Custom AI agents", href: CUSTOM_AGENTS_PATH },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "header-glass fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-line" : "border-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between lg:h-18">
        <div className="flex items-center gap-x-10">
          <Link href="/#top" className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
            <Logomark preload variant="auto" className="h-7 w-auto sm:h-8" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) =>
              link.href === SOLUTIONS_PATH ? (
                <MegaMenu key={link.label} label={link.label} menu={menu} />
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors duration-200 hover:bg-paper-alt hover:text-ink"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Existing customers had no way back in from a desktop header:
              the log-in link only appeared in the mobile menu and footer. */}
          <a
            href={APP_LOGIN_URL}
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors duration-200 hover:bg-paper-alt hover:text-ink lg:inline-flex"
          >
            Log in
          </a>
          <Button href={BOOKING_URL} size="sm" className="hidden sm:inline-flex" icon={false}>
            Free automation check
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-paper-alt lg:hidden"
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-surface lg:hidden"
          >
            <Container className="flex flex-col py-4">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <div key={link.label} className="border-b border-line">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-4 text-xl font-semibold text-ink"
                    >
                      {link.label}
                    </Link>
                    {link.href === SOLUTIONS_PATH && (
                      <ul className="-mt-1 flex flex-col pb-4">
                        {mobileLinks.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="block py-1.5 text-base text-ink-2 hover:text-ink"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </nav>
              <div className="flex flex-col gap-3 pt-6 pb-4" onClick={() => setOpen(false)}>
                <Button href={BOOKING_URL} size="lg" className="w-full" icon={false}>
                  Book a free automation check
                </Button>
                <SignUpButton
                  href={PRODUCT.signUpUrl}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  icon={false}
                >
                  Try Automated Social Post
                </SignUpButton>
                <Button href={APP_LOGIN_URL} variant="tertiary" className="w-full">
                  Log in
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
