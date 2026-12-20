import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { reportError } from "./monitoring";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockResolvedValue({ ok: true });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
});

function loggedEntries() {
  return vi.mocked(console.error).mock.calls.map((call) => JSON.parse(String(call[0])));
}

describe("reportError", () => {
  it("always writes one tagged JSON log line", async () => {
    await reportError("turnstile-rejected", { form: "discovery", reason: "invalid" });
    expect(loggedEntries()).toEqual([
      expect.objectContaining({
        tag: "negiflow-alert",
        event: "turnstile-rejected",
        form: "discovery",
        reason: "invalid",
      }),
    ]);
  });

  it("posts events worth waking someone for to the webhook", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "https://hooks.example.com/abc");
    await reportError("email-send-failed", { form: "enquiry", statusCode: 500 });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/abc");
    const body = JSON.parse(init.body);
    expect(body.text).toContain("email-send-failed");
    expect(body.text).toContain("enquiry form");
    // Slack reads `text`, Discord reads `content`.
    expect(body.content).toBe(body.text);
  });

  it("alerts on a Turnstile hostname or action mismatch", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "https://hooks.example.com/abc");
    await reportError("turnstile-mismatch", { hostname: "example.com" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("doesn't post ordinary Turnstile rejections", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "https://hooks.example.com/abc");
    await reportError("turnstile-rejected", { reason: "invalid" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("doesn't post anything when no webhook is set", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "");
    await reportError("email-send-failed");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps details out of the webhook message", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "https://hooks.example.com/abc");
    await reportError("email-send-failed", { form: "discovery", message: "secret detail" });
    expect(fetchMock.mock.calls[0][1].body).not.toContain("secret detail");
  });

  it("logs, rather than throws, when the webhook itself fails", async () => {
    vi.stubEnv("ALERT_WEBHOOK_URL", "https://hooks.example.com/abc");
    fetchMock.mockRejectedValue(new Error("connection refused"));
    await expect(reportError("email-send-failed")).resolves.toBeUndefined();
    expect(loggedEntries().map((entry) => entry.event)).toEqual(["email-send-failed", "alert-webhook-failed"]);
  });
});
