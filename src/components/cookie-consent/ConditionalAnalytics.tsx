"use client";

import { Analytics } from "@vercel/analytics/next";
import { useCookieConsent } from "./CookieConsentProvider";

// Vercel Analytics is cookieless, but it's still a tracking technology, so
// it only mounts once the visitor has opted into the "Analytics" category —
// never before, and never as a side effect of accepting essential cookies.
export function ConditionalAnalytics() {
  const { consent } = useCookieConsent();

  if (!consent?.analytics) return null;

  return <Analytics />;
}
