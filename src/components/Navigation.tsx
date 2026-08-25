"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { Close, Menu, ChevronDown, ArrowUpRight, GitHub } from "./ui/icons";
import { cn } from "@/lib/utils";

type MenuItem = { title: string; href: string };
type MenuColumn = { heading: string; items: MenuItem[] };
type MegaMenu = {
  id: string;
  label: string;
  columns: MenuColumn[];
  footerCta: string;
  footerHref: string;
};

const AI_SOLUTIONS: MegaMenu = {
  id: "ai-solutions",
  label: "AI Solutions",
  columns: [
    {
      heading: "AI Agents",
      items: [
        { title: "AI Sales Agent", href: "/#use-cases" },
        { title: "AI Support Agent", href: "/#use-cases" },
        { title: "AI Research Agent", href: "/#use-cases" },
        { title: "AI Social Media Agent", href: "/#use-cases" },
      ],
    },
    {
      heading: "AI Workflows",
      items: [
        { title: "AI Operations", href: "/#use-cases" },
        { title: "AI Document Processing", href: "/#use-cases" },
        { title: "AI Reporting & Insights", href: "/#use-cases" },
      ],
    },
  ],
  footerCta: "Explore AI Solutions",
  footerHref: "/#use-cases",
};

const DESIGN_SOLUTIONS: MegaMenu = {
  id: "design-solutions",
  label: "Design Solutions",
  columns: [
    {
      heading: "Product",
      items: [
        { title: "UX & Product Design", href: "/#capabilities" },
        { title: "UI Design", href: "/#capabilities" },
        { title: "Design Systems", href: "/#capabilities" },
      ],
    },
    {
      heading: "Experience",
      items: [
        { title: "UX Research", href: "/#capabilities" },
        { title: "Product Strategy", href: "/#capabilities" },
        { title: "Design & AI", href: "/#capabilities" },
      ],
    },
  ],
  footerCta: "Explore Design Solutions",
  footerHref: "/#capabilities",
};

const WHO_WE_HELP: MegaMenu = {
  id: "who-we-help",
  label: "Who We Help",
  columns: [
    {
      heading: "By team",
      items: [
        { title: "Founders & Leaders", href: "/#who-we-help" },
        { title: "Product Teams", href: "/#who-we-help" },
        { title: "Operations Teams", href: "/#who-we-help" },
        { title: "Growth Teams", href: "/#who-we-help" },
        { title: "Customer Teams", href: "/#who-we-help" },
      ],
    },
    {
      heading: "By business",
      items: [
        { title: "Startups", href: "/#who-we-help" },
        { title: "Growing Businesses", href: "/#who-we-help" },
        { title: "Mid-size Organisations", href: "/#who-we-help" },
      ],
    },
  ],
  footerCta: "Let's talk",
  footerHref: "/#contact",
};

const MEGA_MENUS: MegaMenu[] = [AI_SOLUTIONS, DESIGN_SOLUTIONS, WHO_WE_HELP];

// A compact panel anchored directly under its trigger — fixed width, not a
// full-width section — so it reads as a floating navigation control rather
// than a page section of its own.
function MegaMenuPanel({ menu }: { menu: MegaMenu }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel-elevated absolute top-full left-0 mt-5 w-72 origin-top-left rounded-2xl"
    >
      <div className="flex flex-col gap-4 p-3">
        {menu.columns.map((column) => (
          <div key={column.heading}>
            <span className="eyebrow px-2 text-ink-4">{column.heading}</span>
            <div className="mt-1.5 flex flex-col">
              {column.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-ink-2 transition-colors duration-150 hover:bg-ink/6 hover:text-ink"
                >
                  {item.title}
                  <ArrowUpRight className="size-3.5 shrink-0 text-ink-4 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-3 py-3">
        <Link
          href={menu.footerHref}
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-blue"
        >
          {menu.footerCta}
          <ArrowUpRight className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

function DesktopNav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {MEGA_MENUS.map((menu) => {
        const isOpen = openMenu === menu.id;
        return (
          <div
            key={menu.id}
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu(menu.id);
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={isOpen}
              onClick={() => setOpenMenu((m) => (m === menu.id ? null : menu.id))}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                isOpen ? "text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              {menu.label}
              <ChevronDown className={cn("size-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
            </button>
            <AnimatePresence>{isOpen && <MegaMenuPanel menu={menu} />}</AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

function MobileAccordionSection({ menu }: { menu: MegaMenu }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 font-display text-2xl text-ink"
      >
        {menu.label}
        <ChevronDown className={cn("size-4 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-4 pb-5">
              {menu.columns.map((column) => (
                <div key={column.heading}>
                  <span className="eyebrow text-ink-4">{column.heading}</span>
                  <div className="mt-2 flex flex-col">
                    {column.items.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors duration-150 active:text-blue"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link
                href={menu.footerHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue"
              >
                {menu.footerCta}
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const GITHUB_URL = "https://github.com/jeshnegi";

// `stat` is intentionally left unpassed for now — there's no live GitHub API
// wired up yet, and showing a made-up number would be worse than showing
// none. Pass a real value here once that data source exists.
function GitHubLink({ stat }: { stat?: string }) {
  return (
    <Link
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-ink-2 transition-all duration-200 hover:border-line hover:bg-ink/4 hover:text-ink lg:flex"
    >
      <GitHub className="size-4" />
      GitHub
      {stat && <span className="font-mono text-xs text-ink-4">{stat}</span>}
    </Link>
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
            <GitHubLink />
            <div className="hidden lg:block">
              <Button href="/#contact" variant="primary">
                Let&rsquo;s talk
              </Button>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-full text-ink lg:hidden"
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
              className="max-h-[calc(100vh-6rem)] overflow-y-auto overflow-x-hidden rounded-b-2xl border-t border-line lg:hidden"
            >
              <Container className="flex flex-col gap-1 py-4">
                {MEGA_MENUS.map((menu) => (
                  <MobileAccordionSection key={menu.id} menu={menu} />
                ))}
                <div className="flex flex-col gap-3 pt-6 pb-2">
                  <Button href="/#contact" variant="primary" className="w-full justify-center">
                    Let&rsquo;s talk
                  </Button>
                  <Link
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2 text-sm font-medium text-ink-2"
                  >
                    <GitHub className="size-4" />
                    GitHub
                  </Link>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
