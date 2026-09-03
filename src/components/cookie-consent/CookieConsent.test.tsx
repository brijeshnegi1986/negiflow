import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CookieConsentProvider } from "./CookieConsentProvider";
import { CookieBanner } from "./CookieBanner";
import { CookiePreferencesModal } from "./CookiePreferencesModal";
import { COOKIE_CONSENT_NAME, COOKIE_CONSENT_VERSION } from "@/lib/cookieConsent";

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

function renderConsentUI() {
  return render(
    <CookieConsentProvider>
      <main>
        <h1>Page content</h1>
      </main>
      <CookieBanner />
      <CookiePreferencesModal />
    </CookieConsentProvider>,
  );
}

describe("Cookie consent — initial state", () => {
  beforeEach(clearCookies);

  it("shows the bottom banner for a first-time visitor", async () => {
    renderConsentUI();
    expect(await screen.findByRole("region", { name: /cookie consent/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /we use cookies/i })).toBeInTheDocument();
  });

  it("does not render the banner when valid, current-version consent already exists", async () => {
    setConsentCookie({ analytics: true, functional: false, marketing: false, version: COOKIE_CONSENT_VERSION });
    renderConsentUI();
    await waitFor(() => {
      expect(screen.queryByRole("region", { name: /cookie consent/i })).not.toBeInTheDocument();
    });
  });
});

describe("Cookie consent — accept", () => {
  beforeEach(clearCookies);

  it("Accept all stores every category as true and hides the banner", async () => {
    const user = userEvent.setup();
    renderConsentUI();

    await user.click(screen.getByRole("button", { name: /accept all/i }));

    await waitFor(() => {
      expect(screen.queryByRole("region", { name: /cookie consent/i })).not.toBeInTheDocument();
    });

    const stored = JSON.parse(
      decodeURIComponent(document.cookie.match(/negiflow_cookie_consent=([^;]*)/)![1]),
    );
    expect(stored).toMatchObject({
      analytics: true,
      functional: true,
      marketing: true,
      version: COOKIE_CONSENT_VERSION,
    });
  });
});

describe("Cookie consent — reject", () => {
  beforeEach(clearCookies);

  it("Reject optional stores every optional category as false and hides the banner", async () => {
    const user = userEvent.setup();
    renderConsentUI();

    await user.click(screen.getByRole("button", { name: /reject optional/i }));

    await waitFor(() => {
      expect(screen.queryByRole("region", { name: /cookie consent/i })).not.toBeInTheDocument();
    });

    const stored = JSON.parse(
      decodeURIComponent(document.cookie.match(/negiflow_cookie_consent=([^;]*)/)![1]),
    );
    expect(stored).toMatchObject({
      analytics: false,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION,
    });
  });

  it("does not disturb an unrelated cookie (e.g. an auth/session cookie)", async () => {
    document.cookie = "negiflow_session=abc123; path=/";
    const user = userEvent.setup();
    renderConsentUI();

    await user.click(screen.getByRole("button", { name: /reject optional/i }));

    await waitFor(() => {
      expect(screen.queryByRole("region", { name: /cookie consent/i })).not.toBeInTheDocument();
    });

    expect(document.cookie).toContain("negiflow_session=abc123");
  });
});

describe("Cookie consent — preferences", () => {
  beforeEach(clearCookies);

  it("Manage preferences opens the preferences dialog", async () => {
    const user = userEvent.setup();
    renderConsentUI();

    await user.click(screen.getByRole("button", { name: /manage preferences/i }));

    expect(await screen.findByRole("dialog", { name: /cookie preferences/i })).toBeInTheDocument();
  });

  it("shows essential cookies as always-on with no way to disable them, and an Analytics toggle", async () => {
    const user = userEvent.setup();
    renderConsentUI();
    await user.click(screen.getByRole("button", { name: /manage preferences/i }));

    const dialog = await screen.findByRole("dialog", { name: /cookie preferences/i });
    expect(within(dialog).getByRole("heading", { name: /^essential cookies$/i })).toBeInTheDocument();
    expect(within(dialog).getByText(/always on/i)).toBeInTheDocument();

    const analyticsSwitch = within(dialog).getByRole("switch", { name: /analytics cookies/i });
    expect(analyticsSwitch).toHaveAttribute("aria-checked", "false");
  });

  it("saving preferences persists the selection and closes the dialog", async () => {
    const user = userEvent.setup();
    renderConsentUI();
    await user.click(screen.getByRole("button", { name: /manage preferences/i }));

    const dialog = await screen.findByRole("dialog", { name: /cookie preferences/i });
    await user.click(within(dialog).getByRole("switch", { name: /analytics cookies/i }));
    await user.click(within(dialog).getByRole("button", { name: /save preferences/i }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /cookie preferences/i })).not.toBeInTheDocument();
    });

    const stored = JSON.parse(
      decodeURIComponent(document.cookie.match(/negiflow_cookie_consent=([^;]*)/)![1]),
    );
    expect(stored.analytics).toBe(true);
  });

  it("reopening preferences reflects the previously saved choice", async () => {
    setConsentCookie({ analytics: true, functional: false, marketing: false, version: COOKIE_CONSENT_VERSION });
    const user = userEvent.setup();
    renderConsentUI();

    // Banner is hidden (valid consent exists); reopen via a manage-preferences
    // affordance is normally elsewhere in the app (e.g. footer), so we drive
    // the same context directly by re-rendering with the modal forced open
    // isn't available here — instead we simulate the footer/privacy trigger.
    const { CookiePreferencesTrigger } = await import("./CookiePreferencesTrigger");
    render(
      <CookieConsentProvider>
        <CookiePreferencesTrigger />
        <CookiePreferencesModal />
      </CookieConsentProvider>,
    );

    const triggers = screen.getAllByRole("button", { name: /cookie preferences/i });
    await user.click(triggers[triggers.length - 1]);

    const dialog = await screen.findByRole("dialog", { name: /cookie preferences/i });
    const analyticsSwitch = within(dialog).getByRole("switch", { name: /analytics cookies/i });
    await waitFor(() => expect(analyticsSwitch).toHaveAttribute("aria-checked", "true"));
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    renderConsentUI();

    const trigger = screen.getByRole("button", { name: /manage preferences/i });
    await user.click(trigger);
    await screen.findByRole("dialog", { name: /cookie preferences/i });

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /cookie preferences/i })).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(trigger);
  });
});

describe("Cookie consent — versioning", () => {
  beforeEach(clearCookies);

  it("shows the banner again when the stored consent version is outdated", async () => {
    setConsentCookie({
      analytics: true,
      functional: false,
      marketing: false,
      version: COOKIE_CONSENT_VERSION - 1,
    });
    renderConsentUI();

    expect(await screen.findByRole("region", { name: /cookie consent/i })).toBeInTheDocument();
  });
});
