const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "missing-token" | "invalid" };

// Server-side check of a Turnstile token. Tokens are single-use and expire
// after five minutes, so this must run once per submission. Fails closed:
// if the secret isn't configured, nothing gets through.
export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string | null,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: false, reason: "not-configured" };
  if (typeof token !== "string" || !token) {
    return { ok: false, reason: "missing-token" };
  }

  const form = new URLSearchParams({ secret, response: token });
  if (remoteIp) form.set("remoteip", remoteIp);

  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body: form });
    const data = (await res.json()) as { success?: boolean };
    return data.success ? { ok: true } : { ok: false, reason: "invalid" };
  } catch (err) {
    console.error("Turnstile siteverify failed:", err);
    return { ok: false, reason: "invalid" };
  }
}
