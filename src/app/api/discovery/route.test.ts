import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
const verify = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));
vi.mock("@/lib/turnstile", () => ({ verifyTurnstileToken: (...args: unknown[]) => verify(...args) }));

const { POST } = await import("./route");
const { resetRateLimits } = await import("@/lib/rate-limit");

const valid = {
  name: "Alex",
  businessName: "Harbour Physio",
  email: "alex@example.com",
  businessDescription: "Physiotherapy clinic",
  process: "Booking emails",
  currentProcess: "Read each email, check calendar, reply",
  frequency: "Daily",
  teamSize: "2–5 people",
  interest: "Lead Follow-up",
  turnstileToken: "token",
};

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/discovery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  resetRateLimits();
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_EMAIL_FROM", "site@negiflow.com");
  vi.stubEnv("CONTACT_EMAIL_TO", "hello@negiflow.com");
  verify.mockResolvedValue({ ok: true });
  send.mockResolvedValue({ error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("POST /api/discovery", () => {
  it("rejects invalid payloads before verifying Turnstile", async () => {
    const res = await post({ ...valid, email: "nope" });
    expect(res.status).toBe(400);
    expect(verify).not.toHaveBeenCalled();
  });

  it("rejects a failed Turnstile challenge", async () => {
    verify.mockResolvedValue({ ok: false, reason: "invalid" });
    const res = await post(valid);
    expect(res.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("sends an escaped discovery email with the answered fields", async () => {
    const res = await post({ ...valid, additional: "<script>x</script>" });
    expect(res.status).toBe(200);
    const email = send.mock.calls[0][0];
    expect(email.replyTo).toBe("alex@example.com");
    expect(email.subject).toContain("Harbour Physio");
    expect(email.html).toContain("Lead Follow-up");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).not.toContain("<script>");
  });

  it("rejects an interest that isn't in the catalogue, naming the field", async () => {
    const res = await post({ ...valid, interest: "Made-up Agent" });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ ok: false, field: "interest" });
    expect(verify).not.toHaveBeenCalled();
  });

  it("answers 503 when Cloudflare can't be reached", async () => {
    verify.mockResolvedValue({ ok: false, reason: "unavailable" });
    const res = await post(valid);
    expect(res.status).toBe(503);
    expect(send).not.toHaveBeenCalled();
  });

  it("answers 500 when Turnstile isn't configured", async () => {
    verify.mockResolvedValue({ ok: false, reason: "not-configured" });
    expect((await post(valid)).status).toBe(500);
  });

  it("answers 500 when email delivery isn't configured", async () => {
    vi.stubEnv("CONTACT_EMAIL_TO", "");
    expect((await post(valid)).status).toBe(500);
  });

  it("rate limits repeated submissions from one address", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await post({ ...valid, email: "nope" })).status);
    expect(statuses.slice(0, 5).every((s) => s === 400)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  it("refuses an oversized body before parsing it", async () => {
    const res = await post({ ...valid, additional: "x".repeat(40 * 1024) });
    expect(res.status).toBe(413);
    expect(verify).not.toHaveBeenCalled();
  });

  it("treats a solved challenge for the wrong hostname as a failed check", async () => {
    verify.mockResolvedValue({ ok: false, reason: "mismatch", detail: { hostname: "example.com" } });
    expect((await post(valid)).status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("retries a temporary email failure with the same idempotency key", async () => {
    vi.useFakeTimers();
    try {
      send
        .mockResolvedValueOnce({ error: { name: "internal_server_error", message: "down", statusCode: 500 } })
        .mockRejectedValueOnce(new Error("socket hang up"))
        .mockResolvedValueOnce({ error: null });
      const pending = post(valid);
      await vi.runAllTimersAsync();
      expect((await pending).status).toBe(200);
      expect(send).toHaveBeenCalledTimes(3);
      const keys = send.mock.calls.map((call) => call[1].idempotencyKey);
      expect(new Set(keys).size).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("doesn't retry an email the provider rejected outright", async () => {
    send.mockResolvedValue({ error: { name: "validation_error", message: "bad from", statusCode: 422 } });
    expect((await post(valid)).status).toBe(502);
    expect(send).toHaveBeenCalledTimes(1);
  });
});

describe("POST /api/contact (old address)", () => {
  it("is handled by the discovery route", async () => {
    const { POST: legacyPost } = await import("../contact/route");
    expect(legacyPost).toBe(POST);
  });
});
