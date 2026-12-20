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
  intent: "enquiry",
  name: "Alex",
  businessName: "Harbour Physio",
  email: "alex@example.com",
  automation: "Invoice Processing",
  requirements: "Invoices arrive by email and get typed into Xero.",
  turnstileToken: "token",
};

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/enquiry", {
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

describe("POST /api/enquiry", () => {
  it("rejects an automation that isn't in the catalogue before verifying Turnstile", async () => {
    const res = await post({ ...valid, automation: "Teleporter" });
    expect(res.status).toBe(400);
    expect(verify).not.toHaveBeenCalled();
  });

  it("rejects a failed Turnstile challenge", async () => {
    verify.mockResolvedValue({ ok: false, reason: "invalid" });
    const res = await post(valid);
    expect(res.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("emails an enquiry with the automation in the subject and the sender as reply-to", async () => {
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        replyTo: "alex@example.com",
        subject: "Automation enquiry: Invoice Processing, Harbour Physio (Alex)",
      }),
      { idempotencyKey: expect.stringMatching(/^enquiry-/) },
    );
  });

  it("labels registered interest differently", async () => {
    const res = await post({ ...valid, intent: "interest", requirements: "" });
    expect(res.status).toBe(200);
    expect(send.mock.calls[0][0].subject).toMatch(/^Registered interest: /);
  });

  it("escapes HTML in the email body", async () => {
    await post({ ...valid, requirements: "<script>alert(1)</script>" });
    expect(send.mock.calls[0][0].html).toContain("&lt;script&gt;");
  });

  it("reports a delivery failure", async () => {
    send.mockResolvedValue({ error: { message: "boom" } });
    const res = await post(valid);
    expect(res.status).toBe(502);
  });
});
