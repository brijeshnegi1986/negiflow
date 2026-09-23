import { afterEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstileToken } from "./turnstile";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function mockSiteverify(success: boolean) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () =>
      success
        ? { success: true, action: "contact", hostname: "localhost" }
        : { success: false },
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
    expect(await verifyTurnstileToken("token")).toEqual({
      ok: false,
      reason: "invalid",
    });
  });

  it("rejects a successful token for another action or hostname", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          action: "signup",
          hostname: "example.com",
        }),
      }),
    );

    expect(await verifyTurnstileToken("token")).toEqual({
      ok: false,
      reason: "invalid",
    });
  });
});
