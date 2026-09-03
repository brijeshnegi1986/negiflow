"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useCookieConsent } from "./CookieConsentProvider";
import { Close } from "../ui/icons";
import { cn } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200",
        checked ? "bg-blue" : "bg-line-strong",
      )}
    >
      <span
        className={cn(
          "inline-block size-4.5 translate-x-1 transform rounded-full bg-surface shadow transition-transform duration-200",
          checked && "translate-x-6",
        )}
      />
    </button>
  );
}

export function CookiePreferencesModal() {
  const {
    preferencesOpen,
    closePreferences,
    consent,
    acceptAll,
    rejectOptional,
    savePreferences,
  } = useCookieConsent();

  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const [analyticsEnabled, setAnalyticsEnabled] = useState(consent?.analytics ?? false);

  // Reset the draft toggle to the current decision each time the modal
  // opens, adjusting state during render rather than in an effect (see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes).
  const [wasOpen, setWasOpen] = useState(preferencesOpen);
  if (preferencesOpen !== wasOpen) {
    setWasOpen(preferencesOpen);
    if (preferencesOpen) {
      setAnalyticsEnabled(consent?.analytics ?? false);
    }
  }

  useEffect(() => {
    if (!preferencesOpen) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreferences();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [preferencesOpen, closePreferences]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {preferencesOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
            onClick={closePreferences}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl outline-none"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-7">
              <div>
                <h2 id={titleId} className="font-display text-xl font-bold text-ink sm:text-2xl">
                  Cookie preferences
                </h2>
                <p
                  id={descriptionId}
                  className="mt-1.5 text-pretty text-sm leading-relaxed text-ink-2"
                >
                  You can choose which types of cookies you allow. Essential cookies are always
                  enabled because they are required for NegiFlow to function securely.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={closePreferences}
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors duration-200 hover:bg-paper-alt hover:text-ink"
              >
                <Close className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto px-6 py-6 sm:px-7">
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-paper-alt p-4">
                <div>
                  <h3 className="text-sm font-semibold text-ink">Essential cookies</h3>
                  <p className="mt-1 text-pretty text-sm leading-relaxed text-ink-2">
                    Required for authentication, session management, security, workspace access
                    and other essential application functionality. These cannot be disabled here.
                  </p>
                </div>
                <span className="eyebrow mt-0.5 shrink-0 whitespace-nowrap text-ink-3">
                  Always on
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-2xl border border-line p-4">
                <div>
                  <h3 className="text-sm font-semibold text-ink">Analytics</h3>
                  <p className="mt-1 text-pretty text-sm leading-relaxed text-ink-2">
                    We use Vercel Analytics to understand which pages are useful and improve the
                    site. It doesn&rsquo;t use cookies or store anything in your browser, and it
                    doesn&rsquo;t collect personal information — but we still ask before enabling
                    it.
                  </p>
                </div>
                <Switch
                  checked={analyticsEnabled}
                  onChange={setAnalyticsEnabled}
                  label="Analytics cookies"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-line px-6 py-5 sm:flex-row sm:justify-end sm:px-7">
              <button
                type="button"
                onClick={rejectOptional}
                className="min-h-11 rounded-lg px-5 py-2.5 text-[0.9375rem] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--brand-blue)]"
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="min-h-11 rounded-lg px-5 py-2.5 text-[0.9375rem] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--brand-blue)]"
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ analytics: analyticsEnabled })}
                className="min-h-11 rounded-lg bg-linear-to-r from-blue to-blue-ink px-5 py-2.5 text-[0.9375rem] font-semibold text-on-brand transition-[filter] duration-300 hover:brightness-90"
              >
                Save preferences
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
