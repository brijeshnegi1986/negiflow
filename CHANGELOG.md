# Changelog

Versions follow the deploy that ships them. Tag each production release (`git tag v1.0.0`) so a deploy maps to a version.

## Unreleased

From the 2026-12-20 code assessment.

### Tooling
- The codebase is formatted with Prettier, and CI fails on unformatted files (`npm run format:check`).

### Reliability
- A Vercel production build now fails if either Turnstile variable holds a Cloudflare test key, or if `ALERT_WEBHOOK_URL` is missing.
- A solved Turnstile challenge for a hostname the site doesn't serve raises an alert instead of being logged as an ordinary rejection. A wrong action stays an ordinary rejection, since a visitor can set it.
- Resend failures (network errors, rate limits, server errors) are retried twice with one idempotency key, so a retry can't send a lead twice.
- `reportError` is covered by tests.

### Security
- Form endpoints refuse bodies over 32 KB before parsing them, and read the client IP from Vercel's own header first.
- The Vercel Firewall rate-limit rule lives in `scripts/firewall-rate-limit.sh`.
- CI actions are pinned to commit SHAs, with Dependabot keeping them and npm packages current.
- The consent cookie is marked `Secure` over HTTPS.
- Server-only modules (`env`, `email`, `turnstile`, `monitoring`, `form-route`) import `server-only`.

### Site
- Branded 404 and error pages.
- The discovery form posts to `/api/discovery`; `/api/contact` still works.
- Form error colours come from NDS and pass AA contrast in both themes.
- Scroll locking is shared, so closing the mobile menu no longer unlocks scrolling under the cookie dialog.
- A malformed `#hash` link no longer throws.

### Code
- The catalogue entry for Automated Social Post is built from the self-serve registry; route paths, guide paths, the author link and legal page dates each have one source.
- The enquiry form and endpoint share one list of products.
- New tests check that every guide points at a real solution or industry and that every listed self-serve product has a page.
- `FaqSection`, `TextLink`, `CheckItem` and `MediaFrame` replace repeated markup; video and animation playback share one helper; homepage and product page copy moved to `lib/content`.
- `@types/node` matches Node 22.

## 1.0.0 — 2026-12-18

Production-readiness pass, from the 2026-12-18 code assessment.

### Security
- Removed `.mcp.json`, which held a hard-coded 21st.dev key. The site never used it.
- Upgraded Next.js 16.3.2 → 16.5.3 for critical advisories (including RCE in `next/og` and image optimization), and patched `source-map-js`.
- Added security headers: CSP, HSTS, `frame-ancestors 'none'`, `nosniff`, referrer and permissions policies.
- Turnstile: 5 second timeout, failures logged, Cloudflare outages reported separately, localhost tokens refused in production.
- Per-IP rate limiting on the form endpoints.
- The discovery form's "Interested in" answer is now checked against the catalogue.

### Reliability
- Delivery and verification failures are reported through `reportError`, with an optional alert webhook.
- Vercel production builds fail when a variable the forms need is missing.
- Added `.env.example` and CI (lint, typecheck, tests, build, dependency audit).

### Forms
- Both forms show the server's field errors beside the field and move focus to it, with separate messages for verification, rate limit, network and server errors.
- Forms and API routes share one hook, one set of form parts and one route handler.

### Code
- Renamed the self-serve product registry (`lib/self-serve.ts`) so it no longer collides with the catalogue; route paths and console URLs live in `lib/routes.ts`.
- Sign-up links carry `utm_*` parameters through to the console.
- Shared `PageShell` and `faqPage()` helper; removed unused components and the no-op `Reveal` wrapper.
- README and AGENTS.md brought in line with the code.
