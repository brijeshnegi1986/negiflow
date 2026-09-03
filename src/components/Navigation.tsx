"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { Close, Menu } from "./ui/icons";
import { cn } from "@/lib/utils";

const DEMO_URL = "https://app.negiflow.com/get-started";
const LOGIN_URL = "https://app.negiflow.com/login";

const NAV_LINKS = [
  { label: "Solutions", href: "/#solutions" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

function DesktopNav() {
  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="px-3.5 py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors duration-200 hover:text-ink"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function Navigation() {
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
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={cn(
          "header-glass relative mx-auto max-w-page rounded-2xl border border-line transition-shadow duration-300",
          (scrolled || open) && "shadow-xl",
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between transition-[height] duration-300",
            scrolled ? "h-15" : "h-17",
          )}
        >
          <div className="flex items-center gap-x-6 lg:gap-x-8">
            <Link href="/#top" className="shrink-0" onClick={() => setOpen(false)}>
              <Logomark />
            </Link>
            <DesktopNav />
          </div>

          <div className="flex items-center gap-x-2 lg:gap-x-3">
            <div className="hidden items-center gap-x-3 lg:flex">
              <Button href={LOGIN_URL} variant="outline" target="_blank">
                Log in
              </Button>
              <Button href={DEMO_URL} variant="primary" target="_blank">
                Get started
              </Button>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
            >
              {open ? <Close className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[calc(100vh-6rem)] overflow-y-auto overflow-x-hidden rounded-b-2xl border-t border-line bg-surface lg:hidden"
            >
              <Container className="flex flex-col gap-1 py-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-line py-4 font-display text-2xl text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 pt-6 pb-2">
                  <Button href={LOGIN_URL} variant="outline" className="w-full justify-center" target="_blank">
                    Log in
                  </Button>
                  <Button href={DEMO_URL} variant="primary" className="w-full justify-center" target="_blank">
                    Get started
                  </Button>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
