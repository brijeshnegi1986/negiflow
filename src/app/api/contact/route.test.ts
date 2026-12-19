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
    new Request("http://localhost/api/contact", {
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

describe("POST /api/contact", () => {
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
});
