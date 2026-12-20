"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "./ui/Container";
import { NodeIcon } from "./ui/workflow-icons";
import { ArrowRight, ChevronDown } from "./ui/icons";
import type { MenuCategory } from "@/lib/nav-menu";
import { CUSTOM_AGENTS_PATH, SOLUTIONS_PATH } from "@/lib/routes";
import { cn } from "@/lib/utils";

/** The Solutions mega menu: categories on the left, the selected
 * category's products as cards on the right. A disclosure button, so it
 * opens on click or keyboard and closes on Escape, an outside click, focus
 * leaving it, or following a link. Hovering or focusing a category shows
 * its products; clicking it opens the category page. */
export function MegaMenu({ label, menu }: { label: string; menu: MenuCategory[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(menu[0]?.id);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const active = menu.find((c) => c.id === activeId) ?? menu[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    // Not positioned, so the panel anchors to the fixed header and spans it.
    <div
      ref={ref}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-paper-alt hover:text-ink",
          open ? "bg-paper-alt text-ink" : "text-ink-2",
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && active && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-y border-line bg-surface shadow-[0_32px_64px_-32px_var(--shadow-deep)]"
        >
          <Container className="grid grid-cols-12 gap-8 py-8">
            <nav aria-label="Solution groups" className="col-span-3 flex flex-col">
              <p className="eyebrow px-3 text-ink-3">Browse</p>
              <ul className="mt-3 flex flex-col gap-0.5">
                {menu.map((c) => {
                  const selected = c.id === active.id;
                  return (
                    <li key={c.id}>
                      <Link
                        href={c.href}
                        onClick={close}
                        onMouseEnter={() => setActiveId(c.id)}
                        onFocus={() => setActiveId(c.id)}
                        aria-current={selected ? "true" : undefined}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                          selected ? "bg-paper-alt text-ink" : "text-ink-2 hover:text-ink",
                        )}
                      >
                        {c.label}
                        <ArrowRight
                          aria-hidden="true"
                          className={cn("size-4 shrink-0 transition-opacity", selected ? "opacity-100" : "opacity-0")}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 flex flex-col gap-0.5 border-t border-line pt-4">
                <Link
                  href={SOLUTIONS_PATH}
                  onClick={close}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-action-ink transition-colors hover:bg-paper-alt"
                >
                  See all solutions
                </Link>
                <Link
                  href={CUSTOM_AGENTS_PATH}
                  onClick={close}
                  className="rounded-lg px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-paper-alt hover:text-ink"
                >
                  Custom AI agents
                </Link>
              </div>
            </nav>

            <div className="col-span-9 border-l border-line pl-8">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="text-lg font-semibold text-ink">{active.label}</p>
                  <p className="mt-1 max-w-xl text-pretty text-sm text-ink-3">{active.description}</p>
                </div>
                <Link
                  href={active.href}
                  onClick={close}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-action-ink"
                >
                  See all in {active.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              {active.groups.map((group) => (
                <div key={group.label ?? active.id} className="mt-5">
                  {group.label && <p className="mb-2 text-xs font-semibold text-ink-3">{group.label}</p>}
                  <ul className="grid grid-cols-3 gap-2">
                    {group.products.map((p) => (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          onClick={close}
                          className="group flex h-full gap-3 rounded-xl border border-line bg-paper p-3 transition-colors hover:border-line-strong hover:bg-paper-alt"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface">
                            <NodeIcon id={p.icon} active className="size-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2">
                              <span className="text-sm font-medium text-ink">{p.name}</span>
                              {p.available && (
                                <span className="rounded-full bg-green-tint px-1.5 text-xs leading-5 font-medium text-green-ink">
                                  Available
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-3">{p.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </div>
      )}
    </div>
  );
}
