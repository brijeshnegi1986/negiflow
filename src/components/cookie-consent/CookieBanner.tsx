"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCookieConsent } from "./CookieConsentProvider";

export function CookieBanner() {
  const { bannerVisible, openPreferences, acceptAll, rejectOptional } = useCookieConsent();

  return (
    <AnimatePresence>
      {bannerVisible && (
        <motion.div
          id="cookie-consent-banner"
          role="region"
          aria-label="Cookie consent"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-4 sm:pb-4"
        >
          {/* Compact on phones, where the full-height card used to sit over
              the hero's call to action for every new visitor. The two
              decisions share a row and "Manage preferences" drops below
              them; from `sm` up the original single row returns. */}
          <div className="mx-auto max-w-page rounded-2xl border border-line bg-surface/95 p-4 shadow-xl backdrop-blur-md sm:p-6">
            <div className="flex flex-col gap-3.5 sm:gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-base font-bold text-ink sm:text-lg">
                  We use cookies
                </h2>
                <p className="mt-1 text-pretty text-sm leading-snug text-ink-2 sm:mt-1.5 sm:leading-relaxed">
                  We use essential cookies to keep NegiFlow secure and working. With your
                  permission, we may use optional cookies to see how our website is used and
                  improve it.
                </p>
              </div>

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="order-2 min-h-11 text-sm font-medium text-ink-2 underline underline-offset-2 transition-colors duration-200 hover:text-ink sm:order-0 sm:min-h-0 sm:no-underline"
                >
                  Manage preferences
                </button>
                {/* `sm:contents` dissolves this wrapper above the phone
                    breakpoint, so both buttons rejoin the parent row. */}
                <div className="order-1 flex gap-2.5 sm:order-0 sm:contents">
                  <button
                    type="button"
                    onClick={rejectOptional}
                    className="min-h-11 flex-1 rounded-lg px-5 py-2.5 text-center text-[0.9375rem] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--action)] sm:flex-none"
                  >
                    Reject optional
                  </button>
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="min-h-11 flex-1 rounded-lg bg-action px-5 py-2.5 text-center text-[0.9375rem] font-semibold text-on-action transition-colors hover:bg-action-hover sm:flex-none"
                  >
                    Accept all
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
