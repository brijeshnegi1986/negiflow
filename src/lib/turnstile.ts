import "server-only";
import { isTurnstileTestSecret, turnstileHostnames, turnstileSecret } from "./env";
import { TURNSTILE_ACTION } from "./public-config";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const SITEVERIFY_TIMEOUT_MS = 5000;

export type TurnstileFailure =
  | "not-configured"
  | "missing-token"
  | "invalid"
  /** Cloudflare couldn't be reached or answered with an error. */
  | "unavailable"
  /** A genuinely solved challenge, but on a hostname we don't serve.
   *  Usually our misconfiguration (test keys in production, a new domain
   *  missing from TURNSTILE_HOSTNAMES), so it's alerted on. */
  | "mismatch";

export type TurnstileResult = { ok: true } | { ok: false; reason: TurnstileFailure; detail?: Record<string, unknown> };

type SiteverifyResponse = {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

// Server-side check of a Turnstile token. Tokens are single-use and expire
// after five minutes, so this must run once per submission. Fails closed:
// if the secret isn't configured, or Cloudflare can't be reached, nothing
// gets through. Failures carry a `detail` for logging; never the token.
export async function verifyTurnstileToken(token: unknown, remoteIp?: string | null): Promise<TurnstileResult> {
  const secret = turnstileSecret();
  if (!secret) return { ok: false, reason: "not-configured" };
  if (typeof token !== "string" || !token || token.length > 2048) {
    return { ok: false, reason: "missing-token" };
  }

  const form = new URLSearchParams({ secret, response: token.trim() });
  if (remoteIp) form.set("remoteip", remoteIp);

  let res: Response;
  let data: SiteverifyResponse;
  try {
    res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
    });
  } catch (err) {
    return { ok: false, reason: "unavailable", detail: { error: String(err) } };
  }
  try {
    data = (await res.json()) as SiteverifyResponse;
  } catch {
    return { ok: false, reason: "unavailable", detail: { status: res.status, error: "unreadable response" } };
  }

  const errorCodes = data["error-codes"] ?? [];
  if (!res.ok) {
    return { ok: false, reason: "unavailable", detail: { status: res.status, errorCodes } };
  }
  // A bad secret is our misconfiguration, not a bot: report it as such.
  if (errorCodes.some((code) => code.startsWith("invalid-input-secret") || code === "missing-input-secret")) {
    return { ok: false, reason: "not-configured", detail: { status: res.status, errorCodes } };
  }
  if (!data.success) {
    return { ok: false, reason: "invalid", detail: { errorCodes } };
  }
  if (isTurnstileTestSecret(secret)) return { ok: true };
  // Cloudflare sets the hostname from the page the widget ran on, so a wrong
  // one means our setup is off. The action comes from the widget's own
  // parameter, which a visitor can change, so a wrong action is an ordinary
  // rejection: alerting on it would let anyone with one solved challenge
  // send us alerts.
  const detail = { action: clip(data.action), hostname: clip(data.hostname) };
  if (typeof data.hostname !== "string" || !turnstileHostnames().has(data.hostname)) {
    return { ok: false, reason: "mismatch", detail };
  }
  if (data.action !== TURNSTILE_ACTION) {
    return { ok: false, reason: "invalid", detail };
  }
  return { ok: true };
}

/** Keeps values from Cloudflare's answer short before they reach logs and alerts. */
function clip(value: unknown): string | undefined {
  return typeof value === "string" ? value.slice(0, 100) : undefined;
}
