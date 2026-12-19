// Configuration that is safe to ship to the browser. Only NEXT_PUBLIC_
// variables belong here: Next inlines them into client JavaScript at build
// time, so anything else would silently be undefined in the browser.
// Server-only settings live in lib/env.ts.

/** Cloudflare Turnstile site key (public by design). Empty when unset, in
 *  which case the widget shows "Verification is unavailable" rather than
 *  rendering with the wrong key. Production builds refuse to start without
 *  it (see next.config.ts). */
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

/** The action every form widget renders with, and the server expects back
 *  from siteverify. One constant, so the two can't drift apart. */
export const TURNSTILE_ACTION = "contact";
