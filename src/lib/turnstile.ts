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
  const secret =
    process.env.TURNSTILE_SECRET ??
    process.env.TURNSTILE_SECRET_KEY ??
    process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: false, reason: "not-configured" };
  if (typeof token !== "string" || !token || token.length > 2048) {
    return { ok: false, reason: "missing-token" };
  }

  const form = new URLSearchParams({ secret, response: token });
  if (remoteIp) form.set("remoteip", remoteIp);

  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body: form });
    if (!res.ok) return { ok: false, reason: "invalid" };
    const data = (await res.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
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
