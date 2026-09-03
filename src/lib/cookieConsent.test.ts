import { describe, expect, it, beforeEach } from "vitest";
import {
  COOKIE_CONSENT_NAME,
  COOKIE_CONSENT_VERSION,
  isConsentCurrent,
  parseConsentCookie,
  readStoredConsent,
  writeStoredConsent,
} from "./cookieConsent";

function clearCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

describe("cookieConsent", () => {
  beforeEach(() => {
    clearCookies();
  });

  it("returns null for missing/empty cookie values", () => {
    expect(parseConsentCookie(undefined)).toBeNull();
    expect(parseConsentCookie(null)).toBeNull();
    expect(parseConsentCookie("")).toBeNull();
  });

  it("returns null for malformed JSON", () => {
    expect(parseConsentCookie("{not json")).toBeNull();
  });

  it("returns null when version is missing", () => {
    expect(parseConsentCookie(JSON.stringify({ analytics: true }))).toBeNull();
  });

  it("parses a valid consent payload, coercing unknown fields to false", () => {
    const parsed = parseConsentCookie(
      JSON.stringify({ analytics: true, version: COOKIE_CONSENT_VERSION }),
    );
    expect(parsed).toEqual({
      necessary: true,
      analytics: true,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION,
    });
  });

  it("round-trips through write/read via document.cookie", () => {
    writeStoredConsent({
      necessary: true,
      analytics: true,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION,
    });

    expect(document.cookie).toContain(COOKIE_CONSENT_NAME);
    const stored = readStoredConsent();
    expect(stored?.analytics).toBe(true);
    expect(stored?.version).toBe(COOKIE_CONSENT_VERSION);
  });

  it("treats a consent from an older version as not current", () => {
    const outdated = parseConsentCookie(
      JSON.stringify({ analytics: true, version: COOKIE_CONSENT_VERSION - 1 }),
    );
    expect(isConsentCurrent(outdated)).toBe(false);
  });

  it("treats a current-version consent as current", () => {
    const current = parseConsentCookie(JSON.stringify({ version: COOKIE_CONSENT_VERSION }));
    expect(isConsentCurrent(current)).toBe(true);
  });

  it("never writes to any cookie key other than its own", () => {
    document.cookie = "some_other_cookie=untouched; path=/";
    writeStoredConsent({
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION,
    });
    expect(document.cookie).toContain("some_other_cookie=untouched");
  });
});
