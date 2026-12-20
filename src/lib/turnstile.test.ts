import { afterEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstileToken } from "./turnstile";
import { TURNSTILE_ACTION } from "./public-config";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function mockSiteverify(success: boolean) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => (success ? { success: true, action: "contact", hostname: "localhost" } : { success: false }),
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("verifyTurnstileToken", () => {
  it("fails closed when the secret isn't configured", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const fetchMock = mockSiteverify(true);
    expect(await verifyTurnstileToken("token")).toEqual({
      ok: false,
      reason: "not-configured",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a missing token without calling Cloudflare", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    const fetchMock = mockSiteverify(true);
    expect(await verifyTurnstileToken(undefined)).toEqual({
      ok: false,
      reason: "missing-token",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("passes secret, token and IP to siteverify", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    const fetchMock = mockSiteverify(true);
    expect(await verifyTurnstileToken("token", "1.2.3.4")).toEqual({ ok: true });
    const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
    expect(body.get("secret")).toBe("secret");
    expect(body.get("response")).toBe("token");
    expect(body.get("remoteip")).toBe("1.2.3.4");
  });

  it("rejects when Cloudflare says the token is invalid", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    mockSiteverify(false);
    expect(await verifyTurnstileToken("token")).toMatchObject({
      ok: false,
      reason: "invalid",
    });
  });

  it("rejects a successful token for another hostname as a mismatch", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, action: TURNSTILE_ACTION, hostname: "example.com" }),
      }),
    );

    expect(await verifyTurnstileToken("token")).toMatchObject({
      ok: false,
      reason: "mismatch",
      detail: { hostname: "example.com" },
    });
  });

  it("rejects a successful token for another action as invalid, not a mismatch", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, action: "x".repeat(500), hostname: "localhost" }),
      }),
    );

    const result = await verifyTurnstileToken("token");
    expect(result).toMatchObject({ ok: false, reason: "invalid" });
    expect(result.ok === false && String(result.detail?.action).length).toBe(100);
  });

  it("reports Cloudflare being unreachable as unavailable, not invalid", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));
    expect(await verifyTurnstileToken("token")).toMatchObject({ ok: false, reason: "unavailable" });
  });

  it("reports a Cloudflare server error as unavailable, with the status", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }));
    expect(await verifyTurnstileToken("token")).toMatchObject({
      ok: false,
      reason: "unavailable",
      detail: { status: 500 },
    });
  });

  it("treats a rejected secret as a configuration problem", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "wrong");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ success: false, "error-codes": ["invalid-input-secret"] }),
      }),
    );
    expect(await verifyTurnstileToken("token")).toMatchObject({ ok: false, reason: "not-configured" });
  });

  it("only accepts localhost tokens outside production", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    mockSiteverify(true);
    vi.stubEnv("NODE_ENV", "production");
    expect(await verifyTurnstileToken("token")).toMatchObject({ ok: false, reason: "mismatch" });
  });

  it("honours TURNSTILE_HOSTNAMES", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubEnv("TURNSTILE_HOSTNAMES", "preview.negiflow.com");
    mockSiteverify(true);
    expect(await verifyTurnstileToken("token")).toMatchObject({ ok: false, reason: "mismatch" });
  });

  it("accepts Cloudflare's test secret locally, whatever hostname it reports", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "1x0000000000000000000000000000000AA");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true, hostname: "example.com" }) }),
    );
    expect(await verifyTurnstileToken("token")).toEqual({ ok: true });
  });

  it("sets a timeout on the siteverify request", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    const fetchMock = mockSiteverify(true);
    await verifyTurnstileToken("token");
    expect(fetchMock.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });
});
