"use client";

import { cn } from "@/lib/utils";
import { useCookieConsent } from "./CookieConsentProvider";

export function CookiePreferencesTrigger({ className }: { className?: string }) {
  const { openPreferences } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={cn(
        "text-sm font-medium text-ink-2 transition-colors duration-200 hover:text-ink",
        className,
      )}
    >
      Cookie preferences
    </button>
  );
}
