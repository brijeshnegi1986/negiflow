"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  COOKIE_CONSENT_VERSION,
  type CookieConsent,
  isConsentCurrent,
  readStoredConsent,
  writeStoredConsent,
} from "@/lib/cookieConsent";

type OptionalCategory = "analytics" | "functional" | "marketing";

type CookieConsentContextValue = {
  /** null = no current, valid decision on record yet. */
  consent: CookieConsent | null;
  bannerVisible: boolean;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (categories: Partial<Record<OptionalCategory, boolean>>) => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  // Starts identical to the server-rendered default (no decision yet) so
  // hydration never has to reconcile a mismatched subtree. The real cookie
  // value is read after mount; CookieConsentScript handles the pre-paint
  // visual correction so returning visitors don't see the banner flash.
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    // Reads document.cookie, an external source unavailable during SSR, to
    // sync the one-time initial state after mount — see CookieConsentScript
    // for the pre-paint visual correction that keeps this invisible.
    // An outdated version is treated as no decision — we don't carry
    // forward consent for a model that may have materially changed.
    if (isConsentCurrent(stored)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(stored);
    }
  }, []);

  const persist = useCallback((next: CookieConsent) => {
    writeStoredConsent(next);
    setConsent(next);
    setPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    persist({
      necessary: true,
      analytics: true,
      functional: true,
      marketing: true,
      version: COOKIE_CONSENT_VERSION,
    });
  }, [persist]);

  const rejectOptional = useCallback(() => {
    persist({
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION,
    });
  }, [persist]);

  const savePreferences = useCallback(
    (categories: Partial<Record<OptionalCategory, boolean>>) => {
      persist({
        necessary: true,
        analytics: categories.analytics ?? false,
        functional: categories.functional ?? false,
        marketing: categories.marketing ?? false,
        version: COOKIE_CONSENT_VERSION,
      });
    },
    [persist],
  );

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      consent,
      bannerVisible: consent === null,
      preferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectOptional,
      savePreferences,
    }),
    [
      consent,
      preferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectOptional,
      savePreferences,
    ],
  );

  return (
    <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  }
  return ctx;
}
