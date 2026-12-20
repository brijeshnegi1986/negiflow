import "server-only";
import { TURNSTILE_TEST_KEY } from "./env-requirements";

export { REQUIRED_ENV, TURNSTILE_TEST_KEY, turnstileTestKeysIn } from "./env-requirements";

// Server-only environment. Every variable the server reads is listed here,
// and documented in .env.example. Values are read when called, not at module
// load, so `next build` never needs secrets and tests can stub env per case.
// Never import this from a client component: browser-safe settings live in
// lib/public-config.ts.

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
  return !isProduction() && TURNSTILE_TEST_KEY.test(secret);
}

/** Slack- or Discord-compatible incoming webhook that receives an alert
 *  whenever a lead can't be delivered. Required for Vercel production
 *  builds (see REQUIRED_ENV); optional everywhere else. */
export function alertWebhookUrl() {
  return process.env.ALERT_WEBHOOK_URL || undefined;
}
