const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "missing-token" | "invalid" };

const EXPECTED_ACTION = "contact";
const EXPECTED_HOSTNAMES = new Set(
  (process.env.TURNSTILE_HOSTNAMES ??
    "localhost,127.0.0.1,negiflow.com,www.negiflow.com")
    .split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean),
);

// Server-side check of a Turnstile token. Tokens are single-use and expire
// after five minutes, so this must run once per submission. Fails closed:
// if the secret isn't configured, nothing gets through.
export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string | null,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const tokenPresent = typeof token === "string" && token.length > 0;
  const tokenLength = typeof token === "string" ? token.length : 0;
  if (!secret) {
    console.error("NegiFlow Turnstile verification:", {
      tokenPresent,
      tokenLength,
      cloudflareSuccess: false,
      cloudflareErrorCodes: ["server-missing-TURNSTILE_SECRET_KEY"],
      cloudflareHostname: undefined,
    });
    return { ok: false, reason: "not-configured" };
  }
  if (typeof token !== "string" || !token || token.length > 2048) {
    console.error("NegiFlow Turnstile verification:", {
      tokenPresent,
      tokenLength,
      cloudflareSuccess: false,
      cloudflareErrorCodes: ["missing-or-invalid-token"],
      cloudflareHostname: undefined,
    });
    return { ok: false, reason: "missing-token" };
  }

  const form = new URLSearchParams({ secret, response: token.trim() });
  if (remoteIp) form.set("remoteip", remoteIp);

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
    const data = (await res.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };
    console.error("NegiFlow Turnstile verification:", {
      tokenPresent,
      tokenLength,
      cloudflareSuccess: data.success === true,
      cloudflareErrorCodes: data["error-codes"] ?? [],
      cloudflareHostname: data.hostname,
    });
    if (!res.ok) return { ok: false, reason: "invalid" };
    return data.success &&
      data.action === EXPECTED_ACTION &&
      typeof data.hostname === "string" &&
      EXPECTED_HOSTNAMES.has(data.hostname)
      ? { ok: true }
      : { ok: false, reason: "invalid" };
  } catch (err) {
    console.error("Turnstile siteverify failed:", err);
    return { ok: false, reason: "invalid" };
  }
}
