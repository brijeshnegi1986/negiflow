// Server-only environment. Every variable the server reads is listed here,
// and documented in .env.example. Values are read when called, not at module
// load, so `next build` never needs secrets and tests can stub env per case.
// Never import this from a client component: browser-safe settings live in
// lib/public-config.ts.

/** Variables the lead-capture forms can't work without. Checked by
 *  next.config.ts so a production deploy fails loudly instead of silently
 *  dropping every enquiry. */
export const REQUIRED_ENV = [
  "RESEND_API_KEY",
  "CONTACT_EMAIL_FROM",
  "CONTACT_EMAIL_TO",
  "TURNSTILE_SECRET_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
] as const;

const isProduction = () => process.env.NODE_ENV === "production";

export function emailEnv() {
  return {
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_EMAIL_FROM,
    to: process.env.CONTACT_EMAIL_TO,
  };
}

export function turnstileSecret() {
  return process.env.TURNSTILE_SECRET_KEY;
}

const PRODUCTION_HOSTNAMES = ["negiflow.com", "www.negiflow.com"];
const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1"];

/** Hostnames a Turnstile token may have been solved on. TURNSTILE_HOSTNAMES
 *  (comma separated) overrides the default. Localhost is only allowed
 *  outside production, so a token solved on someone's laptop can't be
 *  replayed against the live site. */
export function turnstileHostnames(): Set<string> {
  const configured = process.env.TURNSTILE_HOSTNAMES?.split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean);
  if (configured?.length) return new Set(configured);
  return new Set(isProduction() ? PRODUCTION_HOSTNAMES : [...PRODUCTION_HOSTNAMES, ...LOCAL_HOSTNAMES]);
}

/** Cloudflare's published test secrets (1x…, 2x…, 3x…) answer for
 *  "example.com" with no action, so the action and hostname checks are
 *  skipped for them, and only outside production. */
export function isTurnstileTestSecret(secret: string) {
  return !isProduction() && /^[123]x0{20,}[A-Z]{2}$/.test(secret);
}

/** Optional Slack- or Discord-compatible incoming webhook that receives an
 *  alert whenever a lead can't be delivered. */
export function alertWebhookUrl() {
  return process.env.ALERT_WEBHOOK_URL || undefined;
}
