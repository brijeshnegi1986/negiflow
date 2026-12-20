"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Makes in-page links (/#how-it-works, #discovery-form, ...) land on their
 * section every time.
 *
 * - A link to a section of the page you're already on scrolls straight to
 *   it. Left to the router, it updated the address bar without moving.
 * - Arriving from another page with a #hash scrolls again once the page has
 *   settled, so images and fonts loading above the section can't push it
 *   out of place.
 *
 * Sections carry their own scroll-mt-* offset for the fixed header. */

function scrollToHash(hash: string, smooth: boolean) {
  let id: string;
  try {
    id = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    // A malformed escape such as "#%E0": leave it to the browser.
    return false;
  }
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: smooth && !reduce ? "smooth" : "instant", block: "start" });
  return true;
}

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      if (!scrollToHash(url.hash, true)) return;
      e.preventDefault();
      if (url.hash !== window.location.hash) window.history.pushState(null, "", url.hash);
    }
    // Capture phase, so this runs before the router's own link handler.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timers = [0, 150, 600].map((ms) => window.setTimeout(() => scrollToHash(hash, false), ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [pathname]);

  return null;
}
