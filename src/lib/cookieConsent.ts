// Consent cookie for optional (non-essential) cookies/technologies only.
// This is intentionally separate from any authentication/session cookie —
// it never gates login, session, or workspace access.
export const COOKIE_CONSENT_NAME = "negiflow_cookie_consent";

// Bump this when the set of optional categories or their meaning changes.
// Any stored consent with an older version is treated as outdated.
export const COOKIE_CONSENT_VERSION = 1;

const COOKIE_CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  version: number;
};

function isPlainConsentShape(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseConsentCookie(raw: string | undefined | null): CookieConsent | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainConsentShape(parsed)) return null;
    if (typeof parsed.version !== "number") return null;
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      functional: parsed.functional === true,
      marketing: parsed.marketing === true,
      version: parsed.version,
    };
  } catch {
    return null;
  }
}

export function isConsentCurrent(consent: CookieConsent | null): consent is CookieConsent {
  return consent !== null && consent.version === COOKIE_CONSENT_VERSION;
}

function readCookieRaw(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1")}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : undefined;
}

export function readStoredConsent(): CookieConsent | null {
  return parseConsentCookie(readCookieRaw(COOKIE_CONSENT_NAME));
}

// No explicit `Domain` attribute: the cookie stays scoped to the exact host
// that set it (e.g. www.negiflow.com), matching where the consent UI is
// actually implemented rather than being shared broadly across subdomains.
export function writeStoredConsent(consent: CookieConsent): void {
  if (typeof document === "undefined") return;
  const value = encodeURIComponent(
    JSON.stringify({
      analytics: consent.analytics,
      functional: consent.functional,
      marketing: consent.marketing,
      version: COOKIE_CONSENT_VERSION,
    }),
  );
  // Secure only over HTTPS, so the banner still remembers a choice on
  // http://localhost during development.
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_CONSENT_NAME}=${value}; path=/; max-age=${COOKIE_CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}
