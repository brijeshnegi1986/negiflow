import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CookieConsentProvider } from "./CookieConsentProvider";
import { CookieBanner } from "./CookieBanner";
import { ConditionalAnalytics } from "./ConditionalAnalytics";
import { COOKIE_CONSENT_NAME, COOKIE_CONSENT_VERSION } from "@/lib/cookieConsent";

vi.mock("@vercel/analytics/next", () => ({
  Analytics: () => <div data-testid="vercel-analytics" />,
}));

function clearCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

function setConsentCookie(payload: Record<string, unknown>) {
  document.cookie = `${COOKIE_CONSENT_NAME}=${encodeURIComponent(JSON.stringify(payload))}; path=/`;
}

describe("ConditionalAnalytics", () => {
  beforeEach(clearCookies);

  it("does not mount analytics before any consent decision", () => {
    render(
      <CookieConsentProvider>
        <ConditionalAnalytics />
      </CookieConsentProvider>,
    );
    expect(screen.queryByTestId("vercel-analytics")).not.toBeInTheDocument();
  });

  it("does not mount analytics when optional cookies are rejected", async () => {
    const user = userEvent.setup();
    render(
      <CookieConsentProvider>
        <CookieBanner />
        <ConditionalAnalytics />
      </CookieConsentProvider>,
    );

    await user.click(screen.getByRole("button", { name: /reject optional/i }));

    await waitFor(() => {
      expect(screen.queryByRole("region", { name: /cookie consent/i })).not.toBeInTheDocument();
    });
    expect(screen.queryByTestId("vercel-analytics")).not.toBeInTheDocument();
  });

  it("mounts analytics once the visitor accepts all cookies", async () => {
    const user = userEvent.setup();
    render(
      <CookieConsentProvider>
        <CookieBanner />
        <ConditionalAnalytics />
      </CookieConsentProvider>,
    );

    await user.click(screen.getByRole("button", { name: /accept all/i }));

    await waitFor(() => {
      expect(screen.getByTestId("vercel-analytics")).toBeInTheDocument();
    });
  });

  it("mounts analytics on load when a prior 'accept all' decision is already stored", async () => {
    setConsentCookie({ analytics: true, functional: true, marketing: true, version: COOKIE_CONSENT_VERSION });
    render(
      <CookieConsentProvider>
        <ConditionalAnalytics />
      </CookieConsentProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("vercel-analytics")).toBeInTheDocument();
    });
  });
});
