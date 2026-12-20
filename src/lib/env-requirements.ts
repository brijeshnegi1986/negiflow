// What a production build needs from the environment. Kept free of imports
// (and of "server-only") because next.config.ts loads it in plain Node.

/** Variables the lead-capture forms can't work without, plus the alert
 *  webhook, without which a broken form would go unnoticed. Checked by
 *  next.config.ts so a production deploy fails loudly instead of silently
 *  dropping every enquiry. */
export const REQUIRED_ENV = [
  "RESEND_API_KEY",
  "CONTACT_EMAIL_FROM",
  "CONTACT_EMAIL_TO",
  "TURNSTILE_SECRET_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "ALERT_WEBHOOK_URL",
] as const;

/** Cloudflare's published Turnstile test keys: site keys (1x…AA) and
 *  secrets (1x…0AA) that always pass, always fail or force a challenge. */
export const TURNSTILE_TEST_KEY = /^[123]x0{20,}[A-Z]{2}$/;

/** Turnstile variables holding a Cloudflare test key. Test keys answer for
 *  "example.com", so in production every real submission would fail the
 *  hostname check. next.config.ts refuses to build production with one. */
export function turnstileTestKeysIn(env: Record<string, string | undefined>) {
  return (["TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY"] as const).filter((name) =>
    TURNSTILE_TEST_KEY.test(env[name] ?? ""),
  );
}
