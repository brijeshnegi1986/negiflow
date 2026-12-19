# Changelog

Versions follow the deploy that ships them. Tag each production release (`git tag v1.0.0`) so a deploy maps to a version.

## 1.0.0 — 2026-12-18

Production-readiness pass, from the 2026-12-18 code assessment.

### Security
- Removed the hard-coded 21st.dev key from `.mcp.json`; it now reads `TWENTYFIRST_API_KEY`.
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
