"use client";

import { Moon, Sun } from "./ui/icons";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Switches between light and dark mode. Both icons are always rendered and
 *  CSS shows the right one for the current theme, so the button is correct
 *  on first paint with no hydration mismatch. */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className={cn(
        "flex size-10 items-center justify-center rounded-lg text-ink-2 transition-colors hover:bg-paper-alt hover:text-ink",
        className,
      )}
    >
      <Sun className="theme-dark-only size-5" />
      <Moon className="theme-light-only size-5" />
    </button>
  );
}
