"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { Button } from "./ui/Button";
import { Close, Menu, ChevronDown, ArrowUpRight } from "./ui/icons";
import { cn } from "@/lib/utils";

type MenuItem = { title: string; description: string; href: string };
type MenuColumn = { heading: string; items: MenuItem[] };
type MegaMenu = {
  id: string;
  label: string;
  columns: MenuColumn[];
  footerEyebrow: string;
  footerTitle: string;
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
        { title: "AI Sales Agent", description: "Qualify leads and automate follow-ups", href: "/#use-cases" },
        { title: "AI Support Agent", description: "Answer, route and escalate customer enquiries", href: "/#use-cases" },
        { title: "AI Research Agent", description: "Research, analyse and summarise information", href: "/#use-cases" },
        { title: "AI Social Media Agent", description: "Research, create and manage social content", href: "/#use-cases" },
      ],
    },
    {
      heading: "AI Workflows",
      items: [
        { title: "AI Operations", description: "Automate repetitive business processes", href: "/#use-cases" },
        { title: "AI Document Processing", description: "Extract, validate and move information", href: "/#use-cases" },
        { title: "AI Reporting & Insights", description: "Turn business data into useful reports", href: "/#use-cases" },
      ],
    },
  ],
  footerEyebrow: "Don't see what you need?",
  footerTitle: "We build custom AI solutions around your workflow.",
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
        { title: "UX & Product Design", description: "Research, flows and product experiences", href: "/#capabilities" },
        { title: "UI Design", description: "Interfaces designed around your users", href: "/#capabilities" },
        { title: "Design Systems", description: "Scalable systems for consistent products", href: "/#capabilities" },
      ],
    },
    {
      heading: "Experience",
      items: [
        { title: "UX Research", description: "Understand users and identify opportunities", href: "/#capabilities" },
        { title: "Product Strategy", description: "Turn problems into clearer product direction", href: "/#capabilities" },
        { title: "Design & AI", description: "Explore how AI can improve digital experiences", href: "/#capabilities" },
      ],
    },
  ],
  footerEyebrow: "Have a digital product?",
  footerTitle: "Let's design a better experience.",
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
        { title: "Founders & Leaders", description: "Too much manual work.", href: "/#who-we-help" },
        { title: "Product Teams", description: "Experiences that need improving.", href: "/#who-we-help" },
        { title: "Operations Teams", description: "Disconnected systems.", href: "/#who-we-help" },
        { title: "Growth Teams", description: "Repetitive, manual growth work.", href: "/#who-we-help" },
        { title: "Customer Teams", description: "Support requests that pile up.", href: "/#who-we-help" },
      ],
    },
    {
      heading: "By business",
      items: [
        { title: "Startups", description: "Small team, big workload.", href: "/#who-we-help" },
        { title: "Growing Businesses", description: "Processes that haven't kept up.", href: "/#who-we-help" },
        { title: "Mid-size Organisations", description: "Systems that don't talk to each other.", href: "/#who-we-help" },
      ],
    },
  ],
  footerEyebrow: "Have a problem worth solving?",
  footerTitle: "Tell us what you're trying to improve.",
  footerCta: "Let's talk",
  footerHref: "/#contact",
};

const MEGA_MENUS: MegaMenu[] = [AI_SOLUTIONS, DESIGN_SOLUTIONS, WHO_WE_HELP];

function MegaMenuPanel({ menu }: { menu: MegaMenu }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 w-screen -translate-x-1/2 border-b border-line bg-navy shadow-2xl"
    >
      <Container className="grid grid-cols-2 gap-10 py-10">
        {menu.columns.map((column) => (
          <div key={column.heading}>
            <span className="eyebrow text-ink-4">{column.heading}</span>
            <div className="mt-3 flex flex-col gap-0.5">
              {column.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group -mx-3 flex items-start justify-between gap-3 rounded-xl px-3 py-3 transition-colors duration-150 hover:bg-ink/[0.06]"
                >
                  <div>
                    <p className="font-medium text-ink transition-colors duration-150 group-hover:text-blue">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm text-ink-3">{item.description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 size-3.5 shrink-0 text-ink-4 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </Container>
      <div className="border-t border-line bg-paper-alt/60">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div>
            <span className="eyebrow text-amber">{menu.footerEyebrow}</span>
            <p className="mt-1.5 text-base text-ink-2">{menu.footerTitle}</p>
          </div>
          <Link
            href={menu.footerHref}
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue"
          >
            {menu.footerCta}
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Container>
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

  const activeMenu = MEGA_MENUS.find((m) => m.id === openMenu);

  return (
    <div
      className="relative hidden lg:block"
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
    >
      <nav className="flex items-center gap-8">
        {MEGA_MENUS.map((menu) => (
          <button
            key={menu.id}
            type="button"
            aria-haspopup="true"
            aria-expanded={openMenu === menu.id}
            onMouseEnter={() => setOpenMenu(menu.id)}
            onClick={() => setOpenMenu((m) => (m === menu.id ? null : menu.id))}
            className={cn(
              "flex items-center gap-1.5 text-[0.9375rem] font-medium transition-colors duration-200",
              openMenu === menu.id ? "text-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            {menu.label}
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform duration-200",
                openMenu === menu.id && "rotate-180",
              )}
            />
          </button>
        ))}
        <Link
          href="/#why-negiflow"
          className="text-[0.9375rem] font-medium text-ink-2 transition-colors duration-200 hover:text-ink"
        >
          About
        </Link>
      </nav>

      <AnimatePresence>{activeMenu && <MegaMenuPanel menu={activeMenu} />}</AnimatePresence>
    </div>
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300",
        scrolled || open
          ? "border-b border-line bg-navy/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-[height] duration-300",
          scrolled ? "h-16" : "h-18",
        )}
      >
        <Link href="/#top" className="shrink-0" onClick={() => setOpen(false)}>
          <Logomark />
        </Link>

        <DesktopNav />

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
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto overflow-x-hidden border-b border-line bg-navy lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {MEGA_MENUS.map((menu) => (
                <MobileAccordionSection key={menu.id} menu={menu} />
              ))}
              <Link
                href="/#why-negiflow"
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-display text-2xl text-ink"
              >
                About
              </Link>
              <div className="pt-6">
                <Button href="/#contact" variant="primary" className="w-full justify-center">
                  Let&rsquo;s talk
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
